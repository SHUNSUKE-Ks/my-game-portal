import type { FC } from 'react';
import { Link } from 'react-router-dom';

const TechBlog: FC = () => {
    const posts = [
        {
            id: 1,
            title: "Building a Puzzle Game with React & Tailwind",
            date: "2026-01-31",
            excerpt: "A deep dive into state management with Zustand and styling with Tailwind CSS for our latest 15-puzzle implementation.",
        },
        {
            id: 2,
            title: "Integrating Gemini AI for Smart Hints",
            date: "2026-02-05",
            excerpt: "How we used Google's Gemini API to provide intelligent, context-aware hints for players stuck on difficult levels.",
        },
        {
            id: 3,
            title: "Agile Game Development: MVP Strategies",
            date: "2026-02-10",
            excerpt: "Lessons learned from rapid prototyping and iterating on game features using an Agile methodology.",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
                        GAME PORTAL
                    </Link>
                    <nav className="flex gap-6">
                        <Link to="/" className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            Home
                        </Link>
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                            Tech Blog
                        </span>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12 max-w-4xl">
                <h1 className="text-4xl md:text-5xl font-black mb-12 text-center bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                    Engineering the Fun
                </h1>

                <div className="space-y-8">
                    {posts.map((post) => (
                        <article key={post.id} className="group bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
                            <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3 font-mono">
                                        <span>{post.date}</span>
                                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                        <span>Engineering</span>
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                        {post.excerpt}
                                    </p>
                                    <Link to={`/tech-blog/${post.id}`} className="text-sm font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2 group/btn">
                                        Read Article
                                        <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-20 py-12">
                <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
                    <p>© 2026 Game Portal Engineering Team. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default TechBlog;
