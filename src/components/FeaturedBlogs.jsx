import BlogCard from "./BlogCard";

// Featured Blogs Section
const FeaturedBlogs = () => {
    const blogs = [
        {
            title: "The Future of Web Development",
            description: "Exploring how AI and modern frameworks are reshaping the way we build digital experiences...",
            author: "Alex Chen"
        },
        {
            title: "Minimalism in Design",
            description: "Understanding the power of simplicity and how less can truly be more in digital design...",
            author: "Jordan Mitchell"
        },
        {
            title: "Building Scalable Systems",
            description: "Best practices for architecting applications that grow with your user base...",
            author: "Casey Rivera"
        },
        {
            title: "The Art of User Experience",
            description: "Crafting intuitive interfaces that users love and keep coming back for more...",
            author: "Morgan Brooks"
        },
        {
            title: "Code Quality Matters",
            description: "Why clean code is not just about aesthetics but about maintainability and team velocity...",
            author: "Taylor Swift"
        },
        {
            title: "Remote Work Culture",
            description: "Building strong teams and maintaining productivity in a distributed work environment...",
            author: "Jamie Anderson"
        }
    ];

    return (
        <section className="px-6 py-20 bg-slate-900/50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-slate-100 mb-12 text-center">Featured Blogs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((blog, idx) => (
                        <BlogCard key={idx} {...blog} />
                    ))}
                </div>
            </div>
        </section>
    );
};


export default FeaturedBlogs