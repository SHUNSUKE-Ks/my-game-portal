import type { FC } from 'react';
import { useParams, Link } from 'react-router-dom';

const blogContent: Record<string, { title: string; date: string; content: React.ReactNode }> = {
    '1': {
        title: "Building a Puzzle Game with React & Tailwind",
        date: "2026-01-31",
        content: (
            <>
                <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
                    The journey of creating "Neon Puzzle Master" started with a simple idea: classic mechanics wrapped in a modern, immersive aesthetic. Here's how we built it.
                </p>

                <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">1. State Management with Zustand</h3>
                <p className="mb-6">
                    We chose <span className="font-mono bg-gray-200 dark:bg-gray-800 px-1 rounded text-pink-500">zustand</span> over Redux for its simplicity and reduced boilerplate.
                    Managing the grid state (an array of numbers) and move counters became trivial.
                </p>
                <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto mb-8 text-sm">
                    {`const useStore = create((set) => ({
  grid: [...initialGrid],
  moveTile: (index) => set((state) => {
    // Logic to swap tiles
    return { grid: newGrid, moves: state.moves + 1 };
  }),
}));`}
                </pre>

                <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">2. Styling with Tailwind CSS</h3>
                <p className="mb-6">
                    The neon glow effect relies heavily on Tailwind's arbitrary values and shadow utilities.
                    We used <code className="text-sm font-bold text-blue-500">shadow-[0_0_20px_#06b6d4]</code> to create that signature cyberpunk bloom.
                </p>
            </>
        )
    },
    '2': {
        title: "Integrating Gemini AI for Smart Hints",
        date: "2026-02-05",
        content: (
            <>
                <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
                    Players hate getting stuck. Static hint systems are boring. We decided to plug in Google's Gemini API to dynamicall analyze the board state and give context-aware advice.
                </p>

                <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">The Implementation</h3>
                <p className="mb-6">
                    We send the current board array (e.g., <code className="text-sm font-bold">[1, 2, 3, 0...]</code>) to Gemini with a system prompt asking for a "short, specific hint".
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-xl mb-8">
                    <p className="italic text-gray-700 dark:text-gray-300">
                        "Focus on completing the top row first. Try moving the 5 tile into the corner."
                    </p>
                    <span className="block mt-2 text-xs text-gray-500">— A typical AI response</span>
                </div>

                <p>
                    This approach turns the AI into a "co-pilot" rather than just a cheat code.
                </p>
            </>
        )
    },
    '3': {
        title: "Agile Game Development: MVP Strategies",
        date: "2026-02-10",
        content: (
            <>
                <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
                    In this project, we strictly adhered to Agile MVP (Minimum Viable Product) principles. It saved us from "feature creep" hell.
                </p>

                <ul className="list-disc pl-6 space-y-3 mb-8 text-gray-700 dark:text-gray-300">
                    <li><strong>Core Loop First:</strong> We built the 15-puzzle logic before even touching the Lights Out mode.</li>
                    <li><strong>Rough UI is Okay:</strong> Initial versions used standard HTML buttons. We only styled once the logic was proven.</li>
                    <li><strong>Iterative Feedback:</strong> We constantly tested the "Exit to Portal" flow to ensure the integration felt seamless.</li>
                </ul>

                <p>
                    The result? A shippable game portal in days, not months.
                </p>
            </>
        )
    },
};

const BlogPost: FC = () => {
    const { id } = useParams<{ id: string }>();
    const post = id ? blogContent[id] : null;

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400">
                <div className="text-center">
                    <h1 className="text-4xl font-black mb-4">404</h1>
                    <p>Article not found.</p>
                    <Link to="/tech-blog" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-full font-bold">Go Back</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        GAME PORTAL
                    </Link>
                    <nav className="flex gap-6">
                        <Link to="/tech-blog" className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            ← Back to Blog
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Article Content */}
            <main className="container mx-auto px-4 py-16 max-w-3xl">
                <article>
                    <div className="mb-10 text-center">
                        <div className="flex items-center justify-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-mono mb-4 uppercase tracking-widest font-bold">
                            <span>Engineering</span>
                            <span>•</span>
                            <span>{post.date}</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black mb-8 leading-tight">{post.title}</h1>
                    </div>

                    <div className="prose prose-lg dark:prose-invert mx-auto leading-loose text-gray-700 dark:text-gray-300">
                        {post.content}
                    </div>
                </article>

                {/* Footer/Navigation */}
                <div className="border-t border-gray-200 dark:border-gray-800 mt-20 pt-10 text-center">
                    <p className="text-gray-500 mb-6 font-medium">Thanks for reading!</p>
                    <Link to="/tech-blog" className="px-8 py-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                        Read More Articles
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default BlogPost;
