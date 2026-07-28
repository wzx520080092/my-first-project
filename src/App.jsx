import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import MistakesPage from './pages/MistakesPage';
import PointsPage from './pages/PointsPage';
import PlanPage from './pages/PlanPage';
import RecitePage from './pages/RecitePage';
import ExamPage from './pages/ExamPage';
import SettingsPage from './pages/SettingsPage';

const navRoutes = ['/', '/chat', '/mistakes', '/recite', '/settings'];

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeNavKey, setActiveNavKey] = useState('home');

  useEffect(() => {
    const path = location.pathname;
    const keyMap = {
      '/': 'home',
      '/chat': 'learn',
      '/mistakes': 'mistakes',
      '/recite': 'recite',
      '/settings': 'settings',
    };
    setActiveNavKey(keyMap[path] || 'home');
  }, [location.pathname]);

  const handleNavigate = (path) => {
    navigate(path);
  };

  const showBottomNav = navRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
        <Route path="/chat" element={<ChatPage onNavigate={handleNavigate} />} />
        <Route path="/mistakes" element={<MistakesPage />} />
        <Route path="/points" element={<PointsPage onNavigate={handleNavigate} />} />
        <Route path="/plan" element={<PlanPage onNavigate={handleNavigate} />} />
        <Route path="/recite" element={<RecitePage onNavigate={handleNavigate} />} />
        <Route path="/exam" element={<ExamPage onNavigate={handleNavigate} />} />
        <Route path="/settings" element={<SettingsPage onNavigate={handleNavigate} />} />
      </Routes>
      {showBottomNav && (
        <BottomNav activeKey={activeNavKey} onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}