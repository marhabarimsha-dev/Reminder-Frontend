import { useNetwork } from "../../configurations/common/useNetwork"
import useAuth from "../../configurations/useAuth"
import { createAxios, createAxiosWithToken } from "./createAxios"

const useReminder = () => {
    const { axiosError, authentication } = useAuth()
    const { setAvailable } = useNetwork()

    const reminderGetAll = (async () => {
        try {
            let res = await createAxios().get(`/Reminder/GetAll`)
            setAvailable()
            return res
        } catch (err) {
            axiosError(err)
        }
    })
    const reminderGetByHighPriority = (async () => {
        try {
                let res = await createAxiosWithToken().get(`/Reminder/GetByHighPriority`)
                setAvailable()
                return res
        } catch (err) {
            axiosError(err)
        }
    })
    const reminderGetByLowPriority = (async () => {
        try {
                let res = await createAxios().get(`/Reminder/GetByLowPriority`)
                setAvailable()
                return res
        } catch (err) {
            axiosError(err)
        }
    })
    const reminderAdd = (async (param) => {
        try {
            if (authentication.isLogin) {
                let res = await createAxiosWithToken(authentication.token).post(`/Reminder/Add`, param)
                setAvailable()
                return res
            }
        } catch (err) {
            axiosError(err)
        }
    })
    const reminderUpdate = (async (param) => {
        try {
            if (authentication.isLogin) {
                let res = await createAxiosWithToken(authentication.token).post(`/Reminder/Update`, param)
                setAvailable()
                return res
            }
        } catch (err) {
            axiosError(err)
        }
    })
    const reminderDelate = (async (param) => {
        try {
            if (authentication.isLogin) {
                let res = await createAxiosWithToken(authentication.token).get(`/Reminder/Delete?Id=${param.id}`)
                setAvailable()
                return res
            }
        } catch (err) {
            axiosError(err)
        }
    })

    return {
        reminderGetAll,
        reminderAdd,
        reminderUpdate,
        reminderDelate,
        reminderGetByHighPriority,
        reminderGetByLowPriority


    }
}
export default useReminder
