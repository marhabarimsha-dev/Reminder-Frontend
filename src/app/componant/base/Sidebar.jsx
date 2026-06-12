import React, { useState } from 'react'
import { CiSearch } from 'react-icons/ci';
import { FaTachometerAlt } from 'react-icons/fa';
import { HiPlusSmall } from 'react-icons/hi2';
import { IoMdClock } from 'react-icons/io';
import { Link } from 'react-router-dom';
import TopBar from './TopBar';
import { FcHighPriority, FcLowPriority } from 'react-icons/fc';

const links = [{ label: "Dashboard", icon: <FaTachometerAlt className="text-teal-500" />, to: "/reminder" },
{
    label: "Reminders", icon: <IoMdClock className="text-teal-700" />,
    subLinks: [
        { label: "Add", icon: <HiPlusSmall className="text-green-500" />, to: "/reminders/add" },
        { label: "All", icon: <CiSearch className="text-purple-900" />, to: "/reminders" },
        { label: "High Priority", icon: <FcLowPriority className="text-green-500" />, to: "/reminders/highPriority" },
        { label: "Low Priority", icon: <FcHighPriority className="text-green-500" />, to: "/reminders/lowPriority" },]
},

];

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState("");

    function toggleSidebar() { setIsOpen(!isOpen); }

    function closeSidebar() { setIsOpen(false); setOpenDropdown(""); }

    function toggleDropdown(label) { setOpenDropdown((prev) => (prev === label ? "" : label)); }

    return (
        <>
            <TopBar toggleSidebar={toggleSidebar} />

            {isOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/50 z-20"
                    onClick={closeSidebar}
                ></div>
            )}

            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-30 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <nav className="mt-14 p-3 pt-5 h-full overflow-y-auto bg-white">
                    <ul className="space-y-3">
                        {links.map((item, idx) => (
                            <li key={idx}>
                                {item.subLinks ? (
                                    <div>
                                        <div
                                            onClick={() => toggleDropdown(item.label)}
                                            className="flex items-center justify-between gap-3 text-md text-gray-900 hover:text-white hover:bg-sky-400 cursor-pointer p-2 rounded"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="text-xl">{item.icon}</div>
                                                <span>{item.label}</span>
                                            </div>
                                            <span className="text-sm">
                                                {openDropdown === item.label ? "▲" : "▼"}
                                            </span>
                                        </div>
                                        {openDropdown === item.label && (
                                            <ul className="ml-6 mt-1 space-y-1">
                                                {item.subLinks.map((sub, subIdx) => (
                                                    <li key={subIdx}>
                                                        <Link
                                                            onClick={() => closeSidebar()}
                                                            to={sub.to}
                                                            className="flex items-center gap-2 text-sm text-gray-800 hover:text-white hover:bg-sky-300 cursor-pointer p-2 rounded"
                                                        >
                                                            {sub.icon && <div>{sub.icon}</div>}
                                                            <div>{sub.label}</div>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        onClick={() => closeSidebar()}
                                        to={item.to}
                                        className="flex items-center gap-3 text-md text-gray-900 hover:text-white hover:bg-sky-400 cursor-pointer p-2 rounded"
                                    >
                                        <div className="text-xl">{item.icon}</div>
                                        <span>{item.label}</span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>

    );
}