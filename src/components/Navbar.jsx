import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PortfolioHeading from './PortfolioHeading';
import '../style/navbar.css';
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { FiSun, FiMoon } from "react-icons/fi";
import TopSlide from './TopSlider';

const Navbar = ({ hamBurgerClicked, hamClicked, setHamClicked, theme = 'night', toggleTheme }) => {
  const [scrollPercent, setScrollPercent] = useState(0);


  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = 100;
      const currentScroll = window.scrollY;
      const percent = Math.min(currentScroll / maxScroll, 1);
      setScrollPercent(percent);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (hamClicked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [hamClicked])

  // Hide menu items when more than half scrolled (scrollPercent >= 0.5)
  const hideMenuItems = scrollPercent >= 0.5;

  const onChange = (value) => {
    hamBurgerClicked(value)
  }
  const setToFalse = ()=>{
    setHamClicked(false)
  }

  const renderWaveText = (label, offset = 0) =>
    label.split('').map((char, idx) => (
      <span
        key={`${label}-${idx}`}
        className="gold-wave-letter"
        style={{ animationDelay: `${(offset + idx) * 0.18}s` }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <div className='nav'>
      <TopSlide isVisible={hamClicked} setHamClicked={setHamClicked}/>        
      <div className='nav-text'>
        <Link to='/' onClick={setToFalse}>
          <PortfolioHeading
            text="DevZone"
            scrollPercent={scrollPercent}
            colorChanged={hamClicked || theme === 'night'}
          />
          {/* <span>.</span> */}
        </Link>

      </div>
      <div className='nav-body'>
        <div className='list'>
          <ul className={hideMenuItems ? 'fade-out' : 'fade-in'}>
            <Link to='/projects'>
              <li
                onClick={setToFalse}
                style={{
                  color: hamClicked || theme === 'night' ? '#fff6dc' : '#163024',
                  textDecoration: 'none',
                }}
              >
                {renderWaveText('Projects', 0)}
              </li>
            </Link>
            <Link to='/skills'>
              <li
                onClick={setToFalse}
                style={{
                  color: hamClicked || theme === 'night' ? '#fff6dc' : '#163024',
                  textDecoration: 'none',
                }}
              >
                {renderWaveText('Skills', 8)}
              </li>
            </Link>
          </ul>
        </div>
        {toggleTheme && (
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'night' ? 'Switch to Day theme' : 'Switch to Night theme'}
            title={theme === 'night' ? 'Switch to Day theme' : 'Switch to Night theme'}
          >
            {theme === 'night' ? <FiSun /> : <FiMoon />}
          </button>
        )}
        <div
          onClick={onChange}
          className='ham'
          style={{ color: hamClicked || theme === 'night' ? '#f5d061' : '#163024' }}
        >
          {hamClicked ? <ImCross style={{ color: 'white' }} /> : <GiHamburgerMenu />}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
