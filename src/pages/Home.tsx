import type { FC } from 'react';
import { Link } from 'react-router-dom';

const Home: FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl font-bold mb-8 text-blue-600">Game Portal MVP</h1>
            <p className="mb-8 text-lg text-gray-700">Select a game to play:</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
                <Link to="/puzzle" className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-blue-400">
                    <h2 className="text-2xl font-semibold mb-2">Puzzle Game</h2>
                    <p className="text-gray-600">Solve challenging puzzles!</p>
                </Link>

                <Link to="/escape" className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-green-400">
                    <h2 className="text-2xl font-semibold mb-2">Escape Game</h2>
                    <p className="text-gray-600">Find clues and escape the room.</p>
                </Link>
            </div>
        </div>
    );
};

export default Home;
