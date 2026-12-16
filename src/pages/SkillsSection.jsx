import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaDatabase,
  FaBrain,
  FaPalette,
  FaGitAlt,
  FaCode,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaDocker,
  FaServer,
  FaCloud,
} from 'react-icons/fa';
import skillsData from '../data/skills.json';
import Footer from '../components/Footer';
import '../style/skillsSection.css';

const ICON_MAP = {
  react: FaReact,
  javascript: FaJs,
  js: FaJs,
  nodejs: FaNodeJs,
  node: FaNodeJs,
  mongodb: FaDatabase,
  database: FaDatabase,
  ai: FaBrain,
  rag: FaBrain,
  design: FaPalette,
  ui: FaPalette,
  git: FaGitAlt,
  python: FaPython,
  html: FaHtml5,
  css: FaCss3Alt,
  docker: FaDocker,
  server: FaServer,
  cloud: FaCloud,
};

const getSkillIcon = (iconKey) => {
  const IconComponent = ICON_MAP[(iconKey || '').toLowerCase()] || FaCode;
  return IconComponent;
};

const SkillsSection = () => {
  const skills = Array.isArray(skillsData) ? skillsData : [];
  const totalSkills = skills.length;
  const angleStep = totalSkills > 0 ? 360 / totalSkills : 0;

  const [selectedId, setSelectedId] = useState(skills[0]?.id ?? null);
  const [hasUnfolded, setHasUnfolded] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  // Stage 1: Small center circle appears first.
  // Stage 2: Petals unfold like a folded hand fan.
  // Stage 3: Sunflower begins slow continuous rotation.
  useEffect(() => {
    const unfoldTimer = setTimeout(() => {
      setHasUnfolded(true);
    }, 380);

    const rotateDelay = 380 + Math.max(totalSkills, 1) * 90 + 620;
    const rotateTimer = setTimeout(() => {
      setIsRotating(true);
    }, rotateDelay);

    return () => {
      clearTimeout(unfoldTimer);
      clearTimeout(rotateTimer);
    };
  }, [totalSkills]);

  const selectedSkill =
    skills.find((skill) => skill.id === selectedId) || skills[0] || null;
  const SelectedIcon = selectedSkill ? getSkillIcon(selectedSkill.icon) : FaCode;

  // Adjust petal width slightly when many skills are added to keep spacing balanced
  const petalWidth = totalSkills > 9 ? 98 : totalSkills > 7 ? 110 : 122;
  const petalHeight = totalSkills > 9 ? 172 : 184;

  return (
    <>
      <section className="skills-page">
      <div className="skills-bg-glow" aria-hidden="true" />

      <header className="skills-header">
        <span className="skills-eyebrow">Interactive Skill Bloom</span>
        <h1 className="skills-title">Technical Skills</h1>
        <p className="skills-subtitle">
          Select any petal to inspect experience, highlights, and tools.
        </p>
      </header>

      <div className="sunflower-stage">
        <div
          className={`sunflower-wheel ${isRotating ? 'is-rotating' : ''}`}
          style={{
            '--petal-width': `${petalWidth}px`,
            '--petal-height': `${petalHeight}px`,
          }}
        >
          {/* Petals */}
          {skills.map((skill, index) => {
            const angle = index * angleStep;
            const isSelected = skill.id === selectedSkill?.id;
            const Icon = getSkillIcon(skill.icon);

            return (
              <Motion.div
                key={skill.id}
                className={`petal-arm ${isSelected ? 'is-selected' : ''}`}
                initial={{
                  rotate: 0,
                  scale: 0.25,
                  opacity: 0,
                }}
                animate={
                  hasUnfolded
                    ? {
                        rotate: angle,
                        scale: 1,
                        opacity: 1,
                      }
                    : {
                        rotate: 0,
                        scale: 0.25,
                        opacity: 0,
                      }
                }
                transition={{
                  duration: 0.65,
                  delay: hasUnfolded ? index * 0.09 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  className={`petal-button ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(skill.id)}
                  aria-pressed={isSelected}
                  aria-label={`Select ${skill.name} skill`}
                >
                  <span className="petal-vein" aria-hidden="true" />
                  <span
                    className="petal-content"
                    style={{ transform: `rotate(${-angle}deg)` }}
                  >
                    <span className="petal-upright">
                      <span className="petal-icon">
                        <Icon />
                      </span>
                      <span className="petal-label">{skill.name}</span>
                    </span>
                  </span>
                </button>
              </Motion.div>
            );
          })}

          {/* Small center circle that appears first */}
          <Motion.div
            className="sunflower-core"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sunflower-core-inner">
              <span className="core-counter-spin">
                <span className="core-count">{totalSkills}</span>
                <span className="core-label">Skills</span>
              </span>
            </div>
          </Motion.div>
        </div>
      </div>

      {/* Selected skill details below the sunflower */}
      <div className="skill-detail-container">
        <AnimatePresence mode="wait">
          {selectedSkill && (
            <Motion.article
              key={selectedSkill.id}
              className="skill-detail-card"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div className="skill-detail-top">
                <div className="skill-detail-identity">
                  <div className="skill-detail-icon">
                    <SelectedIcon />
                  </div>
                  <div>
                    <div className="skill-detail-badges">
                      <span className="skill-badge">{selectedSkill.category}</span>
                      {selectedSkill.experience && (
                        <span className="skill-badge subtle">
                          {selectedSkill.experience}
                        </span>
                      )}
                    </div>
                    <h2 className="skill-detail-name">{selectedSkill.name}</h2>
                    {selectedSkill.tagline && (
                      <p className="skill-detail-tagline">{selectedSkill.tagline}</p>
                    )}
                  </div>
                </div>

                {selectedSkill.level && (
                  <div className="skill-proficiency">
                    <div className="skill-proficiency-header">
                      <span>Proficiency</span>
                      <strong>{selectedSkill.level}</strong>
                    </div>
                    <div className="skill-proficiency-track">
                      <Motion.div
                        className="skill-proficiency-fill"
                        initial={{ width: 0 }}
                        animate={{ width: selectedSkill.level }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <p className="skill-detail-description">{selectedSkill.description}</p>

              {Array.isArray(selectedSkill.highlights) &&
                selectedSkill.highlights.length > 0 && (
                  <div className="skill-detail-section">
                    <h3>Key Highlights</h3>
                    <ul className="skill-highlights-list">
                      {selectedSkill.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {Array.isArray(selectedSkill.tools) &&
                selectedSkill.tools.length > 0 && (
                  <div className="skill-detail-section">
                    <h3>Tools &amp; Ecosystem</h3>
                    <div className="skill-tools-row">
                      {selectedSkill.tools.map((tool, idx) => (
                        <span key={idx} className="skill-tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </Motion.article>
          )}
        </AnimatePresence>
      </div>
      </section>
      <Footer />
    </>
  );
};

export default SkillsSection;

