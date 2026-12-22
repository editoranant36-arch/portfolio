import { motion } from 'framer-motion';
import { BookOpen, Cpu, Terminal, TrendingUp, UserCheck } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

const PILLAR_ICONS = {
  BookOpen,
  Terminal,
  Cpu,
  TrendingUp,
};

const HIGHLIGHTS = [
  'BCA Candidate (2027)',
  'TechPath Cyber Trainee',
  'SOC Operations Focus',
  'Gen AI & Cloud Explorer',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <UserCheck size={14} />
            About Me
          </span>
          <h2 className="section-title gradient-text">
            Building Practical Foundations in Security &amp; Intelligent Systems
          </h2>
          <p className="section-subtitle">
            Combining academic computer applications with hands-on cybersecurity training, Gen AI tooling, and cloud workflows.
          </p>
        </SectionHeaderReveal>

        <div className="about-grid">
          <motion.div
            className="cyber-card about-copy"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <div className="about-copy-text">
              {ABOUT_DATA.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="about-highlights">
              {HIGHLIGHTS.map((item) => (
                <span key={item} className="about-highlight-pill">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="pillars-grid">
            {ABOUT_DATA.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Terminal;
              return (
                <motion.article
                  key={pillar.title}
                  className="cyber-card pillar-card"
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: index * 0.07, ease: EASE_OUT_EXPO }}
                >
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
