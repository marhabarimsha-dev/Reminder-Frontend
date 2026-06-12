import React from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './base/Sidebar'
import ViewReminder from './Reminder/ViewReminder'
import AddReminder from './Reminder/AddReminder'
import GetByHighPriority from './Reminder/GetByHighPriority'
import GetByLowPriority from './Reminder/GetByLowPriority'
import useAuth from '../configurations/useAuth'
import Login from './OpenLogin/Login'
import EditReminder from './Reminder/EditReminder'
import DeleteReminder from './Reminder/DeleteReminder'

export default function RouteContainer() {
    const { authentication } = useAuth()
    return (
        <>
            <HashRouter>
                <>
                    <Sidebar />
                    <Routes>

                        {/* <Route path='/' element={<Home />} /> */}
                        <Route path='/' element={<ViewReminder />} />
                        <Route path='/reminders/add' element={authentication.isLogin ? <AddReminder /> : <Navigate to="/login" replace />} />
                        <Route path='/reminders/editReminder' element={authentication.isLogin ? <EditReminder /> : <Navigate to="/login" replace />} />
                        <Route path='/reminders/deleteReminder' element={authentication.isLogin ? <DeleteReminder /> : <Navigate to="/login" replace />} />
                        <Route path='/reminders/highPriority' element={<GetByHighPriority />} />
                        <Route path='/reminders/lowPriority' element={<GetByLowPriority />} />
                        <Route path='*' element={<Navigate to="/" replace />} />
                        <Route path="/login" element={<Login />} />
                    </Routes>
                </>
            </HashRouter >
        </>
    )
}
