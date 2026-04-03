import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Profile Screen
const ProfileScreen = ({ onCreateBlog }) => {


    const { user } = useSelector(state => state.auth)

    const navigate = useNavigate()

    useEffect(() => {
        if (!user) {
            navigate("/login")
        }
    }, [user])

    return (
        <section className="min-h-screen px-6 py-16 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="max-w-2xl mx-auto">
                <div className="rounded-2xl backdrop-blur-lg bg-slate-800/40 border border-slate-700/50 p-8 mb-8">
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-20 h-20 flex items-center justify-center text-4xl font-bold rounded-full bg-gradient-to-br from-purple-500 to-cyan-500">
                            {user?.name[0]}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-100">{user?.name}</h2>
                            <p className="text-slate-400">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={onCreateBlog}
                        className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                    >
                        Create New Blog
                    </button>
                </div>
            </div>
        </section>
    );
};



export default ProfileScreen