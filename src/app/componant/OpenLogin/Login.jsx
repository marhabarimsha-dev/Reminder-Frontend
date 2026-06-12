import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Moon, Sun } from 'lucide-react'
import useAuth from '../../configurations/useAuth'
import useApplicationUserCrud from '../../configuration/crud/ApplicationUserCrud'
import { useTheme } from '../base/theme/ThemeContext'

function Login({ isOpen, setIsOpen }) {
    const { logedIn, authentication } = useAuth()
    const [loading, setLoading] = useState(false)
    const { applicationUserAuthenticate } = useApplicationUserCrud()
    const navigate = useNavigate()
    const { dark, toggle } = useTheme()
    const [form, setForm] = useState({ userName: '', password: '' })
    const [showPass, setShowPass] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        document.title = "Reminder - Login"
    }, [])


    const schema = yup.object().shape({
        UserName: yup.string().required("User Name is required."),
        Password: yup.string().required("Password is required.")
    })

    const { handleSubmit, handleChange, handleBlur, errors, touched, isValid } = useFormik({
        initialValues: {
            UserName: "",
            Password: ""
        },
        validationSchema: schema,
        onSubmit(val) {
            callLogin(val)
        }
    })

    useEffect(() => {
        if (authentication?.isLogin) {
            navigate("/dashboard")
        }
    }, [authentication])

    const callLogin = (val) => {
        setLoading(true)
        applicationUserAuthenticate(val)
            .then(res => {
                let data = res.data
                if (data.result.succedded) {
                    logedIn({
                        isLogin: true,
                        token: data.token,
                        UserName: data.userName
                    })
                }
                else {

                }
                setLoading(false)
            })
            .catch(err => {
                setLoading(false)

            })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0a0f] relative overflow-hidden transition-all duration-500">

            {/* Mesh Background */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute top-[-120px] left-[-100px] w-80 h-80 bg-cyan-400/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-120px] right-[-100px] w-80 h-80 bg-blue-500/30 rounded-full blur-3xl"></div>
                <div className="absolute top-[40%] left-[50%] w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
            </div>

            {/* Theme Toggle */}
            <button
                onClick={toggle}
                className="absolute top-5 right-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300 shadow-lg backdrop-blur-xl"
            >
                {dark ?
                    <Sun size={15} className="text-amber-400" />
                    :
                    <Moon size={15} className="text-indigo-500" />
                }

                <span className="text-xs font-medium">
                    {dark ? 'Light' : 'Dark'}
                </span>
            </button>

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-sm px-4">

                {/* Logo */}
                <div className="flex flex-col items-center mb-8">

                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-wide">
                        Reminder
                    </h1>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                        Sign in to your account
                    </p>

                </div>

                {/* Card */}
                <div className="backdrop-blur-2xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-2xl rounded-[30px] p-7 transition-all duration-500">

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                name="UserName"
                                placeholder="Enter your username"
                                className={`w-full px-4 py-3 rounded-2xl bg-white dark:bg-white/5 border text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/30 outline-none transition-all duration-300
                            
                            ${touched.UserName && errors.UserName
                                        ? 'border-red-400 focus:ring-2 focus:ring-red-400/30'
                                        : 'border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400/40'
                                    }`}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />

                            {
                                touched.userName &&
                                <span className='text-xs text-red-500 dark:text-red-400 mt-1 inline-block'>
                                    {errors.userName}
                                </span>
                            }

                        </div>

                        {/* Password */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Password
                            </label>

                            <div className="relative">

                                <input
                                    type={showPass ? 'text' : 'password'}
                                    name="Password"
                                    placeholder="Enter your password"
                                    className={`w-full px-4 py-3 pr-11 rounded-2xl bg-white dark:bg-white/5 border text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/30 outline-none transition-all duration-300
                                
                                ${touched.Password && errors.Password
                                            ? 'border-red-400 focus:ring-2 focus:ring-red-400/30'
                                            : 'border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400/40'
                                        }`}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all"
                                >
                                    {showPass ?
                                        <EyeOff size={17} />
                                        :
                                        <Eye size={17} />
                                    }
                                </button>

                            </div>

                            {
                                touched.password &&
                                <span className='text-xs text-red-500 dark:text-red-400 mt-1 inline-block'>
                                    {errors.password}
                                </span>
                            }

                        </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-xs">

                            <label className="flex items-center gap-2 text-slate-500 dark:text-slate-400 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="accent-cyan-500"
                                />
                                Remember me
                            </label>

                            <span className="text-cyan-500 hover:underline cursor-pointer">
                                Forgot?
                            </span>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={!isValid || loading}
                            className={`w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300

                        ${isValid
                                    ? 'className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-purple-700 flex items-center justify-center text-white font-bold text-base shadow-glow flex-shrink-0 animate-pulse-slow'
                                    : 'bg-slate-200 dark:bg-white/10 text-slate-400 dark:text-white/40 cursor-not-allowed'
                                }`}
                        >

                            {
                                loading ?

                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                                    :

                                    <logedIn size={16} />
                            }

                            {loading ? 'Signing in...' : 'Sign In'}

                        </button>

                    </form>

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-slate-400 mt-6">
                    Task Manager Admin Panel © {new Date().getFullYear()}
                </p>

            </div>

        </div>
    )
}
export default Login
