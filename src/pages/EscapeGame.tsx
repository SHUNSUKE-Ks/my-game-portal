import type { FC } from 'react';
import { Link } from 'react-router-dom';

const EscapeGame: FC = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="p-4 bg-green-700 text-white shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Escape Game</h1>
                    <Link to="/" className="text-white hover:underline">Back to Portal</Link>
                </div>
            </header>

            <main className="flex-grow flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-gray-200">
                    <div className="w-64 h-64 bg-gray-800 rounded-lg mb-4 mx-auto flex items-center justify-center text-gray-400">
                        {/* Game Canvas Placeholder */}
                        <span>Escape Room Canvas</span>
                    </div>
                    <p className="text-xl font-semibold text-gray-800">Escape Game is valid!</p>
                    <p className="text-sm text-gray-500 mt-2">(Implementation In Progress)</p>
                </div>
            </main>
        </div>
    );
};

export default EscapeGame;
