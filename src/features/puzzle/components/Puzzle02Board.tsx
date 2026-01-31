
import React, { useEffect, useState } from 'react';
import { usePuzzle02Store } from '../store/usePuzzle02Store';
import { getGeminiHint } from '../services/geminiService';

export const Puzzle02Board: React.FC = () => {
    const { board, status, moves, toggleCell, initializeGame } = usePuzzle02Store();
    const [hint, setHint] = useState<string | null>(null);
    const [loadingHint, setLoadingHint] = useState(false);

    useEffect(() => {
        if (board.length === 0) initializeGame();
    }, []);

    const requestHint = async () => {
        setLoadingHint(true);
        setHint(null);
        const result = await getGeminiHint(board.map(b => b ? 1 : 0), "Lights Out (5x5 grid)");
        setHint(result);
        setLoadingHint(false);
    };

    if (board.length === 0) return <div className="text-center p-10">Loading...</div>;

    return (
        <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-6">
            <div className="flex justify-between w-full px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-3 py-1 rounded-full">
                    Moves: {moves}
                </span>
            </div>

            <div className="grid grid-cols-5 gap-3 p-4 bg-gray-100 dark:bg-gray-800 rounded-3xl shadow-inner border-4 border-gray-200 dark:border-gray-700">
                {board.map((isOn, idx) => (
                    <button
                        key={idx}
                        onClick={() => toggleCell(idx)}
                        className={`
              w-12 h-12 md:w-16 md:h-16 rounded-xl transition-all duration-300 transform active:scale-95
              ${isOn
                                ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.6)] border-2 border-yellow-300'
                                : 'bg-gray-300 dark:bg-gray-700 border-2 border-gray-400 dark:border-gray-600'}
            `}
                        aria-label={`Toggle light at ${idx}`}
                    />
                ))}
            </div>

            <div className="w-full space-y-4">
                <div className="flex gap-4">
                    <button
                        onClick={() => initializeGame()}
                        className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
                    >
                        Restart
                    </button>
                    <button
                        onClick={requestHint}
                        disabled={loadingHint || status === 'cleared'}
                        className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg flex items-center justify-center"
                    >
                        {loadingHint ? "Consulting AI..." : "AI Hint"}
                    </button>
                </div>

                {hint && (
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 rounded-r-xl animate-in fade-in slide-in-from-left duration-300">
                        <p className="text-sm text-indigo-800 dark:text-indigo-200 italic leading-relaxed">
                            " {hint} "
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
