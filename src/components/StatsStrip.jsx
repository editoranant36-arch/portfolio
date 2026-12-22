import { motion } from 'framer-motion';
import { STATS } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';

export default function StatsStrip() {
  return (
    <section className="stats-section" aria-label="Key Highlights">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="cyber-card stat-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_EXPO }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
