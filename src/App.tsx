
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PuzzleGame from './pages/PuzzleGame';
import EscapeGame from './pages/EscapeGame';
import TechBlog from './pages/TechBlog';
import BlogPost from './pages/BlogPost';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/puzzle" element={<PuzzleGame />} />
        <Route path="/escape" element={<EscapeGame />} />
        <Route path="/tech-blog" element={<TechBlog />} />
        <Route path="/tech-blog/:id" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
