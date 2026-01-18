import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Menu } from './Menu/Menu';
import { DriftPage } from './DritPage/DriftPage';
import { HomePage } from './HomePage/HomePage';
import { TimeAttackPage } from './TimeAttackPage/TimeAttackPage';
import { ForzaPage } from './ForzaPage/ForzaPage';

import './App.css'

export default function App() {
  return (
    <Router>
      <div>
        <Menu />
        <div className="page">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/drift" element={<DriftPage />} />
            <Route path="/timeattack" element={<TimeAttackPage />} />
            <Route path="/forza" element={<ForzaPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
