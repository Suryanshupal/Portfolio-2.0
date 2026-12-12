import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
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

const ProjectSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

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

  return (
    <div className="project-section" ref={containerRef}>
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
        {projects.map((proj, index) => {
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
            const firstOpacity = useTransform(scrollYProgress, [0, 1 / totalMovers], [1, 0.2]);

            return (
              <motion.div
                key={proj.id}
                className="project-card fixed-card"
                style={{ opacity: firstOpacity }}
              >
                {cardContent}
              </motion.div>
            );
          }

          const overlapGap = -40;
          const rangeStart = (index - 1) / totalMovers;
          const rangeEnd = index / totalMovers;
          const nextEnd = Math.min((index + 1) / totalMovers, 1);
          const finalY = -(index * overlapGap);

          const y = useTransform(scrollYProgress, [rangeStart, rangeEnd], [customGaps[index], finalY]);
          const opacity =
            index === totalMovers
              ? useTransform(scrollYProgress, [rangeStart, rangeStart + 0.08], [0.35, 1])
              : useTransform(
                  scrollYProgress,
                  [rangeStart, rangeStart + 0.08, rangeEnd, nextEnd],
                  [0.35, 1, 1, 0.2]
                );

          return (
            <motion.div
              key={proj.id}
              className="project-card moving-card"
              style={{ y, opacity, zIndex: index }}
              transition={{ type: 'spring', stiffness: 50, damping: 25 }}
            >
              {cardContent}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectSection;
