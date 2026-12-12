import React from 'react';
import '../style/projectCard.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({
  id = 1,
  image,
  title,
  badge,
  type,
  role,
  status,
  tech = [],
  description,
  liveLink,
  githubLink,
}) => {
  return (
    <div className="projectcard">
      <div className="sun-card-media">
        {image ? <img src={image} alt={title} /> : null}
        <div className="sun-media-overlay" />
        {badge ? <span className="sun-badge">{badge}</span> : null}
        <span className="sun-index">#{String(id).padStart(2, '0')}</span>
      </div>

      <div className="project-content">
        <div className="sun-title-row">
          <h2>{title}</h2>
          {type ? <span className="sun-type-pill">{type}</span> : null}
        </div>

        <p>{description}</p>

        {tech.length > 0 ? (
          <div className="sun-tech-list">
            {tech.map((item) => (
              <span key={item} className="sun-tech-chip">
                {item}
              </span>
            ))}
          </div>
        ) : null}

        <div className="sun-meta-row">
          <div className="sun-meta-box">
            <span className="sun-meta-label">ROLE</span>
            <span className="sun-meta-value">{role}</span>
          </div>
          <div className="sun-meta-box">
            <span className="sun-meta-label">STATUS</span>
            <span className="sun-meta-value">{status}</span>
          </div>
        </div>

        <div className="project-buttons">
          {githubLink ? (
            <a
              className="github-btn"
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub
            </a>
          ) : null}
          <a
            className="visit-btn"
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaExternalLinkAlt /> Visit Live
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;



