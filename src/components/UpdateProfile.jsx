import React from 'react'

const UpdateProfile = ({ newDisplayName, setNewDisplayName, setEditingProfile, handleUpdateProfile, user }) => {
    return (
        <>


            <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200">
                    <h2 className="text-xl font-bold mb-6 text-black">Il tuo Profilo</h2>

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase">Nome Visualizzato</label>
                            <input
                                autoFocus
                                className="bg-gray-100 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition-all text-gray-500"
                                value={newDisplayName}
                                onFocus={(e) => {
                                    const val = e.target.value;
                                    e.target.value = "";
                                    e.target.value = val;
                                }}
                                onChange={(e) => setNewDisplayName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault()
                                        handleUpdateProfile()
                                    }
                                    if (e.key === "Escape") {
                                        setNewDisplayName(user?.displayName || "")
                                        setEditingProfile(false)
                                    }
                                }}
                            />
                        </div>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => setEditingProfile(false)}
                                className="flex-1 p-3 font-bold text-gray-500 cursor-pointer"
                            >
                                Annulla
                            </button>
                            <button
                                onClick={handleUpdateProfile}
                                className="flex-1 bg-[#198bcd] text-white p-3 rounded-xl font-bold shadow-lg shadow-blue-200 cursor-pointer"
                            >
                                Salva
                            </button>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default UpdateProfile