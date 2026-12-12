import React, { useEffect, useState } from 'react';
import '../style/ScrollEffectHeading.css';

const PortfolioHeading = ({ text = "DevZone", scrollPercent = 0 ,colorChanged}) => {
  const splitIndex = Math.floor(text.length / 2);
  const staticText = text.slice(0, splitIndex);
  const animatedText = text.slice(splitIndex);

  // Calculate visible characters
  const visibleLength = staticText.length + (1 - scrollPercent) * animatedText.length;
  const totalLength = text.length;
  const widthPercent = (visibleLength / totalLength) * 100;

  return (
    <>
    <h2 className="train-heading" style={{ width: `${widthPercent}%`, color:colorChanged?'white':'black' }}>
      <span className="train-heading-inner">
        <span className="static-text">
          {staticText.split('').map((char, idx) => (
            <span
              key={`s-${idx}`}
              className="gold-wave-letter"
              style={{ animationDelay: `${idx * 0.18}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
        <span
          className="moving-text"
          style={{
            transform: `translateX(-${scrollPercent * 100}%)`,
            opacity: `${1 - scrollPercent}`,
          }}
        >
          {animatedText.split('').map((char, idx) => (
            <span
              key={`a-${idx}`}
              className="gold-wave-letter"
              style={{ animationDelay: `${(splitIndex + idx) * 0.18}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      </span>
    </h2>
    </>
  );
};

export default PortfolioHeading;
