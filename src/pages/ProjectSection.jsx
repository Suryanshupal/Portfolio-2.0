import React, { useState, useRef, useEffect } from 'react';
import { motion as Motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Footer from '../components/Footer';
import '../style/projectSection.css';
import instituteImg from '../assets/project-institute.jpg';
import dizeduImg from '../assets/project-dizedu.jpg';
import cmsImg from '../assets/project-cms.jpg';
import recentAffairsImg from '../assets/project-recentaffairs.jpg';
import bookstoreImg from '../assets/project-bookstore.jpg';

export const projects = [
  {
    id: 1,
    title: 'Institute: AI-Powered Education Platform',
    badge: 'AI • EdTech',
    type: 'Company Project',
    role: 'Frontend & API Integration',
    status: 'Completed',
    tech: ['React.js', 'REST APIs', 'AI Question Gen', 'Dynamic Flows'],
    description:
      'An education platform that uses AI to generate questions automatically. I contributed to the frontend architecture, RESTful API integrations, and dynamic assessment flows.',
    link: 'https://YOUR-LINK-HERE',
    github: 'https://github.com/suryanshuPal/institute-dizedu',
    image: instituteImg,
  },
  {
    id: 2,
    title: 'Dizedu: Education Platform',
    badge: 'EdTech',
    type: 'Production Platform',
    role: 'Frontend Lead',
    status: 'Live',
    tech: ['React.js', 'Component Library', 'Responsive UI'],
    description:
      'A student-facing education platform. I led frontend development with a clean, reusable component library and optimized, responsive layouts.',
    link: 'https://dizedu.com',
    github: '',
    image: dizeduImg,
  },
  {
    id: 3,
    title: 'CMS: Dynamic Website Builder',
    badge: 'CMS • SaaS',
    type: 'Full-Stack Platform',
    role: 'CMS & Media Architecture',
    status: 'Live',
    tech: ['MongoDB', 'ImageKit', 'Dynamic Builder', 'Node.js'],
    description:
      'A CMS built from scratch on MongoDB for fully dynamic content management, with ImageKit integrated for media upload and delivery.',
    link: 'https://bo.jschamps.com',
    github: '',
    image: cmsImg,
  },
  {
    id: 4,
    title: 'Recent Affairs & AI Quiz Platform',
    badge: 'AI • RAG',
    type: 'AI Quiz Platform',
    role: 'Full-Stack & RAG',
    status: 'In Progress',
    tech: ['Auth', '3rd-Party APIs', 'RAG Pipeline', 'AI Quiz'],
    description:
      'A current affairs and AI quiz platform with user authentication, third-party API integrations, and an exploratory RAG (retrieval-augmented generation) pipeline.',
    link: 'https://recentaffairs.in',
    github: '',
    image: recentAffairsImg,
  },
  {
    id: 5,
    title: 'Full-Stack Online Bookstore',
    badge: 'E-Commerce',
    type: 'Personal Project',
    role: 'Full-Stack Developer',
    status: 'Completed',
    tech: ['React.js', 'Redux Toolkit', 'Express.js', 'MongoDB Atlas'],
    description:
      'An end-to-end e-commerce bookstore built with React, Redux Toolkit, Express.js, and MongoDB Atlas. It covers book browsing, favourites, cart management, and order tracking, plus an admin panel for inventory and order processing.',
    link: 'https://YOUR-LINK-HERE',
    github: 'https://github.com/YOUR-USERNAME/YOUR-BOOKSTORE-REPO',
    image: bookstoreImg,
  },
];

const DesktopProjectCard = ({ proj, index, totalMovers, scrollYProgress, customGaps }) => {
  const overlapGap = -40;
  const rangeStart = Math.max((index - 1) / totalMovers, 0);
  const rangeEnd = index / totalMovers;
  const nextEnd = Math.min((index + 1) / totalMovers, 1);
  const finalY = -(index * overlapGap);

  const firstOpacity = useTransform(scrollYProgress, [0, 1 / totalMovers], [1, 0.2]);
  const y = useTransform(scrollYProgress, [rangeStart, rangeEnd], [customGaps[index], finalY]);
  const lastOpacity = useTransform(scrollYProgress, [rangeStart, rangeStart + 0.08], [0.35, 1]);
  const midOpacity = useTransform(
    scrollYProgress,
    [rangeStart, rangeStart + 0.08, rangeEnd, nextEnd],
    [0.35, 1, 1, 0.2]
  );

  const cardContent = (
    <>
      <div className="card-media">
        <img src={proj.image} alt={proj.title} />
        <div className="card-media-overlay" />
        <span className="card-badge">{proj.badge}</span>
        <span className="card-index">#{String(proj.id).padStart(2, '0')}</span>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3>{proj.title}</h3>
          <span className="card-type-pill">{proj.type}</span>
        </div>

        <div className="card-tech-list">
          {proj.tech.map((item) => (
            <span key={item} className="card-tech-chip">
              {item}
            </span>
          ))}
        </div>

        <div className="card-meta-row">
          <div className="card-meta-box">
            <span className="meta-label">ROLE</span>
            <span className="meta-value">{proj.role}</span>
          </div>
          <div className="card-meta-box">
            <span className="meta-label">STATUS</span>
            <span className="meta-value">{proj.status}</span>
          </div>
        </div>

        <div className="project-links">
          {proj.github ? (
            <a
              className="btn-github"
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub
            </a>
          ) : null}
          <a
            className="btn-visit"
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaExternalLinkAlt /> Visit Live
          </a>
        </div>
      </div>
    </>
  );

  if (index === 0) {
    return (
      <Motion.div
        className="project-card fixed-card"
        style={{ opacity: firstOpacity }}
      >
        {cardContent}
      </Motion.div>
    );
  }

  return (
    <Motion.div
      className="project-card moving-card"
      style={{
        y,
        opacity: index === totalMovers ? lastOpacity : midOpacity,
        zIndex: index,
      }}
      transition={{ type: 'spring', stiffness: 50, damping: 25 }}
    >
      {cardContent}
    </Motion.div>
  );
};

const MobileProjectCard = ({ proj, index, onFocus }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 92%', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.35, 0.85, 1]);

  return (
    <Motion.article
      ref={cardRef}
      className="mobile-project-card"
      style={{
        scale,
        y,
        rotateX,
        opacity,
        transformPerspective: 1000,
      }}
      onViewportEnter={() => onFocus(index)}
      viewport={{ amount: 0.5 }}
    >
      <div className="card-media">
        <img src={proj.image} alt={proj.title} />
        <div className="card-media-overlay" />
        <span className="card-badge">{proj.badge}</span>
        <span className="card-index">#{String(proj.id).padStart(2, '0')}</span>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3>{proj.title}</h3>
          <span className="card-type-pill">{proj.type}</span>
        </div>

        <p className="mobile-card-description">{proj.description}</p>

        <div className="card-tech-list">
          {proj.tech.map((item) => (
            <span key={item} className="card-tech-chip">
              {item}
            </span>
          ))}
        </div>

        <div className="card-meta-row">
          <div className="card-meta-box">
            <span className="meta-label">ROLE</span>
            <span className="meta-value">{proj.role}</span>
          </div>
          <div className="card-meta-box">
            <span className="meta-label">STATUS</span>
            <span className="meta-value">{proj.status}</span>
          </div>
        </div>

        <div className="project-links">
          {proj.github ? (
            <a
              className="btn-github"
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub
            </a>
          ) : null}
          <a
            className="btn-visit"
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaExternalLinkAlt /> Visit Live
          </a>
        </div>
      </div>
    </Motion.article>
  );
};

const ProjectSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const containerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const updateMatch = () => setIsMobile(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const totalMovers = projects.length - 1;

  // Snap scroll to nearest integer index
  const snapToIndex = useTransform(scrollYProgress, [0, 1], [0, totalMovers]);

  useMotionValueEvent(snapToIndex, 'change', (latest) => {
    const index = Math.round(latest);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  });

  const customGaps = [0, 1000, 1100, 1300, 1500];

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <>
      <div className={`project-section ${isMobile ? 'is-mobile' : ''}`} ref={containerRef}>
      {/* Animated golden waves over black rock background */}
      <div className="project-bg-effects" aria-hidden="true">
        <div className="gold-rock-shimmer" />
        <svg
          className="gold-veins-svg"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a6d1c" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#ffe58f" stopOpacity="1" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Base subtle veins */}
          <g className="gold-vein-base">
            <path d="M-40,180 C240,260 420,90 740,220 C1020,330 1280,140 1640,250" />
            <path d="M-40,520 C280,410 520,640 860,480 C1150,350 1360,590 1640,460" />
            <path d="M120,-30 C320,220 260,490 540,700 C740,840 960,780 1180,930" />
            <path d="M1040,-30 C920,240 1140,460 980,710 C890,840 1080,890 1220,940" />
          </g>

          {/* Traveling golden light waves */}
          <g className="gold-vein-waves" filter="url(#goldGlow)">
            <path
              className="gold-wave-path wave-1"
              d="M-40,180 C240,260 420,90 740,220 C1020,330 1280,140 1640,250"
            />
            <path
              className="gold-wave-path wave-2"
              d="M-40,520 C280,410 520,640 860,480 C1150,350 1360,590 1640,460"
            />
            <path
              className="gold-wave-path wave-3"
              d="M120,-30 C320,220 260,490 540,700 C740,840 960,780 1180,930"
            />
            <path
              className="gold-wave-path wave-4"
              d="M1040,-30 C920,240 1140,460 980,710 C890,840 1080,890 1220,940"
            />
          </g>
        </svg>
      </div>

      {isMobile ? (
        <div className="mobile-projects-wrapper">
          <header className="mobile-projects-header">
            <span className="mobile-projects-eyebrow">Selected Work</span>
            <h1>Projects</h1>
            <div className="mobile-active-indicator">
              <span className="mobile-active-count">
                {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <span className="mobile-active-title">{activeProject.badge}</span>
            </div>
          </header>

          <div className="mobile-projects-list">
            {projects.map((proj, index) => (
              <MobileProjectCard
                key={proj.id}
                proj={proj}
                index={index}
                onFocus={setActiveIndex}
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* LEFT SIDE */}
          <div className="project-left">
            {projects.map((proj, index) => (
              <div key={proj.id} className={`project-details ${index === activeIndex ? 'visible' : 'hidden'}`}>
                <div className="details-top-meta">
                  <span className="details-badge">{proj.badge}</span>
                  <span className="details-status">{proj.status}</span>
                </div>
                <h2>{proj.title}</h2>
                <p>{proj.description}</p>
                <div className="details-tech-row">
                  {proj.tech.map((item) => (
                    <span key={item} className="details-tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="project-right">
            {projects.map((proj, index) => (
              <DesktopProjectCard
                key={proj.id}
                proj={proj}
                index={index}
                totalMovers={totalMovers}
                scrollYProgress={scrollYProgress}
                customGaps={customGaps}
              />
            ))}
          </div>
        </>
      )}
      </div>
      <Footer />
    </>
  );
};

export default ProjectSection;
