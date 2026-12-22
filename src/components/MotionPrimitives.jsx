import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';

export function SectionDivider() {
  return (
    <motion.div
      className="section-divider"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      aria-hidden="true"
    />
  );
}

export function SectionHeaderReveal({ children }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className = '', delay = 0 }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
      gx: x * 100,
      gy: y * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <motion.article
      ref={cardRef}
      className={`cyber-card tilt-card ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.hovered
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-5px) scale(1.015)`
          : undefined,
        '--glow-x': `${tilt.gx}%`,
        '--glow-y': `${tilt.gy}%`,
      }}
    >
      <div className="card-cursor-glow" aria-hidden="true" />
      {children}
    </motion.article>
  );
}
