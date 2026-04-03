
// Single Blog Screen
const SingleBlogScreen = () => {
    return (
        <section className="min-h-screen px-6 py-16 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-5xl font-bold text-slate-100 mb-4">The Future of Web Development</h1>
                <div className="flex gap-2 mb-8 text-slate-400 text-sm">
                    <span>By Alex Chen</span>
                    <span>•</span>
                    <span>January 15, 2024</span>
                </div>

                <div className="prose prose-invert max-w-none mb-12">
                    <p className="text-slate-300 leading-relaxed mb-4">
                        The landscape of web development is undergoing a seismic shift. With the advent of AI-powered tools and frameworks, developers are now equipped with capabilities that were unimaginable just a few years ago.
                    </p>
                    <p className="text-slate-300 leading-relaxed mb-4">
                        This transformation is not just about technology; it's about reimagining how we approach problem-solving, user experience, and collaboration. The convergence of AI, modern frameworks, and distributed systems is creating unprecedented opportunities.
                    </p>
                    <p className="text-slate-300 leading-relaxed mb-4">
                        As we move forward, staying curious and adaptable will be more important than ever. The future belongs to those who can bridge the gap between cutting-edge technology and human-centered design.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button className="px-6 py-3 rounded-lg border border-purple-500/50 text-purple-300 hover:bg-purple-600/20 transition-all font-semibold">
                        Edit
                    </button>
                    <button className="px-6 py-3 rounded-lg border border-red-500/50 text-red-300 hover:bg-red-600/20 transition-all font-semibold">
                        Delete
                    </button>
                </div>
            </div>
        </section>
    );
};


export default SingleBlogScreen