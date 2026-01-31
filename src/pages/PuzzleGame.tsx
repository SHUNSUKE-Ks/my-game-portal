
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import PuzzleMasterGame from '../features/puzzle/PuzzleMasterGame';

const PuzzleGame: FC = () => {
    const navigate = useNavigate();

    return (
        <PuzzleMasterGame onExit={() => navigate('/')} />
    );
};

export default PuzzleGame;
