import { useCallback, useEffect, useMemo, useState } from 'react';
import { FastForward, Gauge, Shield, Cpu, Zap } from 'lucide-react';
import './SpeedometerIntro.css';

const MAX_SPEED = 240;
const START_ANGLE = -125;
const END_ANGLE = 125;
const TOTAL_SWEEP = END_ANGLE - START_ANGLE; // 250 deg
const CX = 160;
const CY = 160;
const DIAL_RADIUS = 124;
const TACH_RADIUS = 142;

const STARTUP_MESSAGES = [
  'IGNITION ACTIVATED',
  'ENGINE READY',
  'SYSTEM INITIALIZING',
  'CYBERSECURITY MODULE LOADED',
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  if (endAngle <= startAngle) return '';
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

// Realistic torque/acceleration curve: smooth initial pull, strong mid-range surge, slight top-end taper
function accelerationCurve(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function SpeedometerIntro({ onReveal, onComplete }) {
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });

  const [ignitionLit, setIgnitionLit] = useState(false);
  const [indicatorsLit, setIndicatorsLit] = useState([false, false, false, false]);
  const [speed, setSpeed] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [peakReached, setPeakReached] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const finishIntro = useCallback(() => {
    onReveal?.();
    setShouldRender(false);
    onComplete?.();
  }, [onReveal, onComplete]);

  useEffect(() => {
    if (!shouldRender) {
      onReveal?.();
      onComplete?.();
      return undefined;
    }

    let rafId = 0;
    const timers = [];

    // 0.0s - 1.0s: Engine ignition & sequential dashboard indicator lights
    timers.push(window.setTimeout(() => setIgnitionLit(true), 80));
    timers.push(window.setTimeout(() => setIndicatorsLit([true, false, false, false]), 180));
    timers.push(window.setTimeout(() => setIndicatorsLit([true, true, false, false]), 340));
    timers.push(window.setTimeout(() => setIndicatorsLit([true, true, true, false]), 520));
    timers.push(window.setTimeout(() => setIndicatorsLit([true, true, true, true]), 700));
    timers.push(window.setTimeout(() => setMessageIndex(1), 850));

    // 1.0s - 4.0s: Speedometer acceleration (0 -> 240 KM/H)
    const accelStartDelay = 1000;
    const accelDuration = 3000;
    let accelStartTs = null;

    const tick = (ts) => {
      if (accelStartTs === null) accelStartTs = ts;
      const elapsed = ts - accelStartTs;
      const progress = Math.min(1, elapsed / accelDuration);
      const curved = accelerationCurve(progress);
      const currentSpeed = Math.round(curved * MAX_SPEED);
      setSpeed(currentSpeed);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setSpeed(MAX_SPEED);
        setPeakReached(true);
      }
    };

    timers.push(
      window.setTimeout(() => {
        rafId = window.requestAnimationFrame(tick);
      }, accelStartDelay)
    );

    // 4.0s - 5.0s: System initialization messages at peak 240 KM/H
    timers.push(window.setTimeout(() => setMessageIndex(2), 4000));
    timers.push(window.setTimeout(() => setMessageIndex(3), 4550));

    // 5.0s - 6.25s: Smooth cinematic portfolio launch transition
    timers.push(
      window.setTimeout(() => {
        setFlashActive(true);
        setLaunching(true);
        onReveal?.();
      }, 5000)
    );
    timers.push(window.setTimeout(() => setFadingOut(true), 5250));
    timers.push(window.setTimeout(() => finishIntro(), 6250));

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [shouldRender, finishIntro, onReveal, onComplete]);

  // Precompute dial ticks (0 to 240 every 10 KM/H, major labels every 30 KM/H)
  const ticks = useMemo(() => {
    const items = [];
    for (let v = 0; v <= MAX_SPEED; v += 10) {
      const ratio = v / MAX_SPEED;
      const angle = START_ANGLE + ratio * TOTAL_SWEEP;
      const isMajor = v % 30 === 0;
      const outer = polarToCartesian(CX, CY, DIAL_RADIUS, angle);
      const inner = polarToCartesian(CX, CY, isMajor ? DIAL_RADIUS - 14 : DIAL_RADIUS - 8, angle);
      const labelPos = polarToCartesian(CX, CY, DIAL_RADIUS - 28, angle);
      items.push({ v, angle, isMajor, outer, inner, labelPos });
    }
    return items;
  }, []);

  // Precompute subtle outer tachometer segments (24 segments)
  const tachSegments = useMemo(() => {
    const count = 24;
    const segStep = TOTAL_SWEEP / count;
    return Array.from({ length: count }, (_, idx) => {
      const sAngle = START_ANGLE + idx * segStep + 1.4;
      const eAngle = START_ANGLE + (idx + 1) * segStep - 1.4;
      return {
        idx,
        threshold: ((idx + 1) / count) * MAX_SPEED,
        path: describeArc(CX, CY, TACH_RADIUS, sAngle, eAngle),
      };
    });
  }, []);

  if (!shouldRender) return null;

  const speedRatio = speed / MAX_SPEED;
  const currentAngle = START_ANGLE + speedRatio * TOTAL_SWEEP;
  const sweepPath = describeArc(CX, CY, DIAL_RADIUS, START_ANGLE, currentAngle);
  const trailStart = Math.max(START_ANGLE, currentAngle - 28);
  const trailPath = describeArc(CX, CY, DIAL_RADIUS - 5, trailStart, currentAngle);
  const needleTip = polarToCartesian(CX, CY, DIAL_RADIUS - 18, currentAngle);
  const needleTail = polarToCartesian(CX, CY, 22, currentAngle + 180);

  return (
    <div
      className={`speedo-overlay ${fadingOut ? 'fading-out' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Cybersecurity portfolio launch intro"
    >
      <div className="speedo-cockpit-grid" aria-hidden="true" />
      <div className={`speedo-cyan-flash ${flashActive ? 'active' : ''}`} aria-hidden="true" />

      <button
        type="button"
        className="speedo-skip-btn"
        onClick={finishIntro}
        aria-label="Skip intro animation"
      >
        <span>SKIP INTRO</span>
        <FastForward size={14} />
      </button>

      <div className={`speedo-stage ${launching ? 'launching' : ''}`}>
        <div className={`speedo-engine-banner ${ignitionLit ? 'active' : ''}`}>
          ENGINE STARTING...
        </div>

        <div className="speedo-indicators" aria-hidden="true">
          <div className={`speedo-indicator ${indicatorsLit[0] ? 'lit' : ''}`}>
            <Zap size={12} />
            <span>PWR</span>
          </div>
          <div className={`speedo-indicator ${indicatorsLit[1] ? 'lit' : ''}`}>
            <Gauge size={12} />
            <span>RPM</span>
          </div>
          <div className={`speedo-indicator ${indicatorsLit[2] ? 'lit' : ''}`}>
            <Cpu size={12} />
            <span>AI</span>
          </div>
          <div className={`speedo-indicator ${indicatorsLit[3] ? 'lit' : ''}`}>
            <Shield size={12} />
            <span>SEC</span>
          </div>
        </div>

        <div className={`speedo-dial-wrap ${peakReached ? 'peak' : ''}`}>
          <div className={`speedo-light-ring ${launching ? 'active' : ''}`} aria-hidden="true" />

          <svg viewBox="0 0 320 320" className="speedo-svg" aria-hidden="true">
            <defs>
              <linearGradient id="speedoArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0362D1" />
                <stop offset="55%" stopColor="#1CBAF7" />
                <stop offset="100%" stopColor="#58CCF6" />
              </linearGradient>
              <linearGradient id="trailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1CBAF7" stopOpacity="0" />
                <stop offset="100%" stopColor="#58CCF6" stopOpacity="0.85" />
              </linearGradient>
              <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer cockpit ring */}
            <circle
              cx={CX}
              cy={CY}
              r={150}
              fill="rgba(1, 15, 37, 0.72)"
              stroke="rgba(28, 186, 247, 0.2)"
              strokeWidth="1.5"
            />

            {/* Tachometer outer segments */}
            {tachSegments.map((seg) => {
              const active = speed >= seg.threshold * 0.92 && ignitionLit;
              return (
                <path
                  key={seg.idx}
                  d={seg.path}
                  fill="none"
                  stroke={active ? (seg.idx >= 20 ? '#58CCF6' : '#1CBAF7') : 'rgba(28, 186, 247, 0.14)'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity={active ? 0.95 : 0.45}
                />
              );
            })}

            {/* Base dial arc */}
            <path
              d={describeArc(CX, CY, DIAL_RADIUS, START_ANGLE, END_ANGLE)}
              fill="none"
              stroke="rgba(88, 204, 246, 0.18)"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Active glowing speed sweep arc */}
            {sweepPath && (
              <path
                d={sweepPath}
                fill="none"
                stroke="url(#speedoArcGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
                filter="url(#cyanGlow)"
              />
            )}

            {/* Motion blur light trail behind needle */}
            {speed > 4 && trailPath && (
              <path
                d={trailPath}
                fill="none"
                stroke="url(#trailGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.5"
                filter="url(#cyanGlow)"
              />
            )}

            {/* Speed tick marks & labels */}
            {ticks.map((tick) => {
              const lit = speed >= tick.v && ignitionLit;
              return (
                <g key={tick.v}>
                  <line
                    x1={tick.outer.x}
                    y1={tick.outer.y}
                    x2={tick.inner.x}
                    y2={tick.inner.y}
                    stroke={lit ? '#58CCF6' : 'rgba(182, 203, 228, 0.35)'}
                    strokeWidth={tick.isMajor ? '2.2' : '1.2'}
                    strokeLinecap="round"
                  />
                  {tick.isMajor && (
                    <text
                      x={tick.labelPos.x}
                      y={tick.labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={lit ? '#F3F7FB' : 'rgba(182, 203, 228, 0.55)'}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {tick.v}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Speedometer needle */}
            <line
              x1={needleTail.x}
              y1={needleTail.y}
              x2={needleTip.x}
              y2={needleTip.y}
              stroke="#1CBAF7"
              strokeWidth="3.2"
              strokeLinecap="round"
              filter="url(#cyanGlow)"
            />
            <circle cx={CX} cy={CY} r="12" fill="#02183A" stroke="#58CCF6" strokeWidth="2.5" />
            <circle cx={CX} cy={CY} r="4.5" fill="#1CBAF7" />
          </svg>

          <div className="speedo-digital-readout">
            <div className="speedo-speed-value">{speed}</div>
            <div className="speedo-speed-unit">KM/H</div>
          </div>
        </div>

        <div className="speedo-status-box" aria-live="polite">
          <div key={messageIndex} className="speedo-status-msg">
            {STARTUP_MESSAGES[messageIndex]}
          </div>
          <div className="speedo-progress-track" aria-hidden="true">
            <div
              className="speedo-progress-fill"
              style={{ width: `${Math.round((speed / MAX_SPEED) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
