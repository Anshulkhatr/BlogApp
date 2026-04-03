// Footer Component
const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-700/50 px-6 py-8">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="text-slate-400 text-sm">© 2024 IdeaFlow. All rights reserved.</div>
                <div className="flex gap-6">
                    <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors text-sm">Privacy</a>
                    <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors text-sm">Terms</a>
                    <a href="#" className="text-slate-400 hover:text-slate-200 transition-colors text-sm">Contact</a>
                </div>
            </div>
        </footer>
    );
};


export default Footer