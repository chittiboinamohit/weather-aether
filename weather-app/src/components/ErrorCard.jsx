import { motion } from 'framer-motion';
import { AlertTriangle, MapPin, Zap, Search } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

/* ── Error card ─────────────────────────────────────────────── */
export function ErrorCard() {
  const { error, clearError, darkMode } = useWeather();
  if (!error) return null;

  const dark = darkMode;

  if (error === 'demo') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className={`rounded-3xl p-8 text-center ${dark ? 'glass border-violet-500/20' : 'glass-light border-violet-300/40'} border`}
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-500/30">
          <Zap size={24} className="text-white" />
        </div>
        <h3 className={`text-xl font-bold mb-2 ${dark ? 'text-white' : 'text-slate-800'}`}
          style={{ fontFamily: 'var(--font-display)' }}>
          API Key Required
        </h3>
        <p className={`text-sm mb-5 max-w-xs mx-auto ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          Add your OpenWeatherMap API key to <code className="bg-violet-500/20 text-violet-300 px-1 py-0.5 rounded text-xs">.env</code> to get live weather data.
        </p>
        <div className={`text-left rounded-2xl p-4 ${dark ? 'bg-white/5 border border-white/8' : 'bg-black/4 border border-black/6'} text-xs font-mono`}>
          <p className={dark ? 'text-slate-500' : 'text-slate-400'}># .env</p>
          <p className="text-cyan-400">VITE_OPENWEATHER_API_KEY=your_key_here</p>
        </div>
        <p className={`text-xs mt-3 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
          Get a free key at <span className="text-cyan-400">openweathermap.org</span>
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl p-5 flex items-start gap-4 ${dark ? 'bg-red-500/10 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}
    >
      <div className="w-9 h-9 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
        <AlertTriangle size={16} className="text-red-400" />
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${dark ? 'text-red-300' : 'text-red-700'}`}>{error}</p>
      </div>
      <button onClick={clearError} className="text-red-400 hover:text-red-300 text-xs transition-colors">
        Dismiss
      </button>
    </motion.div>
  );
}

/* ── Empty state ────────────────────────────────────────────── */
export function EmptyState() {
  const { darkMode, fetchWeather } = useWeather();
  const dark = darkMode;
  const textColor = dark ? 'text-white' : 'text-slate-800';
  const subColor = dark ? 'text-slate-400' : 'text-slate-500';

  const suggestions = ['London', 'Tokyo', 'New York', 'Sydney', 'Mumbai'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-16 px-4"
    >
      {/* Floating icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/20 flex items-center justify-center"
      >
        <Search size={36} className="text-violet-400" />
      </motion.div>

      <h2 className={`text-3xl font-bold mb-3 ${textColor}`}
        style={{ fontFamily: 'var(--font-display)' }}>
        Weather Intelligence
      </h2>
      <p className={`text-base mb-8 max-w-xs mx-auto ${subColor}`}>
        Search any city worldwide or use your current location for real-time forecasts.
      </p>

      {/* Quick search chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {suggestions.map((city, i) => (
          <motion.button
            key={city}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => fetchWeather(city)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-all
              ${dark ? 'bg-white/6 hover:bg-white/10 text-slate-300 border border-white/8' : 'bg-black/5 hover:bg-black/8 text-slate-600 border border-black/8'}`}
          >
            <MapPin size={12} className="text-violet-400" />
            {city}
          </motion.button>
        ))}
      </div>

      <p className={`text-xs ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
        Powered by OpenWeatherMap
      </p>
    </motion.div>
  );
}
