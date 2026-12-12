import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../pages/ProjectSection.jsx';
import Img from '../assets/img3.jpg'
import '../style/hero.css';
import '../style/footer.css';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { MdEmail } from 'react-icons/md';
import { PiMapPinLineLight } from 'react-icons/pi';

const Hero = () => {
  const [isFooterVisible, setFooterVisible] = useState(false);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const footerRef = useRef(null);
  const sidebarRef = useRef(null);
  const projectRef = useRef(null);
  const texts = [
    "Full-Stack Developer",
    "Frontend Enthusiast",
    "Backend Builder",
    "Tech Explorer"
  ];

  const [index, setIndex] = useState(0);
  const [slideOffset, setSlideOffset] = useState(100); // 100% off-screen

  // Text cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!projectRef.current) return;
      const rect = projectRef.current.getBoundingClientRect();
      const triggerStart = 280; // project cards approaching top of viewport
      const triggerEnd = -180;

      const normalized = Math.min(
        Math.max((triggerStart - rect.top) / (triggerStart - triggerEnd), 0),
        1
      );
      setSlideOffset(100 - normalized * 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        const isVisible = rect.top <= window.innerHeight; // detect as soon as footer starts appearing
        setFooterVisible(isVisible);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sidebarStyle = {
    transform: `translateX(${slideOffset}%)`,
    position: isFooterVisible ? 'absolute' : 'fixed',
    top: isFooterVisible ? `${document.body.scrollHeight - footerRef.current.offsetHeight - sidebarRef.current.offsetHeight}px` : '0',
  };


  return (
    <div className='full-hero'>
      <div className='hero'>
        <div className='hero-header'>
          <div>
            <div className="heading-container">
              <div
                className="heading-slider"
                style={{ transform: `translateY(-${index * 25}%)` }}
              >
                {texts.map((text, i) => (
                  <div className="heading-text" key={i}>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <h1>Code that Connects</h1>
            <h1>Design that Delivers</h1>
          </div>
          <div className='profile-img'>
            <div className='profile-img-here'>
              <img src={Img} alt="" />
            </div>
          </div>

        </div>

      </div>

      <h2 className='quote'>
        "Turning complex problems into clean, functional solutions. Full-stack developer with a passion for seamless user experiences."
      </h2>

      <div className='project' ref={projectRef}>
        {projects.slice(0, 3).map((proj) => (
          <ProjectCard
            key={proj.id}
            id={proj.id}
            image={proj.image}
            title={proj.title}
            badge={proj.badge}
            type={proj.type}
            role={proj.role}
            status={proj.status}
            tech={proj.tech}
            description={proj.description}
            liveLink={proj.link}
            githubLink={proj.github}
          />
        ))}
      </div>
      <div className="education-tracker" style={{ opacity: 1 - slideOffset / 100 }}>
        <h2>Journey</h2>
        <div className="tracker-bar-vertical">
          <div
            className="tracker-line"
            style={{ height: `${85 - slideOffset * 0.85}%` }}
          ></div>

          <div className={`tracker-step ${slideOffset <= 80 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">B.Tech · SCRIET</p>
              <p className="tracker-year">2020-2024</p>
            </div>
          </div>
          <div className={`tracker-step ${slideOffset <= 60 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">JSChamps · Internship</p>
              <p className="tracker-year">2024-2025</p>
            </div>
          </div>
          <div className={`tracker-step ${slideOffset <= 35 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">Anveshai Innovations · Full-Stack Developer</p>
              <p className="tracker-year">2025</p>
            </div>
          </div>
          <div className={`tracker-step ${slideOffset <= 15 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">Anveshai Innovations · Full-Stack &amp; Agentic AI Engineer</p>
              <p className="tracker-year">2025-2026</p>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={sidebarRef}
        className="slide-in-panel"
        style={sidebarStyle}>
        <div className="slide-content">
          <div className="slide-glass-box">
            <h2>Who I am</h2>
            <p>
              I&apos;m Suryanshu Pal, a Full-Stack Developer with 2+ years of experience building scalable web applications, RESTful APIs, multi-tenant SaaS platforms, and CMS systems using React.js, Next.js, Node.js, and TypeScript. I specialize in database design (MongoDB, MySQL, Drizzle ORM), secure OTP authentication, and end-to-end delivery from system architecture to responsive UI.
            </p>
          </div>
          <div className="slide-glass-box">
            <h2>What I Do</h2>
            <p>Frontend Engineering (React.js, Next.js, TypeScript, Tailwind CSS, Recoil)</p>
            <p>Backend &amp; RESTful APIs (Node.js, Fastify, Express.js)</p>
            <p>Databases &amp; Multi-Tenant SaaS (MongoDB, MySQL, Drizzle ORM)</p>
            <p>CMS, Media CDN &amp; Auth (ImageKit, Msg91 OTP Verification)</p>
            <p>AI &amp; Agentic Workflows (RAG Pipelines, AI Question Generation)</p>
          </div>
        </div>
      </div>
      <div >
        <footer className="footer" ref={footerRef}>
          <div className="footer-container">
            {/* Social Links */}
            <div className="footer-section left">
              <div className="icon-links">
                <a href="https://github.com/suryanshuPal" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href="https://linkedin.com/in/suryanshu-pal" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Resume">
                  <HiOutlineDocumentText />
                </a>
              </div>
              <div className="email">
                <MdEmail /> <a href="mailto:suryanshupal7@gmail.com">suryanshupal7@gmail.com</a>
              </div>
              <div className="location">
                <PiMapPinLineLight /> Meerut / Remote | India
              </div>
            </div>

            {/* Center: Info */}
            <div className="footer-section center">
              <p>Built with <span className="highlight">React</span>, CSS & ❤️</p>
              <p>© 2026 Suryanshu Pal · DevZone. All rights reserved.</p>
            </div>

            {/* Right: Scroll to Top */}
            <div className="footer-section right">
              <button className="scroll-top-btn" onClick={scrollToTop}>
                <FaArrowUp /> Back to Top
              </button>
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
};

export default Hero;
