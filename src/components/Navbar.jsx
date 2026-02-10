import React from 'react'
import { auth } from '../firebase'

const Navbar = ({ user, setEditingProfile }) => {
    return (
        <>

            <nav className="px-10 fixed top-0 left-0 w-screen flex justify-between items-center py-6 border-b border-gray-100 mb-10">
                <div className="flex items-center gap-3">
                    <img
                        src={user.photoURL || "https://via.placeholder.com/40"}
                        alt="Profile"
                        className="w-10 h-10 rounded-full border-2 border-[#198bcd] shadow-sm"
                    />
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Bentornato,</p>
                        <p className="text-sm font-bold text-gray-800">{user.displayName || "Utente"}</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => setEditingProfile(true)}
                        className="text-xs font-bold text-gray-400 hover:text-[#198bcd] transition-colors"
                    >
                        MODIFICA PROFILO
                    </button>
                    <button
                        onClick={() => auth.signOut()}
                        className="text-xs font-bold text-red-400 hover:text-red-600 transition-colors"
                    >
                        LOGOUT
                    </button>
                </div>
            </nav>

        </>
    )
}

export default Navbar