import type { FC } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const EscapeGame: FC = () => {
    // Game State
    const [hasKey, setHasKey] = useState(false);
    const [isEscaped, setIsEscaped] = useState(false);
    const [message, setMessage] = useState("You are trapped in a locked room.");
    const [keyFound, setKeyFound] = useState(false); // To remove key visuals after finding

    const handleObjectClick = (objectName: string) => {
        if (isEscaped) return;

        switch (objectName) {
            case 'door':
                if (hasKey) {
                    setIsEscaped(true);
                    setMessage("The key fits! You unlock the door and escape.");
                } else {
                    setMessage("It's locked tight. You need a key.");
                }
                break;
            case 'plant':
                if (!keyFound) {
                    setHasKey(true);
                    setKeyFound(true);
                    setMessage("You found a Golden Key hidden in the plant!");
                } else {
                    setMessage("Just a nice plant. nothing else here.");
                }
                break;
            case 'painting':
                setMessage("A weird abstract painting. Doesn't seem movable.");
                break;
            default:
                break;
        }
    };

    return (
        <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col font-sans">
            {/* Header / HUD */}
            <header className="p-4 bg-stone-800 border-b border-stone-700 flex justify-between items-center shadow-lg z-10">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold text-orange-400 tracking-wider">ESCAPE ROOM</h1>
                    <div className="bg-stone-950 px-4 py-1.5 rounded-lg border border-stone-700 flex items-center gap-2">
                        <span className="text-xs text-stone-500 uppercase font-bold">Inventory</span>
                        {hasKey ? (
                            <span className="text-yellow-400 font-bold flex items-center gap-1">
                                <span className="text-lg">🔑</span> Golden Key
                            </span>
                        ) : (
                            <span className="text-stone-600 italic text-sm">Empty</span>
                        )}
                    </div>
                </div>
                <Link to="/" className="text-stone-400 hover:text-white transition-colors text-sm">Exit</Link>
            </header>

            {/* Game Scene */}
            <main className="flex-grow flex flex-col items-center justify-center p-6 relative">

                {/* 3D-ish Room View */}
                <div className="relative w-full max-w-4xl aspect-video bg-stone-800 rounded-xl shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] border border-stone-700 overflow-hidden group">

                    {/* Background Wall Texture */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

                    {/* Win Screen Overlay */}
                    {isEscaped ? (
                        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/90 animate-in fade-in duration-1000">
                            <h2 className="text-6xl font-black text-green-500 mb-6 tracking-tighter">ESCAPED</h2>
                            <p className="text-stone-400 text-xl mb-8">You successfully left the room.</p>
                            <Link
                                to="/"
                                className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white rounded font-bold transition-all"
                            >
                                Return to Portal
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Room Objects */}

                            {/* DOOR */}
                            <button
                                onClick={() => handleObjectClick('door')}
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[45%] w-32 h-64 bg-stone-700 border-4 border-stone-900 shadow-2xl hover:bg-stone-600 transition-colors flex items-center justify-end pr-4 group-hover/door"
                            >
                                {/* Door Knob */}
                                <div className="w-4 h-4 rounded-full bg-yellow-600 shadow-sm"></div>
                            </button>

                            {/* PLANT (Hiding Spot) */}
                            <button
                                onClick={() => handleObjectClick('plant')}
                                className="absolute bottom-10 left-20 transition-transform hover:scale-105 active:scale-95"
                            >
                                <div className="w-24 h-32 relative">
                                    <div className="absolute bottom-0 w-16 h-16 bg-orange-800 rounded mx-auto left-0 right-0 shadow-lg"></div> {/* Pot */}
                                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-4 h-24 bg-green-700 rounded-full"></div> {/* Stem */}
                                    <div className="absolute top-0 w-32 h-32 bg-green-600 rounded-full opacity-80 left-1/2 -translate-x-1/2 blur-sm"></div> {/* Foliage */}
                                    <span className="sr-only">Plant</span>
                                </div>
                            </button>

                            {/* PAINTING (Distraction) */}
                            <button
                                onClick={() => handleObjectClick('painting')}
                                className="absolute top-20 right-32 w-40 h-32 bg-indigo-900 border-8 border-yellow-900 shadow-lg hover:border-yellow-700 transition-colors flex items-center justify-center overflow-hidden"
                            >
                                <div className="w-full h-full bg-gradient-to-tr from-purple-500 to-pink-500 opacity-50"></div>
                            </button>
                        </>
                    )}
                </div>

                {/* Message Log */}
                <div className="mt-6 h-16 w-full max-w-2xl bg-black/50 backdrop-blur rounded-lg border border-stone-700 flex items-center justify-center p-4">
                    <p className="text-lg font-mono text-center text-orange-200 animate-pulse">{message}</p>
                </div>

            </main>
        </div>
    );
};

export default EscapeGame;
