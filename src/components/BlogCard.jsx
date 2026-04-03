
// Blog Card Component
const BlogCard = ({ title, description, author }) => {
    return (
        <div className="group rounded-2xl backdrop-blur-lg bg-slate-800/40 border border-slate-700/50 p-6 hover:border-purple-500/50 hover:bg-slate-800/60 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-purple-300 transition-colors">
                {title}
            </h3>
            <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                {description}
            </p>
            <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">By {author}</span>
                <button className="text-purple-400 hover:text-purple-300 font-semibold text-sm transition-colors">
                    Read More →
                </button>
            </div>
        </div>
    );
};


export default BlogCard