import React, { useState } from 'react'
import useReminder from '../../configuration/crud/reminderCrud'
import { useToast } from '../../configuration/toast/ToastProvider'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { IoCheckmarkDoneCircle } from 'react-icons/io5'
import { MdErrorOutline } from 'react-icons/md'
import Modal from '../base/Modal'
import { FcLowPriority } from 'react-icons/fc'
import Button from '../base/Button'
import { GiNotebook } from 'react-icons/gi'
import { BiSolidMessageRoundedDetail } from 'react-icons/bi'
import Input from '../base/Input'
import { SiDatefns } from 'react-icons/si'
import { useNavigate } from 'react-router-dom'

export default function AddReminder({ isOpen, setIsOpen, handleRefresh }) {
    const { reminderAdd } = useReminder()
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const toast = useToast()
    const schema = yup.object().shape({
        note: yup.string().required("Note is required"),
        discriptions: yup.string().required("discription is required"),
        priority: yup.string().required(" Priority is required"),
        date: yup.string().required(" Date is required")
    })
    const init = {
        note: "",
        discriptions: "",
        priority: 0,
        date: ""
    }
    const { handleBlur, handleChange, handleSubmit, errors, values, touched, setValues, isValid } = useFormik({
        initialValues: init,
        validationSchema: schema,
        onSubmit(val) {
            handleAdd(val)
        }
    })
    const handleAdd = (val) => {
        setIsLoading(true)
        reminderAdd(val)
            .then(res => {
                let result = res.data
                if (result.succedded) {
                    handleRefresh()
                    setIsOpen(false)
                    setValues({ ...init })
                    toast.open("Added successfully.", "text-green-400", <IoCheckmarkDoneCircle />)
                }
                else {
                    toast.open("Server Error.", "text-red-400", <MdErrorOutline />)
                }
                setIsLoading(false)
            })
            .catch(err => {
                toast.open("you need to login first.", "text-red-400", <MdErrorOutline />)
                navigate("/login")
            })
    }

    return (
        <Modal title={"Add Reminder"} isOpen={isOpen} setIsOpen={setIsOpen} >
            <form onSubmit={handleSubmit} className='px-4 py-4 flex flex-col gap-2'>
                <div>
                    <label htmlFor='note'> Note</label>
                    <div>
                        <Input Icon={<GiNotebook />} id='note' value={values.note} onChange={handleChange} onBlur={handleBlur} />
                        {touched.note && errors.note && <span className='text-red-600 text-sm'>{errors.note}</span>}
                    </div>
                </div>
                <div>
                    <label htmlFor='discriptions'>Discription</label>
                    <div>
                        <Input Icon={<BiSolidMessageRoundedDetail />} id='discriptions' value={values.discriptions} onChange={handleChange} onBlur={handleBlur} />
                        {touched.discriptions && errors.discriptions && <span className='text-red-600 text-sm'>{errors.discriptions}</span>}
                    </div>
                </div>
                <div>
                    <label htmlFor='priority'> Priority</label>
                    <div>
                        <Input type="number" Icon={<FcLowPriority />} id='priority' value={values.priority} onChange={handleChange} onBlur={handleBlur} />
                        {touched.priority && errors.priority && <span className='text-red-600 text-sm'>{errors.priority}</span>}
                    </div>
                </div>
                 <div>
                    <label htmlFor='date'> Date</label>
                    <div>
                        <Input type="date" Icon={<SiDatefns />} id='date' value={values.date} onChange={handleChange} onBlur={handleBlur} />
                        {touched.date && errors.date && <span className='text-red-600 text-sm'>{errors.date}</span>}
                    </div>
                </div>
                <div className='mt-4 flex items-center justify-center gap-2'>
                    <Button type="submit" color="green" isDisabled={!isValid} isLoading={isLoading} loadingText="Adding...">Save</Button>
                    <Button color="default" onClick={() => setIsOpen(false)}>Cancel</Button>
                </div>
            </form>
        </Modal>
    )
}
