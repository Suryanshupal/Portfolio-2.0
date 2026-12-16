import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ProjectSection from './pages/ProjectSection';
import SkillsSection from './pages/SkillsSection';

const App = () => {
    const [hamClicked, setHamClicked]= useState(false)

    const handleClicked = ()=>{
    setHamClicked(!hamClicked)
    console.log(hamClicked);
  }
  return (
    <div className='main-container'>
      <Navbar hamBurgerClicked={handleClicked} hamClicked={hamClicked} setHamClicked={setHamClicked}/>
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
