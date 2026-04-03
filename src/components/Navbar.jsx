
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../features/auth/authSlice";


// Navbar Component
const Navbar = () => {

    const {user} = useSelector(state => state.auth)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logoutUser())
        navigate("/login")
    }



    return (
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700/50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to={"/"}>
                    <div className="text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                        IDEAFLOW
                    </div>
                </Link>
                <div className="flex items-center gap-8">
                    <Link to="/blogs" className="text-slate-300 hover:text-purple-400 transition-colors text-sm font-medium">Blogs</Link>
                    {
                        user ? (
                            <>
                                <Link to="/profile/blogs" className="text-slate-300 hover:text-purple-400 transition-colors text-sm font-medium">My Blogs</Link>
                                <Link to="/profile" className="text-slate-300 hover:text-purple-400 transition-colors text-sm font-medium">Profile</Link>
                                <button onClick={handleLogout} className="px-4 py-2 rounded-lg bg-red-600/20 border border-red-500/50 text-purple-300 hover:bg-red-600/40 hover:shadow-lg hover:shadow-red-500/20 transition-all text-sm font-medium">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="px-4 py-2 rounded-lg bg-purple-600/20 border border-purple-500/50 text-purple-300 hover:bg-purple-600/40 hover:shadow-lg hover:shadow-purple-500/20 transition-all text-sm font-medium">
                                    Login
                                </Link>
                            </>
                        )
                    }
                </div>
            </div>
        </nav>
    );
};


export default Navbar