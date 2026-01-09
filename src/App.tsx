import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Kanji from './components/Kanji'; 
import Hiragana from './components/Hiragana'; // <--- Importación añadida
import './App.css';

function Home() {
  return (
    <div className="app">
      <div className="app-content">
        <h1 style={{color: '#2dd4bf', fontSize: '3rem', fontWeight: 900, }}>JAPANESE APP</h1>
        <p style={{color: '#475569', fontWeight: 'bold', marginBottom: '40px', letterSpacing: '2px'}}>LEARNING SYSTEM v1.0</p>
        
        <div className="navigation-buttons">
          <Link to="/hiragana" className="nav-button">
            <span className="button-icon">あ</span>
            <span>Hiragana</span>
          </Link>
          <Link to="/kanji" className="nav-button">
            <span className="button-icon">hhh</span>
            <span>Katana</span>
          </Link>
          <Link to="/kanji" className="nav-button">
            <span className="button-icon">漢</span>
            <span>Kanji</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hiragana" element={<Hiragana />} /> {/* <--- Ruta actualizada */}
        <Route path="/kanji" element={<Kanji />} />
      </Routes>
    </Router>
  );
}