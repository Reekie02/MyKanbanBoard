import React, { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const TaskCard = ({ task, columnId, deleteTask, updateTask, editingTaskId, setEditingTaskId }) => {
    const isEditing = editingTaskId === task.id
    const [tempContent, setTempContent] = useState(task.content);

    const handleSave = () => {
        updateTask(columnId, task.id, tempContent, task.deadline);
        setEditingTaskId(null);
    };

    const handleBlur = (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            handleSave()
        }
    }

    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: task.id,
    })

    const getDeadlineStyle = (date) => {
        if (!date) return "hidden";
        const today = new Date().setHours(0, 0, 0, 0);
        const deadline = new Date(date).setHours(0, 0, 0, 0);

        if (deadline < today) return "bg-red-100 text-red-600 border-red-200"
        if (deadline === today) return "bg-orange-100 text-orange-600 border-orange-200"
        return "bg-green-100 text-green-600 border-green-200"
    }

    const style = {
        transform: isEditing ? 'none' : CSS.Translate.toString(transform),
        transition: transition || 'transform 200ms cubic-bezier(0.2, 0, 0, 1)',
        opacity: isDragging ? 0.2 : 1,
        zIndex: isEditing ? 999 : 1
    }

    return (
        <>

            {isEditing && (
                <div
                    className="fixed inset-0 bg-black/50 z-998 backdrop-blur-sm transition-opacity duration-400 ease-in-out"
                    onClick={handleSave}
                />
            )}



            <div
                ref={setNodeRef}
                style={style}
                {...attributes}
                {...listeners}
                className={`mt-2 flex flex-col group p-3 rounded-xl transition-all duration-500 ease-in-out ${isEditing
                    ? 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:w-100 z-999 bg-white shadow-2xl scale-110 w-70'
                    : 'relative bg-white shadow-sm'
                    }`}
            >
                <div className="flex justify-between items-center gap-2">
                    {isEditing ? (
                        <div className="flex-1 flex flex-col gap-3"
                            onPointerDown={(e) => e.stopPropagation()}
                            onBlur={handleBlur}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleSave()
                                }
                                if (e.key === 'Escape') {
                                    setTempContent(task.content)
                                    setEditingTaskId(false)
                                }
                            }}>

                            <textarea
                                autoFocus
                                onFocus={(e) => {
                                    const val = e.target.value;
                                    e.target.value = '';
                                    e.target.value = val;
                                }}
                                className={`text-blue-500 text-sm font-medium bg-transparent outline-none resize-none border-b border-blue-300 focus:border-blue-500 pb-1 h-50`}
                                value={tempContent}
                                onChange={(e) => setTempContent(e.target.value)}
                                placeholder="Cosa devi fare?"
                                rows={2}
                                // onBlur={handleSave}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        if (!e.shiftKey) {
                                            e.preventDefault()
                                            handleSave()
                                        }
                                    }
                                    if (e.key === 'Escape') {
                                        setTempContent(task.content)
                                        setEditingTaskId(false)
                                    }
                                }}
                            />


                            <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-blue-100">
                                <span className="text-[10px] font-bold text-blue-400">SCADENZA:</span>
                                <input
                                    type="date"
                                    className="text-xs outline-none bg-transparent cursor-pointer text-gray-700"
                                    value={task.deadline || ""}
                                    onChange={(e) => {
                                        const newDate = e.target.value
                                        updateTask(columnId, task.id, tempContent, e.target.value, newDate)
                                    }}
                                />
                            </div>


                            <button
                                onClick={handleSave}
                                className="bg-blue-500 text-white text-[10px] font-bold py-1 px-3 rounded-md hover:bg-blue-600 self-end cursor-pointer"
                            >
                                SALVA
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="text-sm text-[#181818] flex-1 leading-relaxed" >
                                {task.content.trim() || "✍🏻 Clicca per modificare..."}
                                <div className={`flex justify-end pt-2 ${task.deadline ? 'hidden' : 'block'}`}>
                                    <button
                                        className='text-gray-400 hover:text-blue-500 cursor-pointer'
                                        onClick={() => setEditingTaskId(task.id)}
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        onClick={() => deleteTask(columnId, task.id)}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        className={`text-gray-400 hover:text-red-500 cursor-pointer pl-3`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {!isEditing && task.deadline && (
                    <div className='flex items-center mt-3 justify-between'>
                        <div className={`flex items-center justify-between gap-1 text-gray-800`}>
                            <span className={`text-[12px] font-bold px-2 py-0.5 rounded-full border ${getDeadlineStyle(task.deadline)}`}>
                                📅 {new Date(task.deadline).toLocaleDateString('it-IT')}
                            </span>
                        </div>

                        <div className='flex gap-2'>
                            <button
                                className='text-gray-400 hover:text-blue-500 cursor-pointer'
                                onClick={() => setEditingTaskId(task.id)}
                            >
                                <Pencil size={16} />
                            </button>
                            <button
                                onClick={() => deleteTask(columnId, task.id)}
                                onPointerDown={(e) => e.stopPropagation()}
                                className='text-gray-400 hover:text-red-500 cursor-pointer'
                            >
                                <Trash2 size={16} />
                            </button>

                        </div>

                    </div>

                )}
            </div>


        </>
    );
};

export default TaskCard;