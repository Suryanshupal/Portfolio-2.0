import React from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import '../style/topSlide.css';

const listItems = [
  {
    item:'Project',
    path:'/projects'
  },
  {
    item:'Skills',
    path:'/skills'
  },
  {
    item:'About Us',
    path:'/projects'
  },
  {
    item:'Contact Us',
    path:'/projects'
  }
];

const TopSlide = ({ isVisible ,setHamClicked}) => {
  const setToFalse = ()=>{
    setHamClicked(false)
  }
  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.div
          className="overlay"
          initial={{ y: '-100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* <h1>This is the Overlay Content!</h1> */}
          <ul>
            {listItems.map((item, index) => (
              <Motion.li
                onClick={setToFalse}
                key={index}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                  delay: (listItems.length - index) * 0.2 // drops bottom-first
                }}
              >
                <Link to={item.path}>
                  <button className="glow-on-hover" type="button">{item.item}</button>                
                </Link>
              </Motion.li>
            ))}
          </ul>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default TopSlide;
