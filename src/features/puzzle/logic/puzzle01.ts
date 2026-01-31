
import type { Coordinate } from '../types';

export const GRID_SIZE = 4;
export const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

// 完成形: [1, 2, ..., 15, 0]
export const SOLVED_STATE = Array.from({ length: TOTAL_TILES }, (_, i) => (i + 1) % TOTAL_TILES);

export const getCoord = (index: number): Coordinate => ({
    x: index % GRID_SIZE,
    y: Math.floor(index / GRID_SIZE),
});

export const getIndex = (x: number, y: number): number => {
    return y * GRID_SIZE + x;
};

/**
 * 同じ行または列に空きマスがあるかチェック
 */
export const canMoveTile = (currentIndex: number, emptyIndex: number): boolean => {
    const current = getCoord(currentIndex);
    const empty = getCoord(emptyIndex);
    // 同じ行、または同じ列であれば移動可能（スライド）
    return current.x === empty.x || current.y === empty.y;
};

export const isGameSolved = (board: number[]): boolean => {
    return board.every((val, index) => val === SOLVED_STATE[index]);
};

export const generateSolvableBoard = (steps: number = 150): number[] => {
    const board = [...SOLVED_STATE];
    let emptyIndex = board.indexOf(0);
    let lastMoveIndex = -1;

    for (let i = 0; i < steps; i++) {
        const { x, y } = getCoord(emptyIndex);
        const neighbors: number[] = [];

        if (x > 0) neighbors.push(emptyIndex - 1);
        if (x < GRID_SIZE - 1) neighbors.push(emptyIndex + 1);
        if (y > 0) neighbors.push(emptyIndex - GRID_SIZE);
        if (y < GRID_SIZE - 1) neighbors.push(emptyIndex + GRID_SIZE);

        const validCandidates = neighbors.filter(idx => idx !== lastMoveIndex);
        const targetIndex = validCandidates.length > 0
            ? validCandidates[Math.floor(Math.random() * validCandidates.length)]
            : neighbors[Math.floor(Math.random() * neighbors.length)];

        board[emptyIndex] = board[targetIndex];
        board[targetIndex] = 0;

        lastMoveIndex = emptyIndex;
        emptyIndex = targetIndex;
    }

    return board;
};
