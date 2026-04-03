
// Hero Section
const HeroSection = ({ onStartWriting }) => {
    return (
        <section className="relative px-6 py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-6xl md:text-7xl font-bold text-slate-100 mb-6 tracking-tight">
                    Ideas that live forever
                </h1>
                <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Share your thoughts, connect with readers, and build your audience. A platform for writers who want to leave their mark.
                </p>
                <button
                    onClick={onStartWriting}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                >
                    Start Writing
                </button>
            </div>
        </section>
    );
};



export default HeroSection