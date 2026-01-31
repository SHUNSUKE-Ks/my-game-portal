
export type GameStatus = 'idle' | 'playing' | 'cleared';
export type Screen = 'title' | 'tutorial' | 'game' | 'result';

export interface Coordinate {
    x: number;
    y: number;
}

export interface PuzzleInfo {
    id: string;
    title: string;
    thumbnail: string;
    description: string;
    gameDict: string[];
    tutorial: Array<{
        step: number;
        title: string;
        description: string;
    }>;
}

export interface GameState {
    board: number[];
    status: GameStatus;
    moves: number;
    startTime: number | null;
    endTime: number | null;
}
