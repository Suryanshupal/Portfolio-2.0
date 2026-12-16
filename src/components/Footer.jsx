import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import '../style/footer.css';
import { FaGithub, FaLinkedin, FaArrowUp, FaCode } from 'react-icons/fa';
import { HiOutlineDocumentDownload } from 'react-icons/hi';
import { MdEmail, MdPhone } from 'react-icons/md';
import { PiMapPinLineLight } from 'react-icons/pi';

const Footer = forwardRef((props, ref) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Left Brand Column */}
          <div className="footer-brand">
            <div className="brand-lockup">
              <div className="brand-badge" aria-hidden="true">
                <FaCode />
              </div>
              <div className="brand-titles">
                <h3 className="brand-name">SURYANSHU PAL</h3>
                <p className="brand-subtitle">Full-Stack &amp; Agentic AI Engineer</p>
              </div>
            </div>

            <p className="brand-description">
              Full-Stack Developer with 2+ years of experience building scalable web
              applications, multi-tenant SaaS platforms, RESTful APIs, and AI-driven
              products with React.js, Next.js, Node.js, and TypeScript.
            </p>

            <div className="brand-contact">
              <div className="contact-item">
                <PiMapPinLineLight />
                <span>Meerut, Uttar Pradesh · Remote, India</span>
              </div>
              <div className="contact-item">
                <MdEmail />
                <a href="mailto:suryanshupal7@gmail.com">suryanshupal7@gmail.com</a>
              </div>
              <div className="contact-item">
                <MdPhone />
                <a href="tel:+918178851660">+91 8178851660</a>
              </div>
            </div>

            <div className="footer-actions">
              <a
                className="resume-btn"
                href="/resume/Suryanshu-pal.pdf"
                download="Suryanshu-pal.pdf"
              >
                <HiOutlineDocumentDownload /> Download Resume
              </a>
              <button
                type="button"
                className="scroll-top-btn"
                onClick={scrollToTop}
              >
                <FaArrowUp /> Back to Top
              </button>
            </div>

            <p className="footer-copyright">
              © 2026 Suryanshu Pal. All rights reserved.
            </p>
          </div>

          {/* Right Links Grid (3 columns) */}
          <div className="footer-links-grid">
            <div className="footer-link-group">
              <h4>Navigation</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/skills">Skills</Link></li>
                <li>
                  <a href="/resume/Suryanshu-pal.pdf" target="_blank" rel="noopener noreferrer">
                    View Resume
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-link-group">
              <h4>Featured Work</h4>
              <ul>
                <li><Link to="/projects">Institute AI</Link></li>
                <li>
                  <a href="https://dizedu.com" target="_blank" rel="noopener noreferrer">
                    Dizedu
                  </a>
                </li>
                <li>
                  <a href="https://bo.jschamps.com" target="_blank" rel="noopener noreferrer">
                    CMS Builder
                  </a>
                </li>
                <li>
                  <a href="https://recentaffairs.in" target="_blank" rel="noopener noreferrer">
                    Recent Affairs
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-link-group">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href="https://github.com/suryanshuPal" target="_blank" rel="noopener noreferrer">
                    <FaGithub /> GitHub
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/suryanshu-pal" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:suryanshupal7@gmail.com">
                    Email Me
                  </a>
                </li>
                <li>
                  <a href="tel:+918178851660">
                    Call Me
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Half-Cutout Bottom Wordmark */}
      <div className="footer-wordmark" aria-hidden="true">
        SURYANSHU PAL
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
