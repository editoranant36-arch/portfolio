import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION, TRAINING } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <GraduationCap size={14} />
            Education &amp; Training
          </span>
          <h2 className="section-title gradient-text">Academic Background &amp; Certification</h2>
          <p className="section-subtitle">
            Formal computer applications education paired with specialized cybersecurity training.
          </p>
        </SectionHeaderReveal>

        <div className="edu-grid">
          <motion.div
            className="cyber-card edu-panel"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <h3 className="edu-panel-title">
              <Award size={21} className="cyan-accent" />
              Training &amp; Certification
            </h3>
            <div className="timeline">
              {TRAINING.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.1, ease: EASE_OUT_EXPO }}
                >
                  <div className="timeline-head">
                    <div className="timeline-title">{item.title}</div>
                    <span className="timeline-period">{item.status}</span>
                  </div>
                  <p className="timeline-org">{item.institution}</p>
                  <p className="timeline-desc">{item.details}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="cyber-card edu-panel"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <h3 className="edu-panel-title">
              <GraduationCap size={21} className="cyan-accent" />
              Education
            </h3>
            <div className="timeline">
              {EDUCATION.map((item, index) => (
                <motion.div
                  key={item.degree}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.1, ease: EASE_OUT_EXPO }}
                >
                  <div className="timeline-head">
                    <div className="timeline-title">{item.degree}</div>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p className="timeline-org">{item.institution}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
