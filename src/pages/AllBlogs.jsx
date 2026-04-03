import BlogCard from "../components/BlogCard";


// All Blogs Screen
const AllBlogsScreen = () => {
    const blogs = [
        { title: "The Future of Web Development", description: "Exploring how AI and modern frameworks...", author: "Alex Chen" },
        { title: "Minimalism in Design", description: "Understanding the power of simplicity...", author: "Jordan Mitchell" },
        { title: "Building Scalable Systems", description: "Best practices for architecting applications...", author: "Casey Rivera" },
        { title: "The Art of User Experience", description: "Crafting intuitive interfaces...", author: "Morgan Brooks" },
    ];

    return (
        <section className="min-h-screen px-6 py-16 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-5xl font-bold text-slate-100 mb-12">All Blogs</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((blog, idx) => (
                        <BlogCard key={idx} {...blog} />
                    ))}
                </div>
            </div>
        </section>
    );
};


export default AllBlogsScreen