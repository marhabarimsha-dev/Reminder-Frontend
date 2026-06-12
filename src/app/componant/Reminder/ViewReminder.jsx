import React, { useEffect, useState } from 'react'
import { useToast } from '../../configuration/toast/ToastProvider'
import useReminder from '../../configuration/crud/reminderCrud'
import { MdErrorOutline } from 'react-icons/md'
import Container from '../base/Container'
import Card from '../base/Card'
import { IoAdd, IoReload } from 'react-icons/io5'
import { IoMdClock } from 'react-icons/io'
import Loading from '../base/Loading'
import Button from '../base/Button'
import ReminderCard from './ReminderCard'
import AddReminder from './AddReminder'
import DeleteReminder from './DeleteReminder'
import EditReminder from './EditReminder'
import { useNetwork } from '../../configurations/common/useNetwork'

export default function ViewReminder() {
    const { reminderGetAll } = useReminder()
    const { isInternet } = useNetwork()
    const [isLoading, setIsLoading] = useState()
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState()
    const [data, setData] = useState({
        data: [],
    })
    const [dataCopy, setDataCopy] = useState({
        data: [],
    })
    const toast = useToast()
    useEffect(() => {
        getData()
    }, [])
    const getData = async () => {
        setIsLoading(true)
        reminderGetAll()
            .then(res => {
                let result = res.data.result
                if (result.succedded) {
                    setData({
                        data: res.data.data,
                    })
                    setDataCopy({
                        data: res.data.data,
                    })
                }
                else {
                    toast.open("Network Error.", "text-red-400", <MdErrorOutline />)
                }
                setIsLoading(false)
            }).catch(err => {
                setIsLoading(false)
            })
    };


    return (
        <Container>
            <Card title={
                <div className='flex items-center justify-between w-full'>
                    <div className='flex items-center justify-center gap-1'>
                        <IoMdClock className="text-teal-700" />
                        <span>
                            Reminder System
                        </span>
                    </div>
                    <span className='text-sm'>
                        <Button onClick={() => setIsAddOpen(true)} Icon={<IoAdd className="text-xl" />} color={"green"}>Add</Button>
                    </span>

                </div>}>
                <div className='mt-4'>
                    {
                        isLoading ?
                            <div className='py-8'>
                                <Loading />
                            </div>
                            :
                            isInternet ?
                                data.data.length > 0 ?
                                    <div className='flex items-center justify-center'>
                                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full'>
                                            {data.data.map((item, index) =>
                                                <>
                                                    <ReminderCard item={item} setSelectedItem={setSelectedItem} setIsDeleteOpen={setIsDeleteOpen} setIsEditOpen={setIsEditOpen} />

                                                </>)}
                                        </div>

                                    </div>
                                    :
                                    <div className='py-8 text-2xl text-gray-300 text-center'>
                                        No data found
                                    </div>

                                :
                                <div className='flex flex-col items-center justify-center py-8 text-lg text-center'>
                                    <button onClick={getData} className='flex items-center justify-center gap-1 p-2 cursor-pointer hover:bg-gray-200 rounded-md active:bg-gray-300'><IoReload className="text-2xl text-green-400" /><span>Reload</span></button>
                                    <h1 className='text-2xl text-gray-300'> No Internet </h1>
                                </div>
                    }
                </div>
            </Card >
            <AddReminder title={`Add Reminder`} isOpen={isAddOpen} setIsOpen={setIsAddOpen} handleRefresh={getData} />
            <DeleteReminder title={`Delete Reminder`} isOpen={isDeleteOpen} setIsOpen={setIsDeleteOpen} handleRefresh={getData} item={selectedItem} />
            <EditReminder title={`Update Reminder`} isOpen={isEditOpen} setIsOpen={setIsEditOpen} handleRefresh={getData} item={selectedItem} />
        </Container>
      

    )
}
