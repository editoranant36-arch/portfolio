import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CloudCog,
  Compass,
  Headset,
  Network,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CAREER_GOALS } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

const GOAL_ICONS = {
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Bot,
  CloudCog,
  Network,
  Headset,
  Server,
};

export default function CareerGoals() {
  return (
    <section id="goals" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <Compass size={14} />
            Career Goals
          </span>
          <h2 className="section-title gradient-text">Target Entry-Level Roles</h2>
          <p className="section-subtitle">
            Seeking entry-level opportunities and trainee roles across cybersecurity, Gen AI / agentic AI development, and cloud &amp; IT support.
          </p>
        </SectionHeaderReveal>

        <div className="goals-grid">
          {CAREER_GOALS.map((goal, index) => {
            const Icon = GOAL_ICONS[goal.icon] || ShieldCheck;
            return (
              <motion.article
                key={goal.title}
                className="cyber-card goal-card"
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: index * 0.05, ease: EASE_OUT_EXPO }}
              >
                <div className="skill-icon-box">
                  <Icon size={20} />
                </div>
                <span className="goal-track">{goal.track}</span>
                <h3 className="goal-title">{goal.title}</h3>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="goals-cta-banner"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <div>
            <h3 style={{ fontSize: '1.22rem', marginBottom: '6px' }}>
              Hiring for Internships or Trainee Roles?
            </h3>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              Ready to contribute, learn fast, and support security operations, AI tooling, or IT infrastructure.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary">
            Start a Conversation
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
