
// Create Blog Modal
const CreateBlogModal = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-md rounded-2xl backdrop-blur-xl bg-slate-900/80 border border-slate-700/50 p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-slate-100 mb-6">Create New Blog</h2>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Blog Title"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <textarea
                        placeholder="Description"
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                    />
                    <input
                        type="text"
                        placeholder="Author"
                        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                    <div className="flex gap-3 pt-2">
                        <button className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                            Publish
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-1 px-4 py-3 rounded-lg border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800/50 transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default CreateBlogModal