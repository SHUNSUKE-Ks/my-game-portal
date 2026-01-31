
import React, { useEffect, useState, useRef } from 'react';
import { usePuzzle01Store } from '../store/usePuzzle01Store';
import { getCoord, GRID_SIZE } from '../logic/puzzle01';
import { getGeminiHint } from '../services/geminiService';

const TILE_SIZE = 80;
const GAP = 8;
const BOARD_PADDING = 12;
const BOARD_SIZE = (TILE_SIZE + GAP) * GRID_SIZE + (BOARD_PADDING * 2) - GAP;

export const Puzzle01Board: React.FC = () => {
    const { board, status, moves, startTime, handleTileClick, initializeGame } = usePuzzle01Store();
    const [hint, setHint] = useState<string | null>(null);
    const [loadingHint, setLoadingHint] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        // Only initialize if board is empty to prevent resetting on screen switch if state is preserved
        if (board.length === 0) {
            initializeGame();
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    useEffect(() => {
        if (status === 'playing' && startTime) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = window.setInterval(() => {
                setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
            }, 1000);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
    }, [status, startTime]);

    const requestHint = async () => {
        setLoadingHint(true);
        setHint(null);
        const result = await getGeminiHint(board, "15-Puzzle (Slide Puzzle)");
        setHint(result);
        setLoadingHint(false);
    };

    if (board.length === 0) return null;

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto space-y-6">
            <div className="flex justify-between w-full px-4 text-sm font-bold text-gray-500">
                <div className="flex space-x-4">
                    <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-4 py-1 rounded-full shadow-sm">Moves: {moves}</span>
                    <span className="bg-purple-50 dark:bg-purple-900/20 text-purple-600 px-4 py-1 rounded-full shadow-sm">Time: {formatTime(elapsedTime)}</span>
                </div>
            </div>

            <div className="relative p-2 bg-gray-200 dark:bg-gray-800 rounded-[2rem] shadow-2xl border-4 border-white dark:border-gray-700">
                <svg
                    width="100%"
                    height="100%"
                    viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`}
                    className="max-w-md w-full aspect-square bg-gray-300 dark:bg-gray-900 rounded-2xl overflow-visible"
                    style={{ touchAction: 'none' }}
                >
                    {board.map((tileNumber, index) => {
                        if (tileNumber === 0) return null;

                        const { x, y } = getCoord(index);
                        const posX = BOARD_PADDING + x * (TILE_SIZE + GAP);
                        const posY = BOARD_PADDING + y * (TILE_SIZE + GAP);

                        return (
                            <g
                                key={`tile-${tileNumber}`}
                                transform={`translate(${posX}, ${posY})`}
                                onClick={() => handleTileClick(index)}
                                className="cursor-pointer transition-transform duration-[400ms] cubic-bezier(0.4, 0, 0.2, 1)"
                            >
                                <rect
                                    width={TILE_SIZE}
                                    height={TILE_SIZE}
                                    rx={14}
                                    className="fill-black/10 translate-y-1 translate-x-0.5"
                                />
                                <rect
                                    width={TILE_SIZE}
                                    height={TILE_SIZE}
                                    rx={14}
                                    className={`${status === 'cleared'
                                            ? 'fill-green-500'
                                            : 'fill-gradient-to-br from-blue-400 to-blue-600 fill-blue-500'
                                        } stroke-white/20 stroke-2`}
                                />
                                <text
                                    x={TILE_SIZE / 2}
                                    y={TILE_SIZE / 2}
                                    dy=".35em"
                                    textAnchor="middle"
                                    className="fill-white text-3xl font-black select-none pointer-events-none drop-shadow-md"
                                >
                                    {tileNumber}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>

            <div className="flex w-full gap-4">
                <button
                    onClick={() => initializeGame()}
                    className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl font-black text-gray-700 dark:text-gray-200 hover:border-blue-500 transition-all shadow-sm"
                >
                    Reshuffle
                </button>
                <button
                    onClick={requestHint}
                    disabled={loadingHint || status === 'cleared'}
                    className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg flex items-center justify-center"
                >
                    {loadingHint ? "AI is Analyzing..." : "AI Suggestion"}
                </button>
            </div>

            {hint && (
                <div className="w-full p-4 bg-indigo-50 dark:bg-indigo-900/30 border-l-8 border-indigo-500 rounded-xl animate-in slide-in-from-top-4 duration-300">
                    <p className="text-sm text-indigo-900 dark:text-indigo-200 font-medium italic">
                        " {hint} "
                    </p>
                </div>
            )}
        </div>
    );
};
