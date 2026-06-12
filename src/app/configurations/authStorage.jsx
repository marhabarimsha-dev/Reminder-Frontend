const storeAuth = (val) => {
    localStorage.setItem("loopE", JSON.stringify(val))
}
const getAuth = () => {
        return JSON.parse(localStorage.getItem("reminders"));
    }

const clearAuth = () => {
    localStorage.clear("reminders")
}

export { storeAuth, getAuth, clearAuth }