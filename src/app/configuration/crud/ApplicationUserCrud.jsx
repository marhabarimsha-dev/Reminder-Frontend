import { useNetwork } from "../../configurations/common/useNetwork"
import useAuth from "../../configurations/useAuth"
import { createAxios } from "./createAxios"

const useApplicationUserCrud = () => {
    const { axiosError, authentication } = useAuth()
    const { setAvailable } = useNetwork()

    const applicationUserGetAll = (async (param) => {
        try {
            let res = await createAxios().get(`/ApplicationUser/GetAll​?PageNo=${param.pageNo}&PageSize=${param.pageSize}&SearchTerm=${param.searchTerm}`)
            setAvailable()
            return res
        } catch (err) {
            axiosError(err)
        }
    })
       const applicationUserAuthenticate = (async (param) => {
        try {
            let res = await createAxios().post(`/ApplicationUser/Authenticate`, param)
            setAvailable()
            return res
        } catch (err) {
            axiosError(err)
        }
    })
 return {

        applicationUserGetAll,
        applicationUserAuthenticate,

    }
}

export default useApplicationUserCrud