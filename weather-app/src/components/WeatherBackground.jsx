import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';

// A simple pure seed-based pseudo-random generator to satisfy React purity guidelines
const pseudoRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

/* ─── Rain ─────────────────────────────────────────────────── */
function RainLayer() {
  const drops = useMemo(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: `${pseudoRandom(i * 12.34) * 100}%`,
      height: `${60 + pseudoRandom(i * 56.78) * 80}px`,
      delay: `${pseudoRandom(i * 90.12) * 3}s`,
      duration: `${0.5 + pseudoRandom(i * 34.56) * 0.7}s`,
      opacity: 0.2 + pseudoRandom(i * 78.90) * 0.5,
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {drops.map(d => (
        <div key={d.id} className="rain-drop absolute top-0"
          style={{
            left: d.left, height: d.height,
            animationDelay: d.delay, animationDuration: d.duration,
            opacity: d.opacity,
          }} />
      ))}
    </div>
  );
}

/* ─── Stars ─────────────────────────────────────────────────── */
function StarField() {
  const stars = useMemo(() =>
    Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: `${pseudoRandom(i * 15.67) * 100}%`,
      y: `${pseudoRandom(i * 48.91) * 100}%`,
      size: pseudoRandom(i * 73.12) * 2 + 1,
      delay: `${pseudoRandom(i * 29.45) * 5}s`,
      dur: `${2 + pseudoRandom(i * 84.56) * 4}s`,
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(s => (
        <div key={s.id} className="star"
          style={{
            left: s.x, top: s.y,
            width: s.size, height: s.size,
            background: 'white',
            animationDelay: s.delay,
            animationDuration: s.dur,
          }} />
      ))}
      {/* Moon glow */}
      <div className="absolute top-16 right-24 w-28 h-28 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(226,232,240,0.25) 0%, transparent 70%)',
          boxShadow: '0 0 80px 20px rgba(226,232,240,0.12)',
        }} />
    </div>
  );
}

/* ─── Clouds ─────────────────────────────────────────────────── */
function CloudLayer() {
  const clouds = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${5 + i * 12}%`,
      width: `${200 + pseudoRandom(i * 38.29) * 300}px`,
      height: `${80 + pseudoRandom(i * 61.73) * 120}px`,
      delay: `${i * 8}s`,
      duration: `${30 + i * 10}s`,
      color: i % 2 === 0 ? 'rgba(148,163,184,0.18)' : 'rgba(100,116,139,0.15)',
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {clouds.map(c => (
        <div key={c.id} className="cloud-layer"
          style={{
            top: c.top, width: c.width, height: c.height,
            background: c.color,
            animationDelay: c.delay,
            animationDuration: c.duration,
          }} />
      ))}
    </div>
  );
}

/* ─── Sun Orbs ─────────────────────────────────────────────── */
function SunLayer() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="sun-glow absolute -top-20 -right-20 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.25) 0%, rgba(245,101,0,0.08) 50%, transparent 70%)',
        }} />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(253,230,138,0.1) 0%, transparent 60%)',
          animation: 'sun-pulse 6s ease-in-out infinite 2s',
        }} />
    </div>
  );
}

/* ─── Gradient configs ──────────────────────────────────────── */
const BG_CONFIGS = {
  night: {
    gradient: 'linear-gradient(135deg, #020617 0%, #0f172a 40%, #1e1b4b 100%)',
    overlay: 'rgba(2,6,23,0.4)',
  },
  rain: {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0c4a6e 100%)',
    overlay: 'rgba(15,23,42,0.5)',
  },
  snow: {
    gradient: 'linear-gradient(135deg, #1e293b 0%, #334155 40%, #e2e8f0 100%)',
    overlay: 'rgba(30,41,59,0.4)',
  },
  cloudy: {
    gradient: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
    overlay: 'rgba(30,41,59,0.35)',
  },
  sunny: {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 30%, #312e81 70%, #4c1d95 100%)',
    overlay: 'rgba(15,23,42,0.2)',
  },
  default: {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #2e1065 100%)',
    overlay: 'rgba(15,23,42,0.3)',
  },
};

const LIGHT_BG = {
  night: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 40%, #c7d2fe 100%)',
  rain: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #93c5fd 100%)',
  snow: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #dbeafe 100%)',
  cloudy: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 50%, #cbd5e1 100%)',
  sunny: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 40%, #fbbf24 100%)',
  default: 'linear-gradient(135deg, #f0f4ff 0%, #e8eeff 50%, #ede9fe 100%)',
};

export default function WeatherBackground() {
  const { bgCondition, darkMode } = useWeather();
  const cfg = BG_CONFIGS[bgCondition] || BG_CONFIGS.default;

  return (
    <motion.div
      className="fixed inset-0 -z-10"
      animate={{ background: darkMode ? cfg.gradient : LIGHT_BG[bgCondition] }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      {/* Noise grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }} />

      {/* Condition-specific layers */}
      {darkMode && bgCondition === 'night' && <StarField />}
      {bgCondition === 'rain' && <RainLayer />}
      {bgCondition === 'cloudy' && <CloudLayer />}
      {bgCondition === 'sunny' && <SunLayer />}

      {/* Ambient glow blobs */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: darkMode
            ? 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 60%)'
            : 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 60%)',
          transform: 'translate(-30%, 30%)',
        }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: darkMode
            ? 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 60%)'
            : 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 60%)',
          transform: 'translate(20%, -20%)',
        }} />
    </motion.div>
  );
}
