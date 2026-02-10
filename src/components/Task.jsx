import { BookAlert, CircleCheck, RefreshCcw, SquarePlus } from "lucide-react";
import TaskCard from "./TaskCard";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";


const ColumnContainer = ({ column, children }) => {
    const { setNodeRef } = useDroppable({ id: column.id });
    return (
        <div ref={setNodeRef} className="min-h-15 flex flex-col gap-2">
            {children}
        </div>
    );
};

const Task = ({ columns, titleColors, addTask, deleteTask, updateTask, editingTaskId, setEditingTaskId }) => {
    return (
        <>

            {columns.map((column) => (
                <div key={column.id} className="border w-64 bg-[#eee] shadow-2xl shadow-black p-5 rounded-2xl m-auto mt-0 max-h-110 overflow-y-auto">
                    <h2 className={`font-black mb-3 flex gap-2 ${titleColors[column.title]} items-center justify-between`}>
                        <div className=" flex gap-2">
                            {column.title === "Da Fare" ? <BookAlert /> :
                                column.title === "In Corso" ? <RefreshCcw /> :
                                    <CircleCheck />}
                            {column.title}
                        </div>
                        <button onClick={() => addTask(column.id)} className="">
                            <SquarePlus className='text-[#198bcd] cursor-pointer hover:scale-110 transition-transform' />
                        </button>
                    </h2>

                    <SortableContext
                        id={column.id}
                        items={column.tasks.map(t => t.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <ColumnContainer column={column}>
                            <div className="min-h-15">
                                {column.tasks.length === 0 ? (
                                    <p className='text-gray-400 italic text-sm'>Empty</p>
                                ) : (
                                    column.tasks.map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            columnId={column.id}
                                            deleteTask={deleteTask}
                                            updateTask={updateTask}
                                            editingTaskId={editingTaskId}
                                            setEditingTaskId={setEditingTaskId}
                                        />
                                    ))
                                )}
                            </div>
                        </ColumnContainer>
                    </SortableContext >

                </div>
            ))}
        </>
    );
};

export default Task