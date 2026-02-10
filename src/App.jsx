import { useEffect, useState } from 'react'
import './styles/global.css'
import { initialData } from './data/to-do'
import Task from './components/Task';
import { DndContext, DragOverlay, PointerSensor, rectIntersection, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import confetti from 'canvas-confetti';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import { auth, signInWithGoogle } from './firebase';
import Navbar from './components/Navbar';
import UpdateProfile from './components/UpdateProfile';
import { toast, Toaster } from 'sonner';

function App() {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("kanban-data")
    return saved ? JSON.parse(saved) : initialData
  });

  const [editingTaskId, setEditingTaskId] = useState(null)

  const [editingProfile, setEditingProfile] = useState(false)
  const [newDisplayName, setNewDisplayName] = useState(user?.displayName || "")

  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      }
    })
  )

  useEffect(() => {
    localStorage.setItem("kanban-data", JSON.stringify(columns))
  }, [columns])

  useEffect(() => {
    const unsuscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsuscribe()
  }, [])

  if (loading) return <div className='h-screen flex items-center justify-center'>CARICAMENTO...</div>

  if (!user) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-6">Benvenuto nella tua <span className=''>Kanban Board</span></h1>
        <button
          onClick={signInWithGoogle}
          className="bg-white border p-3 rounded-lg shadow-sm hover:shadow-md flex items-center gap-2 transition-all"
        >
          <img src="https://www.gstatic.com/firebase/explore/google.svg" className="w-6" alt="google" />
          Accedi con Google
        </button>
      </div>
    );
  }

  const handleUpdateProfile = async () => {
    try {
      await updateProfile(auth.currentUser, {
        displayName: newDisplayName,
      })
      setEditingProfile(false)
      toast.success('Profilo aggiornato con successo!', {
        description: `Ora ti chiameremo ${newDisplayName ? newDisplayName : user?.displayName}`,
        duration: 3000,
      })

    } catch (error) {
      console.error("Errore aggiornamento: ", error)
      toast.error('Ops! Qualcosa è andato storto!', {
        description: "Riprova tra qualche istante"
      })
    }
  }

  const titleColors = {
    "Da Fare": "text-red-500",
    "In Corso": "text-amber-500",
    "Completato": "text-[#198bcd]"
  }

  const addTask = (columnId) => {

    const newTask = {
      id: crypto.randomUUID(),
      content: "Insert new task...",
      deadline: "",
      priority: "Media"
    }

    const newColumns = columns.map(col => {
      if (col.id === columnId) {
        return { ...col, tasks: [...col.tasks, newTask] }
      }
      return col
    })

    setColumns(newColumns)

  }


  const deleteTask = (columnId, taskId) => {

    const newColumns = columns.map(col => {
      if (col.id === columnId) {
        return { ...col, tasks: col.tasks.filter(task => task.id !== taskId) }
      }
      return col
    })

    setColumns(newColumns)

  }


  const updateTask = (columnId, taskId, newContent, newDeadline) => {
    setColumns(prevColumns => prevColumns.map(col => {
      if (col.id === columnId) {
        return {
          ...col,
          tasks: col.tasks.map(task =>
            task.id === taskId
              ? { ...task, content: newContent, deadline: newDeadline ?? task.deadline } : task
          )
        }
      }
      return col
    }))
  }

  const handleDragStart = (event) => {
    const { active } = event;
    const task = columns.flatMap(col => col.tasks).find(t => t.id === active.id)
    setActiveTask(task)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;



    setColumns((prev) => {
      // Trova le colonne coinvolte
      const activeCol = prev.find(c => c.tasks.some(t => t.id === activeId));
      const overCol = prev.find(c => c.id === overId || c.tasks.some(t => t.id === overId));

      if (overCol.title === "Completato" && activeCol.title !== "Completato") {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#198bcd', '#22c55e', '#ffffff']
        });
      }

      if (!activeCol || !overCol) return prev;

      // Caso A: Stessa colonna (Riordino)
      if (activeCol.id === overCol.id) {
        const oldIdx = activeCol.tasks.findIndex(t => t.id === activeId);
        const newIdx = activeCol.tasks.findIndex(t => t.id === overId);
        const newTasks = arrayMove(activeCol.tasks, oldIdx, newIdx);
        return prev.map(c => c.id === activeCol.id ? { ...c, tasks: newTasks } : c);
      }

      // Caso B: Colonne diverse (Spostamento)
      const activeTasks = [...activeCol.tasks];
      const overTasks = [...overCol.tasks];
      const activeIdx = activeTasks.findIndex(t => t.id === activeId);
      const [task] = activeTasks.splice(activeIdx, 1);

      const overIdx = overTasks.findIndex(t => t.id === overId);
      overTasks.splice(overIdx >= 0 ? overIdx : overTasks.length, 0, task);

      return prev.map(c => {
        if (c.id === activeCol.id) return { ...c, tasks: activeTasks };
        if (c.id === overCol.id) return { ...c, tasks: overTasks };
        return c;
      });
    });
    setActiveTask(null)
  };

  return (

    <>
      <Toaster position='top-center' richColors />
      <DndContext
        collisionDetection={rectIntersection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        <main className='px-22'>

          <Navbar user={user} setEditingProfile={setEditingProfile} handleUpdateProfile={handleUpdateProfile} />

          <div className='py-10 text-center font-black my-22'>
            <h1 className='text-2xl/loose tracking-widest uppercase'>Welcome to:</h1>
            <h2 className='text-4xl tracking-widest uppercase italic text-[#198bcd]'>Kanban Board</h2>
          </div>

          <div className="flex flex-wrap gap-10 md:justify-center m-auto">


            <Task columns={columns} titleColors={titleColors} addTask={addTask} deleteTask={deleteTask} updateTask={updateTask} editingTaskId={editingTaskId} setEditingTaskId={setEditingTaskId} />


          </div>
        </main>
        {createPortal(
          <DragOverlay dropAnimation={{
            duration: 250,
            easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)'
          }}
          >
            {activeTask ? (
              <div className="bg-white p-3 rounded-xl shadow-2xl border-2 border-[#198bcd] w-64 rotate-3 opacity-90 cursor-grabbing">
                <p className=' font-medium text-gray-800'>{activeTask.content}</p>
                {activeTask.deadline && (
                  <span className="text-xs mt-2 block text-gray-400">{activeTask.deadline}</span>
                )}
              </div>
            ) : null}
          </DragOverlay>,
          document.body
        )}
      </DndContext>

      {editingProfile && (
        <UpdateProfile newDisplayName={newDisplayName} handleUpdateProfile={handleUpdateProfile} setNewDisplayName={setNewDisplayName} setEditingProfile={setEditingProfile} user={user} />
      )}
    </>
  )
}

export default App
