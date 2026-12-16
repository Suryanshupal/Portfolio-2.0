import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useTransform } from 'framer-motion';
import { HiOutlineDocumentText, HiOutlineDocumentDownload } from 'react-icons/hi';
import ProjectCard from '../components/ProjectCard.jsx';
import Footer from './Footer.jsx';
import { projects } from '../pages/ProjectSection.jsx';
import Img from '../assets/img3.jpg'
import '../style/hero.css';

const HERO_ROLES = [
  "Full-Stack Developer",
  "Frontend Enthusiast",
  "Backend Builder",
  "Tech Explorer"
];

const Hero = () => {
  const [isFooterVisible, setFooterVisible] = useState(false);
  const [isResumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!isResumeOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isResumeOpen]);

  const footerRef = useRef(null);
  const sidebarRef = useRef(null);
  const projectRef = useRef(null);
  const journeyRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [journeyProgress, setJourneyProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const updateMatch = () => setIsMobile(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  const { scrollYProgress: mobilePanelProgress } = useScroll({
    target: sidebarRef,
    offset: ['start 95%', 'start 35%'],
  });
  const mobilePanelScale = useTransform(mobilePanelProgress, [0, 1], [0.9, 1]);
  const mobilePanelY = useTransform(mobilePanelProgress, [0, 1], [48, 0]);
  const mobilePanelOpacity = useTransform(mobilePanelProgress, [0, 0.35, 1], [0.35, 0.85, 1]);
  const mobilePanelRotateX = useTransform(mobilePanelProgress, [0, 1], [12, 0]);
  const [index, setIndex] = useState(0);
  const [slideOffset, setSlideOffset] = useState(100); // 100% off-screen

  // Text cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % HERO_ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (projectRef.current) {
        const rect = projectRef.current.getBoundingClientRect();
        const triggerStart = 280; // project cards approaching top of viewport
        const triggerEnd = -180;

        const normalized = Math.min(
          Math.max((triggerStart - rect.top) / (triggerStart - triggerEnd), 0),
          1
        );
        setSlideOffset(100 - normalized * 100);
      }

      if (journeyRef.current) {
        const jRect = journeyRef.current.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.2;
        const jNorm = Math.min(Math.max((start - jRect.top) / (start - end), 0), 1);
        setJourneyProgress(jNorm);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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

  const sidebarStyle = isMobile
    ? {
        scale: mobilePanelScale,
        y: mobilePanelY,
        opacity: mobilePanelOpacity,
        rotateX: mobilePanelRotateX,
        transformPerspective: 1000,
      }
    : {
        transform: `translateX(${slideOffset}%)`,
        position: isFooterVisible ? 'absolute' : 'fixed',
        top:
          isFooterVisible && footerRef.current && sidebarRef.current
            ? `${document.body.scrollHeight - footerRef.current.offsetHeight - sidebarRef.current.offsetHeight}px`
            : '0',
      };

  const activeStepPercent = isMobile ? journeyProgress * 100 : 100 - slideOffset;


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
                {HERO_ROLES.map((text, i) => (
                  <div className="heading-text" key={i}>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <h1>Code that Connects</h1>
            <h1>Design that Delivers</h1>
            <button
              type="button"
              className="hero-resume-btn"
              onClick={() => setResumeOpen(true)}
            >
              <HiOutlineDocumentText /> View Resume
            </button>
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
      <div
        ref={journeyRef}
        className="education-tracker"
        style={{ opacity: isMobile ? 1 : 1 - slideOffset / 100 }}
      >
        <h2>Journey</h2>
        <div className="tracker-bar-vertical">
          <div
            className="tracker-line"
            style={{ height: `${activeStepPercent * 0.85}%` }}
          ></div>

          <div className={`tracker-step ${activeStepPercent >= 20 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">B.Tech · SCRIET</p>
              <p className="tracker-year">2020-2024</p>
            </div>
          </div>
          <div className={`tracker-step ${activeStepPercent >= 40 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">JSChamps · Internship</p>
              <p className="tracker-year">2024-2025</p>
            </div>
          </div>
          <div className={`tracker-step ${activeStepPercent >= 65 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">Anveshai Innovations · Full-Stack Developer</p>
              <p className="tracker-year">2025</p>
            </div>
          </div>
          <div className={`tracker-step ${activeStepPercent >= 85 ? 'active' : ''}`}>
            <div className="circle"></div>
            <div className="tracker-info">
              <p className="tracker-title">Anveshai Innovations · Full-Stack &amp; Agentic AI Engineer</p>
              <p className="tracker-year">2025-2026</p>
            </div>
          </div>
        </div>
      </div>

      <Motion.div
        ref={sidebarRef}
        className="slide-in-panel"
        style={sidebarStyle}
      >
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
      </Motion.div>
      <Footer ref={footerRef} />

      <AnimatePresence>
        {isResumeOpen && (
          <Motion.div
            className="resume-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setResumeOpen(false)}
          >
            <Motion.div
              className="resume-genie-window"
              onClick={(e) => e.stopPropagation()}
              initial={{
                opacity: 0,
                scaleX: 0.03,
                scaleY: 0.03,
                y: 260,
                skewX: 14,
                borderRadius: '50%',
              }}
              animate={{
                opacity: 1,
                scaleX: 1,
                scaleY: 1,
                y: 0,
                skewX: 0,
                borderRadius: '16px',
              }}
              exit={{
                opacity: 0,
                scaleX: 0.03,
                scaleY: 0.03,
                y: 260,
                skewX: -12,
                borderRadius: '50%',
              }}
              transition={{
                duration: 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="resume-window-bar">
                <div className="mac-dots">
                  <button
                    type="button"
                    className="mac-dot red"
                    aria-label="Close resume"
                    onClick={() => setResumeOpen(false)}
                  />
                  <span className="mac-dot yellow" />
                  <span className="mac-dot green" />
                </div>
                <span className="resume-window-title">Suryanshu-pal.pdf</span>
                <div className="resume-window-actions">
                  <a
                    className="resume-window-download"
                    href="/resume/Suryanshu-pal.pdf"
                    download="Suryanshu-pal.pdf"
                  >
                    <HiOutlineDocumentDownload /> Download
                  </a>
                  <button
                    type="button"
                    className="resume-window-close"
                    onClick={() => setResumeOpen(false)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="resume-window-body">
                <iframe
                  src="/resume/Suryanshu-pal.pdf#view=FitH"
                  title="Suryanshu Pal Resume"
                />
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Hero;
