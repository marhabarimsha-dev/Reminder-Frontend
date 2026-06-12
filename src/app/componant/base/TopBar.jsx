import { LogOut } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react'
import { FiMenu } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../configurations/useAuth';

export default function TopBar({ toggleSidebar }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { authentication, logedOut } = useAuth()
    const navigate = useNavigate()
    const menuref = useRef();
    useEffect(() => {
        const close = (e) => {
            if (menuref.current && !menuref.current.contains(e.target)) {
                setMenuOpen(false)
            }
        };
        document.addEventListener("click", close);
        return () =>
            document.removeEventListener("click", close);
    }, []
    );
    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }
    const handleLogout = () => {
        logedOut()
        navigate('/login')
    }

    //     return (
    //         <div className="fixed top-0 left-0 w-full h-14 bg-white shadow-md flex items-center justify-between px-4 z-50">
    //             <div className="flex items-center">
    //                 <button onClick={toggleSidebar} className="text-2xl text-white bg-teal-500 p-2 cursor-pointer rounded-sm hover:bg-teal-700">
    //                     <FiMenu />
    //                 </button>
    //             </div>

    //             <div className="relative"
    //                 ref={menuref}
    //             >
    //             </div>
    //         </div>
    //     );
    // }
    return (
        <div className="fixed top-0 left-0 w-full h-14 bg-white shadow-md flex items-center justify-between px-4 z-50">

            {/* Left Side Menu Button */}
            <div className="flex items-center">
                <button
                    onClick={toggleSidebar}
                    className="text-2xl text-white bg-teal-500 p-2 cursor-pointer rounded-sm hover:bg-teal-700"
                >
                    <FiMenu />
                </button>
            </div>

            {/* Right Side Logout Button */}
            <div
                className="relative flex items-center"
                ref={menuref}
            >
                {authentication.isLogin ?
                    <button
                        onClick={handleLogout}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                        <LogOut size={18} />
                    </button>

                    :
                  <>
                  
                  </>
                    }
            </div>

        </div>
    )
}