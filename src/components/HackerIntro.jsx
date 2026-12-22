import { useCallback, useEffect, useRef, useState } from 'react';
import { FastForward, ShieldCheck, Terminal } from 'lucide-react';
import './HackerIntro.css';

const SESSION_KEY = 'anant_hacker_intro_seen';

const TERMINAL_COMMANDS = [
  '> INITIALIZING SYSTEM...',
  '> ESTABLISHING SECURE CONNECTION...',
  '> SCANNING NETWORK...',
  '> VERIFYING ACCESS...',
  '> ENCRYPTION ENABLED...',
  '> ACCESS GRANTED ✓',
];

const MATRIX_CHARS =
  '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEF0123456789#$%*+';

// Total intro timeline: ~4.6s before exit transition (~0.75s) -> ~5.35s total
const PROGRESS_DURATION_MS = 4000;
const GRANTED_HOLD_MS = 650;
const EXIT_DURATION_MS = 750;

export default function HackerIntro({ onReveal }) {
  const [reducedMotion] = useState(() => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  const [shouldRender, setShouldRender] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [progress, setProgress] = useState(0);
  const [typedLines, setTypedLines] = useState(() => TERMINAL_COMMANDS.map(() => ''));
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [accessGranted, setAccessGranted] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const [exiting, setExiting] = useState(false);

  const canvasRef = useRef(null);
  const burstRef = useRef(false);
  const finishedRef = useRef(false);

  const markSessionSeen = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markSessionSeen();

    if (reducedMotion) {
      setExiting(true);
      onReveal?.();
      window.setTimeout(() => {
        setShouldRender(false);
      }, 250);
      return;
    }

    burstRef.current = true;
    setGlitchActive(true);
    setFlashActive(true);

    window.setTimeout(() => {
      setFlashActive(false);
      setExiting(true);
      onReveal?.();
    }, 180);

    window.setTimeout(() => {
      setShouldRender(false);
    }, EXIT_DURATION_MS);
  }, [markSessionSeen, onReveal, reducedMotion]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markSessionSeen();
    setExiting(true);
    onReveal?.();
    window.setTimeout(() => {
      setShouldRender(false);
    }, 350);
  }, [markSessionSeen, onReveal]);

  // If skipped on initial mount (reduced motion or already seen in session), reveal immediately
  useEffect(() => {
    if (!shouldRender) {
      onReveal?.();
    }
  }, [shouldRender, onReveal]);

  // Matrix digital rain + particle dispersion canvas
  useEffect(() => {
    if (!shouldRender || reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const fontSize = width < 640 ? 13 : 15;
    let columns = Math.floor(width / fontSize);
    let drops = Array.from({ length: columns }, () => Math.random() * -40);
    let particles = [];
    let particlesSpawned = false;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -30);
    };

    window.addEventListener('resize', handleResize);

    const spawnParticles = () => {
      const count = width < 640 ? 55 : 95;
      const cx = width / 2;
      const cy = height / 2;
      particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 11;
        return {
          x: cx + (Math.random() - 0.5) * 140,
          y: cy + (Math.random() - 0.5) * 80,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 2.5,
          alpha: 1,
        };
      });
    };

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Bright head character + neon green trail
        ctx.fillStyle = Math.random() > 0.92 ? '#d1fae5' : '#00ff88';
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.72;
      }

      if (burstRef.current) {
        if (!particlesSpawned) {
          particlesSpawned = true;
          spawnParticles();
        }
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha *= 0.94;
          if (p.alpha > 0.02) {
            ctx.fillStyle = `rgba(0, 255, 136, ${p.alpha})`;
            ctx.fillRect(p.x, p.y, p.size, p.size);
          }
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldRender, reducedMotion]);

  // Progress counter (0% -> 100%) + synchronized terminal typing
  useEffect(() => {
    if (!shouldRender) return undefined;

    const start = performance.now();
    let rafId;
    let holdTimer;

    const totalChars = TERMINAL_COMMANDS.reduce((sum, cmd) => sum + cmd.length, 0);

    const tick = (now) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / PROGRESS_DURATION_MS);
      const pct = Math.floor(ratio * 100);
      setProgress(pct);

      // Reveal characters proportionally across the 6 terminal commands
      let remaining = Math.floor(ratio * totalChars);
      let currentLine = TERMINAL_COMMANDS.length - 1;
      const nextLines = TERMINAL_COMMANDS.map((cmd, idx) => {
        if (remaining <= 0) {
          if (currentLine === TERMINAL_COMMANDS.length - 1 && idx > 0) {
            currentLine = Math.min(currentLine, idx - 1);
          }
          return '';
        }
        if (remaining >= cmd.length) {
          remaining -= cmd.length;
          return cmd;
        }
        currentLine = idx;
        const slice = cmd.slice(0, remaining);
        remaining = 0;
        return slice;
      });

      setTypedLines(nextLines);
      setActiveLineIndex(currentLine);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setTypedLines(TERMINAL_COMMANDS);
        setActiveLineIndex(TERMINAL_COMMANDS.length - 1);
        setAccessGranted(true);
        holdTimer = window.setTimeout(() => {
          triggerExit();
        }, GRANTED_HOLD_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
    };
  }, [shouldRender, triggerExit]);

  if (!shouldRender) return null;

  return (
    <div
      className={`hacker-intro-overlay ${glitchActive ? 'glitching' : ''} ${
        exiting ? 'exiting' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="System access intro sequence"
    >
      <canvas ref={canvasRef} className="hacker-matrix-canvas" aria-hidden="true" />
      <div className="hacker-scanlines" aria-hidden="true" />
      <div className="hacker-vignette" aria-hidden="true" />
      <div className={`hacker-flash ${flashActive ? 'active' : ''}`} aria-hidden="true" />

      <button
        type="button"
        className="hacker-skip-btn"
        onClick={handleSkip}
        aria-label="Skip intro sequence"
      >
        <FastForward size={14} />
        <span>SKIP INTRO</span>
      </button>

      <div className="hacker-stage">
        <div className="hacker-sys-tag">
          <ShieldCheck size={14} />
          <span>SECURE_KERNEL // v4.2</span>
        </div>

        <h1 className="hacker-hero-title" data-text="WELCOME TO THE SYSTEM">
          WELCOME TO THE SYSTEM
        </h1>

        <div className="hacker-terminal" aria-live="polite">
          <div className="hacker-terminal-bar">
            <span className="hacker-terminal-title">
              <Terminal size={13} />
              <span>root@anant-sec:~#</span>
            </span>
            <span className="hacker-terminal-status">
              {accessGranted ? 'UNLOCKED' : 'AUTHENTICATING'}
            </span>
          </div>

          <div className="hacker-terminal-body">
            {TERMINAL_COMMANDS.map((cmd, idx) => {
              const text = typedLines[idx];
              if (!text && idx > activeLineIndex) return null;
              const isFinalLine = idx === TERMINAL_COMMANDS.length - 1;
              const showCursor = idx === activeLineIndex && !accessGranted;

              return (
                <div
                  key={cmd}
                  className={`hacker-cmd-line ${isFinalLine && text ? 'granted-line' : ''}`}
                >
                  <span>{text}</span>
                  {showCursor && <span className="hacker-cursor" aria-hidden="true" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="hacker-progress-wrap">
          <div className="hacker-progress-meta">
            <span>DECRYPTING INTERFACE</span>
            <span className="hacker-progress-pct">{progress}%</span>
          </div>
          <div
            className="hacker-progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="hacker-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={`hacker-granted-banner ${accessGranted ? 'visible' : ''}`}>
          <div className="hacker-granted-title">ACCESS GRANTED</div>
          <div className="hacker-granted-sub">WELCOME, USER.</div>
        </div>
      </div>
    </div>
  );
}
