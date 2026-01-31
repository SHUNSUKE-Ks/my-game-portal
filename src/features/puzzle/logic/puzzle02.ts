
export const GRID_SIZE = 5;
export const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;

export const getNeighbors = (index: number): number[] => {
    const neighbors: number[] = [index];
    const x = index % GRID_SIZE;
    const y = Math.floor(index / GRID_SIZE);

    if (x > 0) neighbors.push(index - 1);
    if (x < GRID_SIZE - 1) neighbors.push(index + 1);
    if (y > 0) neighbors.push(index - GRID_SIZE);
    if (y < GRID_SIZE - 1) neighbors.push(index + GRID_SIZE);

    return neighbors;
};

export const isSolved = (board: boolean[]): boolean => {
    return board.every((cell) => !cell);
};

export const generateSolvableBoard = (difficulty: number = 20): boolean[] => {
    const board = new Array(TOTAL_CELLS).fill(false);
    const pressIndices = new Set<number>();

    // To ensure solvability, we simulate random presses starting from a solved state (all off)
    while (pressIndices.size < difficulty) {
        pressIndices.add(Math.floor(Math.random() * TOTAL_CELLS));
    }

    pressIndices.forEach((idx) => {
        const neighbors = getNeighbors(idx);
        neighbors.forEach((n) => {
            board[n] = !board[n];
        });
    });

    return board;
};
