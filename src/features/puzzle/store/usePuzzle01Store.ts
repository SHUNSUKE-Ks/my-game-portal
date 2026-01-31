
import { create } from 'zustand';
import { generateSolvableBoard, isGameSolved, getCoord, getIndex } from '../logic/puzzle01';
import type { GameStatus } from '../types';

interface Puzzle01State {
    board: number[];
    status: GameStatus;
    moves: number;
    startTime: number | null;
    endTime: number | null;

    initializeGame: (difficulty?: number) => void;
    handleTileClick: (index: number) => void;
    resetGame: () => void;
}

export const usePuzzle01Store = create<Puzzle01State>((set, get) => ({
    board: [],
    status: 'idle',
    moves: 0,
    startTime: null,
    endTime: null,

    initializeGame: (difficulty = 150) => {
        const newBoard = generateSolvableBoard(difficulty);
        set({
            board: newBoard,
            status: 'playing',
            moves: 0,
            startTime: Date.now(),
            endTime: null
        });
    },

    handleTileClick: (clickedIndex: number) => {
        const { board, status, moves } = get();
        if (status !== 'playing') return;

        const emptyIndex = board.indexOf(0);
        const clickedCoord = getCoord(clickedIndex);
        const emptyCoord = getCoord(emptyIndex);

        // 同じ行または列にあるか確認
        if (clickedCoord.x === emptyCoord.x || clickedCoord.y === emptyCoord.y) {
            const newBoard = [...board];
            let moveCount = 0;

            // X方向の移動
            if (clickedCoord.y === emptyCoord.y) {
                const step = clickedCoord.x < emptyCoord.x ? 1 : -1;
                for (let x = emptyCoord.x; x !== clickedCoord.x; x -= step) {
                    const fromIdx = getIndex(x - step, clickedCoord.y);
                    const toIdx = getIndex(x, clickedCoord.y);
                    newBoard[toIdx] = newBoard[fromIdx];
                    newBoard[fromIdx] = 0;
                    moveCount = 1; // 一連のスライドを1手とカウント
                }
            }
            // Y方向の移動
            else {
                const step = clickedCoord.y < emptyCoord.y ? 1 : -1;
                for (let y = emptyCoord.y; y !== clickedCoord.y; y -= step) {
                    const fromIdx = getIndex(clickedCoord.x, y - step);
                    const toIdx = getIndex(clickedCoord.x, y);
                    newBoard[toIdx] = newBoard[fromIdx];
                    newBoard[fromIdx] = 0;
                    moveCount = 1;
                }
            }

            if (moveCount > 0) {
                const isSolved = isGameSolved(newBoard);
                set({
                    board: newBoard,
                    moves: moves + 1,
                    status: isSolved ? 'cleared' : 'playing',
                    endTime: isSolved ? Date.now() : null
                });
            }
        }
    },

    resetGame: () => {
        get().initializeGame();
    }
}));
