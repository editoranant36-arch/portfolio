import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Cloud, Code2, Cpu, Info, Network, Shield, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

const CATEGORY_ICONS = {
  Shield,
  Network,
  Bot,
  Cloud,
  Code2,
  Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <Cpu size={14} />
            Technical Skills
          </span>
          <h2 className="section-title gradient-text">Core Competencies &amp; Active Learning</h2>
          <p className="section-subtitle">
            Organized across cybersecurity, networking, Gen AI &amp; agentic AI, cloud/DevOps, programming, and essential tools.
          </p>
        </SectionHeaderReveal>

        <div className="filter-tabs" role="tablist" aria-label="Filter skills by domain">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`filter-tab ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon] || Shield;
            return (
              <motion.article
                key={category.id}
                className="cyber-card skill-card"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_EXPO }}
              >
                <div className="skill-card-head">
                  <div className="skill-card-title-wrap">
                    <div className="skill-icon-box">
                      <Icon size={20} />
                    </div>
                    <h3 className="skill-card-title">{category.title}</h3>
                  </div>
                  {category.courseNote && (
                    <span className="course-tag">{category.courseNote}</span>
                  )}
                </div>

                <div className="skill-chip-list">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="skill-chip">
                      <span>{skill.name}</span>
                      {skill.inProgress && (
                        <span className="in-progress-badge">In Progress</span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="skills-footnote"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <Info size={18} className="cyan-accent" style={{ flexShrink: 0 }} />
          <span>
            Security and networking topics, along with the Linux command line, are part of the TechPath Cybersecurity Certification Course (currently in progress). MySQL log filtering basics are currently being learned in class.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
