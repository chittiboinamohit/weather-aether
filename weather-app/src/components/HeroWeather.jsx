import { motion } from 'framer-motion';
import { Droplets, Wind, Eye, Gauge, ArrowUp, ArrowDown } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';
import { iconUrl, tempDisplay, formatTime, windDirection, visibilityDisplay } from '../utils/weather';

/* ── Stat pill ─────────────────────────────────────────────── */
function StatPill({ icon: Icon, label, value, color, dark }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -2 }}
      className={`flex flex-col gap-1.5 p-4 rounded-2xl transition-all cursor-default
        ${dark ? 'bg-white/5 hover:bg-white/8 border border-white/8' : 'bg-black/4 hover:bg-black/7 border border-black/6'}`}
    >
      <div className="flex items-center gap-2">
        <div className={`w-7 h-7 rounded-xl flex items-center justify-center`}
          style={{ background: `${color}22` }}>
          <Icon size={14} style={{ color }} />
        </div>
        <span className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</span>
      </div>
      <span className={`text-lg font-semibold tracking-tight ${dark ? 'text-white' : 'text-slate-800'}`}
        style={{ fontFamily: 'var(--font-display)' }}>
        {value}
      </span>
    </motion.div>
  );
}

export default function HeroWeather() {
  const { weather, unit, darkMode, bgCondition } = useWeather();
  if (!weather) return null;

  const { main, wind, visibility, weather: cond, sys, name, timezone } = weather;
  const dark = darkMode;
  const textColor = dark ? 'text-white' : 'text-slate-800';
  const subColor = dark ? 'text-slate-400' : 'text-slate-500';

  const conditionColors = {
    sunny: '#fbbf24', rain: '#38bdf8', snow: '#e2e8f0',
    cloudy: '#94a3b8', night: '#818cf8', default: '#a78bfa',
  };
  const accentColor = conditionColors[bgCondition] || conditionColors.default;

  return (
    <motion.div
      key={name}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* Main hero card */}
      <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 mb-5
        ${dark ? 'glass border-white/8' : 'glass-light border-white/80'} border shadow-2xl`}>

        {/* Background accent glow */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)` }} />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Left: Location + temp */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-2 mb-1"
            >
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: accentColor }} />
              <span className={`text-sm font-medium ${subColor}`}>
                {name}, {sys.country}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 120 }}
              className="flex items-end gap-2"
            >
              <h1 className={`text-7xl sm:text-8xl font-bold leading-none ${textColor} count-up`}
                style={{ fontFamily: 'var(--font-display)' }}>
                {Math.round(main.temp)}°
              </h1>
              <span className={`text-3xl font-light mb-3 ${subColor}`}
                style={{ fontFamily: 'var(--font-display)' }}>
                {unit === 'metric' ? 'C' : 'F'}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
              className={`text-lg font-medium capitalize mt-1 ${textColor}`}>
              {cond[0].description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className={`flex items-center gap-4 mt-2 text-sm ${subColor}`}
            >
              <span className="flex items-center gap-1">
                <ArrowUp size={13} className="text-orange-400" />
                {tempDisplay(main.temp_max, unit)}
              </span>
              <span className="flex items-center gap-1">
                <ArrowDown size={13} className="text-cyan-400" />
                {tempDisplay(main.temp_min, unit)}
              </span>
              <span>Feels {tempDisplay(main.feels_like, unit)}</span>
            </motion.div>
          </div>

          {/* Right: icon + sun times */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{ background: accentColor }} />
              <img src={iconUrl(cond[0].icon, '4x')} alt={cond[0].description}
                className="w-32 h-32 relative drop-shadow-2xl" />
            </div>

            <div className={`flex gap-4 text-xs ${subColor}`}>
              <div className="text-center">
                <div className="text-amber-400 mb-0.5">☀️</div>
                <div>{formatTime(sys.sunrise, timezone)}</div>
              </div>
              <div className="w-px h-8 self-center" style={{ background: `${accentColor}30` }} />
              <div className="text-center">
                <div className="text-indigo-400 mb-0.5">🌙</div>
                <div>{formatTime(sys.sunset, timezone)}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        <StatPill icon={Droplets} label="Humidity" value={`${main.humidity}%`} color="#38bdf8" dark={dark} />
        <StatPill icon={Wind} label="Wind" value={`${Math.round(wind.speed)} ${unit === 'metric' ? 'm/s' : 'mph'} ${windDirection(wind.deg)}`} color="#a78bfa" dark={dark} />
        <StatPill icon={Eye} label="Visibility" value={visibilityDisplay(visibility)} color="#34d399" dark={dark} />
        <StatPill icon={Gauge} label="Pressure" value={`${main.pressure} hPa`} color="#fb923c" dark={dark} />
      </motion.div>
    </motion.div>
  );
}
