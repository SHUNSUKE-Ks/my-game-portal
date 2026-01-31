
import { create } from 'zustand';
import { generateSolvableBoard, getNeighbors, isSolved } from '../logic/puzzle02';
import type { GameStatus } from '../types';

interface Puzzle02State {
    board: boolean[];
    status: GameStatus;
    moves: number;
    startTime: number | null;

    initializeGame: (difficulty?: number) => void;
    toggleCell: (index: number) => void;
    resetGame: () => void;
}

export const usePuzzle02Store = create<Puzzle02State>((set, get) => ({
    board: [],
    status: 'idle',
    moves: 0,
    startTime: null,

    initializeGame: (difficulty = 20) => {
        const newBoard = generateSolvableBoard(difficulty);
        set({
            board: newBoard,
            status: 'playing',
            moves: 0,
            startTime: Date.now()
        });
    },

    toggleCell: (index: number) => {
        const { board, status, moves } = get();
        if (status !== 'playing') return;

        const newBoard = [...board];
        const neighbors = getNeighbors(index);
        neighbors.forEach((n) => {
            newBoard[n] = !newBoard[n];
        });

        const solved = isSolved(newBoard);
        set({
            board: newBoard,
            moves: moves + 1,
            status: solved ? 'cleared' : 'playing'
        });
    },

    resetGame: () => {
        get().initializeGame();
    }
}));
