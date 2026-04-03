import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";


// Register Screen
const RegisterScreen = () => {


    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { user, isError, isLoading, message } = useSelector(state => state.auth)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirm_password: ""
    })

    const { name, email, password, confirm_password } = formData

    const handleSubmit = (e) => {
        e.preventDefault()

        if (password !== confirm_password) {
            toast.error("Passwods Mismatch", { position: "top-center", theme: "dark" })
        } else {
            dispatch(registerUser(formData))
        }

    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }



    useEffect(() => {

        if (user) {
            navigate("/")
        }

        if (isError && message) {
            toast.error(message, { position: "top-center", theme: "dark" })
        }

    }, [user, isError, message])

    if (isLoading) {
        return (
            <Loader />
        )
    }


    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl backdrop-blur-xl bg-slate-900/80 border border-slate-700/50 p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-slate-100 mb-6">Create Account</h2>
                <div className="space-y-4">
                    <input
                        name="name"
                        value={name}
                        onChange={handleChange}
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <input
                        name="email"
                        value={email}
                        onChange={handleChange}
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <input
                        name="password"
                        value={password}
                        onChange={handleChange}
                        type="password"
                        placeholder="Password"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <input
                        name="confirm_password"
                        value={confirm_password}
                        onChange={handleChange}
                        type="password"
                        placeholder="Confirm Password"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                        Register
                    </button>
                </div>
                <p className="text-slate-400 text-sm mt-4">
                    Already have an account? <Link to="/login" className="text-purple-400 hover:text-purple-300">Login</Link>
                </p>
                <Link to={"/"}

                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 transition-colors"
                >
                    ✕
                </Link>
            </form>
        </div>
    );
};



export default RegisterScreen