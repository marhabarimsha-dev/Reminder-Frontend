import moment from 'moment';
import React, { useState } from 'react'
import { FcEditImage } from 'react-icons/fc';
import { IoMdClock } from 'react-icons/io';
import { MdDelete } from 'react-icons/md';

export default function ReminderCard({ item, setSelectedItem, setIsDeleteOpen, setIsEditOpen }) {
    const [isEditMenu, setIsEditMenu] = useState(false)
    // return (
    //     item &&
    //     <div class="w-full h-full flex flex-col justify-between bg-teal-50 border border-teal-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
    //         <div className='px-4 py-3'>
    //             <div class="flex items-center gap-3">
    //                 <div onClick={() => setIsEditMenu(pre => !pre)} class="flex-shrink-0 rounded-full bg-teal-100 p-2.5 cursor-pointer hover:bg-teal-200">
    //                     <IoMdClock className='w-6 h-6 text-teal-600' />
    //                 </div>
    //                 <div className='w-full'>
    //                     <div class="flex-1 min-w-0">
    //                         <p class="mt-1 text-lg font-bold text-black leading-tight">{item.note}</p>
    //                         <p class="mt-1 text-sm text-gray-900 leading-tight">Discription: {item.discriptions}</p>
    //                         <p class="mt-1 text-xs text-sky-600 leading-tight"> Date: {moment(item.date, "YYYY-MM-DD").format('LL')}</p>
    //                         <p class="mt-1 text-xs text-gray-900 leading-tight">{item.priority}</p>
    //                     </div>
    //                 </div>

    //             </div>
    //         </div>
    //         {isEditMenu && <div class="px-4 pb-3 pt-1 flex items-center justify-between text-sm">
    //             <button onClick={() => { setSelectedItem(item); setIsEditOpen(true) }} className="flex items-center justify-center gap-1 px-2 py-1 rounded-md cursor-pointer hover:bg-gray-200 hover:text-green-400">
    //                 <FcEditImage className='text-green-400 w-4 h-4' />
    //                 <span>Edit</span>
    //             </button>
    //             <button onClick={() => { setSelectedItem(item); setIsDeleteOpen(true) }} className="flex items-center justify-center gap-1 px-2 py-1 rounded-md cursor-pointer hover:bg-gray-200 hover:text-red-400">
    //                 <MdDelete className='text-red-400 w-4 h-4' />
    //                 <span>Delete</span>
    //             </button>
    //         </div>}
    //     </div >
    // )
    return (
        item &&
        <div className="w-full h-full flex flex-col justify-between rounded-[26px] border border-slate-100 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(15,23,42,0.10)] overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400" />

            <div className='px-4 sm:px-5 py-4'>
                <div className="flex items-start gap-3">
                    <div
                        onClick={() => setIsEditMenu(pre => !pre)}
                        className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-2xl bg-teal-50 cursor-pointer transition hover:bg-teal-100"
                    >
                        <IoMdClock className='w-5 h-5 text-teal-600' />
                    </div>

                    <div className='flex-1 min-w-0'>
                        <div className="text-[11px] font-medium uppercase tracking-wide text-teal-600">
                            Reminder
                        </div>

                        <h3 className="mt-1 text-base sm:text-lg font-semibold text-slate-900 leading-snug break-words">
                            {item.note}
                        </h3>

                        {item.discriptions && (
                            <p className="mt-2 text-sm text-slate-500 leading-6 break-words">
                                {item.discriptions}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-100 px-3 py-3">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                            Date
                        </span>

                        <span className="text-sm font-medium text-slate-700 text-right">
                            {moment(item.date, "YYYY-MM-DD").format('LL')}
                        </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                            Priority
                        </span>

                        <span className="inline-flex items-center rounded-full bg-teal-100 px-2.5 py-1 text-xs font-medium text-teal-700">
                            {item.priority}
                        </span>
                    </div>
                </div>
            </div>

            {isEditMenu && (
                <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-slate-50">
                    <div className="flex items-center justify-end gap-2">
                        <button
                            onClick={() => {
                                setSelectedItem(item);
                                setIsEditOpen(true);
                            }}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl cursor-pointer bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
                        >
                            <FcEditImage className='w-4 h-4' />
                            <span className="text-sm font-medium">Edit</span>
                        </button>

                        <button
                            onClick={() => {
                                setSelectedItem(item);
                                setIsDeleteOpen(true);
                            }}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl cursor-pointer bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
                        >
                            <MdDelete className='text-red-400 w-4 h-4' />
                            <span className="text-sm font-medium">Delete</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
