import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Hero from './pages/Hero';
import Features from './pages/Features';
import Dedicate from './pages/Dedicate';
import WallOfLove from './pages/WallOfLove';
import DJBooth from './pages/DJBooth';
import Analytics from './pages/Analytics';
import LoginModal from './components/LoginModal';

export default function App() {
  const [page, setPage] = useState('hero');
  const [toast, setToast] = useState({ show: false, icon: '', title: '', sub: '' });
  const [loginOpen, setLoginOpen] = useState(false);

  const showToast = (icon, title, sub) => {
    setToast({ show: true, icon, title, sub });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3500);
  };

  const navigate = (p) => setPage(p);

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <Navbar page={page} navigate={navigate} onLogin={() => setLoginOpen(true)} />

      {page === 'hero'      && <Hero navigate={navigate} />}
      {page === 'features'  && <Features />}
      {page === 'dedicate'  && <Dedicate showToast={showToast} />}
      {page === 'wall'      && <WallOfLove showToast={showToast} />}
      {page === 'dj'        && <DJBooth showToast={showToast} />}
      {page === 'analytics' && <Analytics />}

      <Toast {...toast} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} showToast={showToast} />
    </div>
  );
}
