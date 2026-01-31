
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PuzzleGame from './pages/PuzzleGame';
import EscapeGame from './pages/EscapeGame';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/puzzle" element={<PuzzleGame />} />
        <Route path="/escape" element={<EscapeGame />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
