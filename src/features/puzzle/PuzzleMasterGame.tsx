
import React, { useState, useEffect } from 'react';
import { Puzzle01Board } from './components/Puzzle01Board';
import { Puzzle02Board } from './components/Puzzle02Board';
import { usePuzzle01Store } from './store/usePuzzle01Store';
import { usePuzzle02Store } from './store/usePuzzle02Store';

import type { Screen } from './types';

type PuzzleType = '15puzzle' | 'lightsout';

interface PuzzleMasterGameProps {
    onExit: () => void;
}

const PuzzleMasterGame: React.FC<PuzzleMasterGameProps> = ({ onExit }) => {
    const [screen, setScreen] = useState<Screen>('title');
    const [activePuzzle, setActivePuzzle] = useState<PuzzleType>('15puzzle');
    const [bgImage] = useState<string | null>(null);

    // Store access to check status
    const p1Status = usePuzzle01Store(s => s.status);
    const p1Moves = usePuzzle01Store(s => s.moves);
    const p1Reset = usePuzzle01Store(s => s.resetGame);

    const p2Status = usePuzzle02Store(s => s.status);
    const p2Moves = usePuzzle02Store(s => s.moves);
    const p2Reset = usePuzzle02Store(s => s.resetGame);

    // Auto-transition to Result screen
    useEffect(() => {
        if (screen === 'game') {
            if (activePuzzle === '15puzzle' && p1Status === 'cleared') {
                const timer = setTimeout(() => setScreen('result'), 1000);
                return () => clearTimeout(timer);
            }
            if (activePuzzle === 'lightsout' && p2Status === 'cleared') {
                const timer = setTimeout(() => setScreen('result'), 1000);
                return () => clearTimeout(timer);
            }
        }
    }, [screen, activePuzzle, p1Status, p2Status]);

    const handleStartGame = () => {
        setScreen('tutorial');
    };

    const handleTutorialComplete = () => {
        if (activePuzzle === '15puzzle') p1Reset();
        else p2Reset();
        setScreen('game');
    };

    const handleRetry = () => {
        if (activePuzzle === '15puzzle') p1Reset();
        else p2Reset();
        setScreen('game');
    };

    const handleBackToTitle = () => {
        setScreen('title');
    };

    // --- SCREENS ---

    const renderTitle = () => (
        <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-gray-900">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {bgImage ? (
                    <img src={bgImage} alt="AI Generated Background" className="w-full h-full object-cover opacity-30" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-gray-900 to-black opacity-90"></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
            </div>

            <div className="relative z-10 text-center space-y-8 p-4 w-full max-w-sm">
                <div className="space-y-2">
                    <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-2xl tracking-tighter">
                        PUZZLE<br />MASTER
                    </h1>
                    <p className="text-gray-400 tracking-[0.5em] text-sm font-bold uppercase">Pro Collection</p>
                </div>

                <div className="flex flex-col gap-4 w-full mx-auto">
                    <div className="flex bg-gray-800/80 backdrop-blur rounded-xl p-1 border border-gray-700">
                        <button
                            onClick={() => setActivePuzzle('15puzzle')}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activePuzzle === '15puzzle' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            15-Puzzle
                        </button>
                        <button
                            onClick={() => setActivePuzzle('lightsout')}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activePuzzle === 'lightsout' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            Lights Out
                        </button>
                    </div>

                    <button
                        onClick={handleStartGame}
                        className="w-full py-4 bg-white text-indigo-900 rounded-xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                    >
                        START GAME
                    </button>



                    <button
                        onClick={onExit}
                        className="w-full py-3 bg-red-600/80 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-colors mt-4 shadow-lg"
                    >
                        EXIT TO PORTAL
                    </button>
                </div>
            </div>

            <div className="absolute bottom-4 text-xs text-gray-600 font-mono">
                Powered by Google Gemini
            </div>
        </div>
    );

    const renderTutorial = () => (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
            <div className="max-w-md w-full space-y-8">
                <h2 className="text-3xl font-black text-center text-indigo-400">
                    HOW TO PLAY
                </h2>

                <div className="bg-gray-800/50 p-6 rounded-3xl border border-gray-700 space-y-6">
                    {activePuzzle === '15puzzle' ? (
                        <>
                            <div className="flex gap-4">
                                <span className="text-4xl">👆</span>
                                <div>
                                    <h3 className="font-bold text-lg">Slide to Move</h3>
                                    <p className="text-gray-400 text-sm">Tap tiles to slide them into the empty space. Order them 1 to 15.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-4xl">🚀</span>
                                <div>
                                    <h3 className="font-bold text-lg">Multi-Slide</h3>
                                    <p className="text-gray-400 text-sm">Tap a tile in the same row/column as the empty space to move multiple tiles at once.</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex gap-4">
                                <span className="text-4xl">💡</span>
                                <div>
                                    <h3 className="font-bold text-lg">Toggle Lights</h3>
                                    <p className="text-gray-400 text-sm">Tapping a light toggles it and its neighbors (Up, Down, Left, Right).</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-4xl">🌑</span>
                                <div>
                                    <h3 className="font-bold text-lg">Goal: Total Darkness</h3>
                                    <p className="text-gray-400 text-sm">Turn off all the lights on the board to win.</p>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <button
                    onClick={handleTutorialComplete}
                    className="w-full py-4 bg-indigo-600 rounded-xl font-bold text-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-900/50"
                >
                    I'm Ready!
                </button>
            </div>
        </div>
    );

    const renderGame = () => (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 pb-12 pt-8">
            <div className="max-w-5xl mx-auto px-4">
                {/* Simple Header */}
                <div className="flex justify-between items-center mb-8">
                    <button onClick={handleBackToTitle} className="text-sm font-bold text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        ← Exit
                    </button>
                    <h2 className="text-xl font-black uppercase tracking-wider">{activePuzzle === '15puzzle' ? '15-Puzzle' : 'Lights Out'}</h2>
                    <div className="w-8"></div> {/* Spacer */}
                </div>

                <div className="bg-white dark:bg-gray-950 p-6 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-800 transition-all">
                    {activePuzzle === '15puzzle' ? <Puzzle01Board /> : <Puzzle02Board />}
                </div>
            </div>
        </div>
    );

    const renderResult = () => {
        const moves = activePuzzle === '15puzzle' ? p1Moves : p2Moves;
        return (
            <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-600/20 animate-pulse"></div>
                <div className="relative z-10 bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-2xl max-w-sm w-full text-center border-4 border-indigo-500/50">
                    <div className="text-6xl mb-4">🎉</div>
                    <h2 className="text-4xl font-black text-indigo-500 mb-2">CLEARED!</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 font-medium">Outstanding Performance</p>

                    <div className="grid grid-cols-1 gap-4 mb-8">
                        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl">
                            <span className="block text-xs text-gray-500 uppercase font-bold">Total Moves</span>
                            <span className="text-3xl font-black text-gray-800 dark:text-white">{moves}</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <button
                            onClick={handleRetry}
                            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-500 transition-all shadow-lg"
                        >
                            Play Again
                        </button>
                        <button
                            onClick={handleBackToTitle}
                            className="w-full py-3 border-2 border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                        >
                            Return to Title
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            {screen === 'title' && renderTitle()}
            {screen === 'tutorial' && renderTutorial()}
            {screen === 'game' && renderGame()}
            {screen === 'result' && renderResult()}
        </>
    );
};

export default PuzzleMasterGame;
