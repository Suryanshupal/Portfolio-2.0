import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ProjectSection from './pages/ProjectSection';
import SkillsSection from './pages/SkillsSection';

const App = () => {
  const [hamClicked, setHamClicked] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'night';
    }
    return 'night';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'night' ? 'day' : 'night'));
  };

  const handleClicked = () => {
    setHamClicked(!hamClicked);
  };

  return (
    <div className="main-container" data-theme={theme}>
      <Navbar
        hamBurgerClicked={handleClicked}
        hamClicked={hamClicked}
        setHamClicked={setHamClicked}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <Routes>
        <Route path="/" element={<Hero />} />
        {/* <Route path="/" element={} /> */}
        <Route path="/projects" element={<ProjectSection/>} />
        <Route path="/skills" element={<SkillsSection />} />
        <Route path="/skill" element={<SkillsSection />} />
      </Routes>

      {/* Footer can be shown always OR conditionally */}
      {/* <Footer /> */}
    </div>
  );
};

export default App;
