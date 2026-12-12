import '../style/footer.css';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { MdEmail } from 'react-icons/md';
import { PiMapPinLineLight } from 'react-icons/pi';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });


  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Social Links */}
        <div className="footer-section left">
          <div className="icon-links">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Resume">
              <HiOutlineDocumentText />
            </a>
          </div>
          <div className="email">
            <MdEmail /> <a href="mailto:yourname@email.com">yourname@email.com</a>
          </div>
          <div className="location">
            <PiMapPinLineLight /> Remote | India
          </div>
        </div>

        {/* Center: Info */}
        <div className="footer-section center">
          <p>Built with <span className="highlight">React</span>, CSS & ❤️</p>
          <p>© 2025 DevZone. All rights reserved.</p>
        </div>

        {/* Right: Scroll to Top */}
        <div className="footer-section right">
          <button className="scroll-top-btn" onClick={scrollToTop}>
            <FaArrowUp /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
