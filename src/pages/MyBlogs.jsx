
// My Blogs Screen
const MyBlogsScreen = () => {
    const userBlogs = [
        { title: "Getting Started with React Hooks", description: "A comprehensive guide to using React Hooks...", author: "Sarah Anderson" },
        { title: "CSS Grid vs Flexbox", description: "Understanding when to use each layout method...", author: "Sarah Anderson" },
    ];

    return (
        <section className="min-h-screen px-6 py-16 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-5xl font-bold text-slate-100 mb-12">My Blogs</h1>
                <div className="space-y-6">
                    {userBlogs.map((blog, idx) => (
                        <div key={idx} className="rounded-2xl backdrop-blur-lg bg-slate-800/40 border border-slate-700/50 p-6 hover:border-purple-500/50 hover:bg-slate-800/60 transition-all">
                            <h3 className="text-2xl font-bold text-slate-100 mb-2">{blog.title}</h3>
                            <p className="text-slate-400 mb-4">{blog.description}</p>
                            <div className="flex gap-4">
                                <button className="px-4 py-2 rounded-lg border border-purple-500/50 text-purple-300 hover:bg-purple-600/20 transition-all font-semibold text-sm">
                                    Edit
                                </button>
                                <button className="px-4 py-2 rounded-lg border border-red-500/50 text-red-300 hover:bg-red-600/20 transition-all font-semibold text-sm">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};



export default MyBlogsScreen