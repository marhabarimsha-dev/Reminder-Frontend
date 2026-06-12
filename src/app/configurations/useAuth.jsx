import { createContext, useContext, useState } from "react";
import { MdErrorOutline } from "react-icons/md";
import { useNetwork } from "./common/useNetwork";
import { useToast } from "../configuration/toast/ToastProvider";
import { clearAuth, getAuth, storeAuth } from "./authStorage";

const authContext = createContext();
const useAuth = () => useContext(authContext)

const AuthProvider = ({ children }) => {
    const initiAuth = getAuth()
    const toast = useToast()
    const { setUnavailable } = useNetwork()

    const initEmptyAuth = {
        isLogin: false,
        data: undefined,
        token: undefined,
    }
    const [authentication, setAuthentication] = useState(initiAuth ? initiAuth : initEmptyAuth)

    const logedIn = (val) => {
        setAuthentication(val)
        storeAuth(val)
    }
    const logedOut = () => {
        setAuthentication(initEmptyAuth)
        clearAuth()
    }
    const axiosError = (err) => {
        if (err.status == 401) {
            logedOut()
            toast.open("Login Expired!", "text-red-400", <MdErrorOutline />);
        } else {
            setUnavailable()
            toast.open(err.message, "text-red-400", <MdErrorOutline />);
        }
    }
    return (
        <authContext.Provider value={{ logedIn, logedOut, axiosError, authentication }}>
            {children}
        </authContext.Provider>
    )
}

export default useAuth
export { AuthProvider }