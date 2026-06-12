import { useFormik } from 'formik'
import { IoCheckmarkDoneCircle } from 'react-icons/io5'
import { MdErrorOutline } from 'react-icons/md'
import useReminder from '../../configuration/crud/reminderCrud'
import { useEffect, useState } from 'react'
import Modal from '../base/Modal'
import Button from '../base/Button'
import { useToast } from '../../configuration/toast/ToastProvider'
import { useNavigate } from 'react-router-dom'

export default function DeleteReminder({ isOpen, setIsOpen, handleRefresh, title, item }) {
 const { reminderDelate } = useReminder()
    const [isLoading, setIsLoading] = useState(false)
    const toast = useToast()
    const navigate = useNavigate()
    const init = {
        id: 0,
    }
    useEffect(() => {
        if (item) {
            setValues({
                id: item.id,
            })
        }
    }, [item])
    const { handleSubmit, setValues, isValid } = useFormik({
        initialValues: init,
        onSubmit(val) {
            handleDelete(val)
        }
    })
    const handleDelete = (val) => {
        setIsLoading(true)
        reminderDelate(val)
            .then(res => {
                let result = res.data
                if (result.succedded) {
                    handleRefresh()
                    setIsOpen(false)
                    toast.open("Deleted successfully.", "text-green-400", <IoCheckmarkDoneCircle />, 5000)
                }
                else {
                    toast.open(result.message, "text-red-400", <MdErrorOutline />)
                }
                setIsLoading(false)
            })
            .catch(err => {
                toast.open("Network Error.", "text-red-400", <MdErrorOutline />)
                 setIsLoading(false)
                 navigate("/login")
            })
    }
    return (
        <Modal title={title} isOpen={isOpen} setIsOpen={setIsOpen} >
            <form onSubmit={handleSubmit} className='px-4 py-4 flex flex-col gap-2'>
                <div>
                    <h1 className='text-2xl text-center'>Are you sure to delete {item?.name}?</h1>
                </div>
                <div className='mt-4 flex items-center justify-center gap-2'>
                    <Button type="submit" color="red" isDisabled={!isValid} isLoading={isLoading} loadingText="Deleting...">Delete</Button>
                    <Button color="default" onClick={() => setIsOpen(false)}>Cancel</Button>
                </div>
            </form>
        </Modal>
    )
}



