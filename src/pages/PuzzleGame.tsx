import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const GRID_SIZE = 3;

const PuzzleGame: FC = () => {
    // Game State
    const [grid, setGrid] = useState<boolean[]>(Array(GRID_SIZE * GRID_SIZE).fill(false));
    const [isWon, setIsWon] = useState(false);
    const [moves, setMoves] = useState(0);

    // Initialize random functional board
    useEffect(() => {
        resetGame();
    }, []);

    const resetGame = () => {
        // Start with all off
        let newGrid = Array(GRID_SIZE * GRID_SIZE).fill(false);
        // Simulate random clicks to ensure solvability
        for (let i = 0; i < 10; i++) {
            const randomIdx = Math.floor(Math.random() * newGrid.length);
            newGrid = toggleLogic(newGrid, randomIdx);
        }
        setGrid(newGrid);
        setIsWon(false);
        setMoves(0);
    };

    const toggleLogic = (currentGrid: boolean[], index: number) => {
        const newGrid = [...currentGrid];
        const row = Math.floor(index / GRID_SIZE);
        const col = index % GRID_SIZE;

        // Indices to toggle: center, up, down, left, right
        const moves = [
            { r: row, c: col },
            { r: row - 1, c: col },
            { r: row + 1, c: col },
            { r: row, c: col - 1 },
            { r: row, c: col + 1 },
        ];

        moves.forEach(({ r, c }) => {
            if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
                const targetIdx = r * GRID_SIZE + c;
                newGrid[targetIdx] = !newGrid[targetIdx];
            }
        });
        return newGrid;
    };

    const handleTileClick = (index: number) => {
        if (isWon) return;

        const newGrid = toggleLogic(grid, index);
        setGrid(newGrid);
        setMoves((prev) => prev + 1);

        // Check Win Condition (All Lights OFF)
        if (newGrid.every((cell) => !cell)) {
            setIsWon(true);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
            {/* Header */}
            <header className="p-6 bg-slate-800/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-10">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Neon Grid
                    </h1>
                    <Link
                        to="/"
                        className="px-4 py-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors text-sm font-medium"
                    >
                        Exit to Portal
                    </Link>
                </div>
            </header>

            {/* Main Game Area */}
            <main className="flex-grow flex flex-col items-center justify-center p-4 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="z-10 flex flex-col items-center gap-8">
                    <div className="text-center">
                        <p className="text-slate-400 mb-2 uppercase tracking-widest text-xs font-bold">Objective</p>
                        <h2 className="text-3xl font-light">Turn All Lights <span className="text-cyan-400 font-bold">OFF</span></h2>
                        <p className="mt-2 text-slate-500">Moves: {moves}</p>
                    </div>

                    {/* Game Grid */}
                    <div
                        className="grid grid-cols-3 gap-4 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 shadow-2xl relative"
                        style={{ width: 'fit-content' }}
                    >
                        {grid.map((isOn, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleTileClick(idx)}
                                className={`
                                    w-24 h-24 rounded-xl transition-all duration-300 ease-out relative
                                    ${isOn
                                        ? 'bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.6)] scale-100'
                                        : 'bg-slate-700 shadow-inner scale-95 opacity-60 hover:opacity-100 hover:scale-100'
                                    }
                                    ${isWon ? 'cursor-default' : 'cursor-pointer active:scale-90'}
                                `}
                                aria-label={`Toggle tile ${idx}`}
                            >
                                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent pointer-events-none`} />
                            </button>
                        ))}

                        {/* Win Overlay */}
                        {isWon && (
                            <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm rounded-2xl animate-in fade-in duration-500">
                                <div className="text-center p-6">
                                    <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-2">
                                        CLEARED!
                                    </h3>
                                    <p className="text-slate-300 mb-6">Excellent work.</p>
                                    <button
                                        onClick={resetGame}
                                        className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold shadow-lg shadow-cyan-900/20 transition-all hover:scale-105 active:scale-95"
                                    >
                                        Play Again
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Reset Button (Only visible if not won) */}
                    {!isWon && (
                        <button
                            onClick={resetGame}
                            className="text-slate-500 hover:text-cyan-400 text-sm font-medium transition-colors flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Reset Game
                        </button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default PuzzleGame;
