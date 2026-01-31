import type { FC } from 'react';
import { Link } from 'react-router-dom';
// Using specific imports for assets will work if Vite is configured, or we can use public folder. 
// For src/assets, we import them directly.
import puzzleThumb from '../assets/puzzle_thumb.png';
import escapeThumb from '../assets/escape_thumb.png';

interface GameDict {
    id: string;
    title: string;
    thumbnail: string;
    description: string;
    link: string;
    status: 'Live' | 'Beta' | 'Coming Soon';
}

const games: GameDict[] = [
    {
        id: 'puzzle-01',
        title: 'Neon Puzzle Master',
        thumbnail: puzzleThumb,
        description: 'Challenge your logic with the classic 15-Puzzle and Lights Out. Featuring AI hints and sleek neon aesthetics.',
        link: '/puzzle',
        status: 'Live',
    },
    {
        id: 'escape-01',
        title: 'Mystery Escape',
        thumbnail: escapeThumb,
        description: 'Trapped in a locked room. Solve riddles, find keys, and escape before time runs out. (In Development)',
        link: '/escape',
        status: 'Beta',
    },
];

const Home: FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            {/* Hero / Header */}
            <header className="relative overflow-hidden bg-gray-900 py-20 px-4 text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 opacity-50"></div>
                <div className="relative z-10 container mx-auto">
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-2xl">
                        GAME PORTAL
                    </h1>
                    <p className="text-xl text-gray-300 font-medium max-w-2xl mx-auto mb-8">
                        Experience the next generation of web gaming. <br className="hidden md:block" /> Hand-crafted puzzles and adventures powered by React & AI.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/tech-blog" className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-bold transition-all">
                            Tech Blog
                        </Link>
                        <a href="#gallery" className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/50 transition-all">
                            Play Games
                        </a>
                    </div>
                </div>
            </header>

            {/* Game Gallery */}
            <section id="gallery" className="container mx-auto px-4 py-20">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="text-3xl font-black text-gray-800 dark:text-gray-100">Featured Games</h2>
                    <div className="h-1 flex-grow bg-gray-200 dark:bg-gray-800 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {games.map((game) => (
                        <Link key={game.id} to={game.link} className="group relative block bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 dark:border-gray-700">

                            {/* Thumbnail Container */}
                            <div className="aspect-video w-full overflow-hidden bg-gray-900 relative">
                                <img
                                    src={game.thumbnail}
                                    alt={game.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur rounded-full text-xs font-bold text-white border border-white/10">
                                    {game.status}
                                </div>
                            </div>

                            {/* DICT Content */}
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                                    {game.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-6">
                                    {game.description}
                                </p>
                                <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold text-sm tracking-wide uppercase">
                                    Play Now <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Coming Soon Card */}
                    <div className="group relative block bg-gray-100 dark:bg-gray-800/50 rounded-3xl overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 transition-all">
                        <div className="flex flex-col items-center justify-center h-full p-12 text-center text-gray-400">
                            <span className="text-4xl mb-4 opacity-50">🚀</span>
                            <h3 className="text-xl font-bold mb-2">More Coming Soon</h3>
                            <p className="text-sm">We are constantly building new experiences.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="font-bold text-xl tracking-tighter">GAME PORTAL</div>
                    <p className="text-gray-500 text-sm">© 2026 Powered by React & Vite</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;

