import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, ShieldCheck, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './motionConstants';

const FOCUS_MODES = [
  {
    id: 'soc',
    label: 'SOC & Security',
    badge: 'DEFENSE_CORE',
    lines: [
      'focus: SOC Analyst (L1) & Endpoint Safety',
      'labs: CIA Triad • Event Viewer • USB Security',
      'status: TechPath Certification (In Progress)',
    ],
  },
  {
    id: 'genai',
    label: 'Gen AI & Agents',
    badge: 'AGENTIC_AI',
    lines: [
      'focus: LLM-Powered Tools & AI Agents',
      'stack: Python • Prompt Engineering • LLM APIs',
      'use_case: AI-Assisted Log Review & Automation',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Net',
    badge: 'INFRA_NET',
    lines: [
      'focus: TCP/IP • OpenVPN • Port Visibility',
      'devops: GitHub Actions • CI/CD • Azure',
      'status: Learning • Practicing • Building',
    ],
  },
];

export default function Hero() {
  const [activeMode, setActiveMode] = useState(FOCUS_MODES[0].id);
  const currentMode = FOCUS_MODES.find((m) => m.id === activeMode) || FOCUS_MODES[0];

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <div className="journey-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{PROFILE.journeyBadge}</span>
          </div>

          <h1 className="hero-name gradient-text">{PROFILE.name}</h1>
          <p className="hero-roles">{PROFILE.roles}</p>
          <p className="hero-headline">&ldquo;{PROFILE.headline}&rdquo;</p>
          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-cta-row">
            <a
              href={PROFILE.resumeUrl}
              download="Anant_Kumar_Resume.pdf"
              className="btn btn-primary"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a href="#projects" className="btn btn-secondary">
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <MapPin size={16} className="cyan-accent" />
              {PROFILE.location}
            </span>
            <span className="hero-meta-item">
              <ShieldCheck size={16} className="cyan-accent" />
              BCA &apos;27 &bull; TechPath Cybersecurity Trainee
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-illustration-wrap"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
        >
          <div className="hero-visual-card">
            <div className="hero-card-topbar">
              <div className="window-dots" aria-hidden="true">
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="window-dot" />
              </div>
              <span className="hero-card-badge">{currentMode.badge}</span>
            </div>

            <svg
              viewBox="0 0 360 250"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Cybersecurity shield and network illustration"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            >
              <defs>
                <linearGradient
                  id="shieldStroke"
                  x1="90"
                  y1="26"
                  x2="270"
                  y2="225"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="50%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                <linearGradient
                  id="shieldFill"
                  x1="180"
                  y1="34"
                  x2="180"
                  y2="215"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#030917" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              <circle
                cx="180"
                cy="126"
                r="104"
                stroke="#38BDF8"
                strokeOpacity="0.16"
                strokeDasharray="5 5"
              />
              <circle cx="180" cy="126" r="82" stroke="#22D3EE" strokeOpacity="0.22" />

              <path
                d="M28 76 H80 L98 94"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M332 76 H280 L262 94"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M40 176 H90 L110 156"
                stroke="#6366F1"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <path
                d="M320 176 H270 L250 156"
                stroke="#6366F1"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />

              <circle cx="28" cy="76" r="4" fill="#22D3EE" />
              <circle cx="332" cy="76" r="4" fill="#22D3EE" />
              <circle cx="40" cy="176" r="4" fill="#818CF8" />
              <circle cx="320" cy="176" r="4" fill="#818CF8" />
              <circle cx="180" cy="22" r="4.5" fill="#7DD3FC" />

              <path
                d="M180 38L250 67V123C250 169 220 206 180 220C140 206 110 169 110 123V67L180 38Z"
                fill="url(#shieldFill)"
                stroke="url(#shieldStroke)"
                strokeWidth="2.8"
              />
              <path
                d="M180 54L235 77V122C235 159 211 190 180 202C149 190 125 159 125 122V77L180 54Z"
                stroke="#7DD3FC"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />

              <rect
                x="157"
                y="116"
                width="46"
                height="35"
                rx="8"
                fill="#071329"
                stroke="#22D3EE"
                strokeWidth="2.2"
              />
              <path
                d="M166 116V105C166 97.2 172.2 91 180 91C187.8 91 194 97.2 194 105V116"
                stroke="#7DD3FC"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="180" cy="131" r="3.8" fill="#22D3EE" />
              <path d="M180 135V142" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" />
            </svg>

            <div className="hero-mode-tabs" role="tablist" aria-label="Focus areas">
              {FOCUS_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={activeMode === mode.id}
                  className={`hero-mode-btn ${activeMode === mode.id ? 'active' : ''}`}
                  onClick={() => setActiveMode(mode.id)}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="terminal-strip" aria-label="Status readout">
              {currentMode.lines.map((line) => (
                <div key={line} className="terminal-line">
                  <Terminal size={13} className="cyan-accent" style={{ flexShrink: 0 }} />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
