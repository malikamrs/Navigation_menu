import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Menu } from './Menu/Menu';
import { DriftPage } from './DriftPage/DriftPage';
import { HomePage } from './HomePage/HomePage';
import { TimeAttackPage } from './TimeAttackPage/TimeAttackPage';
import { ForzaPage } from './ForzaPage/ForzaPage';

import './App.css'

export default function App() {
  return (
    <Router>
        <Menu />
        <div className="page">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/drift" element={<DriftPage />} />
            <Route path="/timeattack" element={<TimeAttackPage />} />
            <Route path="/forza" element={<ForzaPage />} />
          </Routes>
        </div>
    </Router>
  );
}
