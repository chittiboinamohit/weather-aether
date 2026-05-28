import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Sun, Moon, X, Clock, Loader2 } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

export default function Navbar() {
  const { darkMode, toggleDark, toggleUnit, unit, fetchWeather, fetchByCoords,
    recentSearches } = useWeather();

  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [locating, setLocating] = useState(false);
  const inputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query.trim());
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleLocate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        fetchByCoords(coords.latitude, coords.longitude);
        setLocating(false);
      },
      () => setLocating(false)
    );
  };

  const showDropdown = focused && recentSearches.length > 0 && !query;

  const textColor = darkMode ? 'text-white' : 'text-slate-800';
  const subColor = darkMode ? 'text-slate-400' : 'text-slate-500';
  const cardBg = darkMode ? 'glass' : 'glass-light';
  const inputBg = darkMode
    ? 'bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/60'
    : 'bg-black/5 border-black/10 text-slate-800 placeholder-slate-400 focus:border-violet-400/80';

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className={`max-w-6xl mx-auto ${cardBg} rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl`}>
        {/* Logo */}
        <div className="flex items-center gap-2 mr-2 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <span className="text-white text-xs font-bold" style={{ fontFamily: 'var(--font-display)' }}>W</span>
          </div>
          <span className={`hidden sm:block font-bold text-sm tracking-tight ${textColor}`}
            style={{ fontFamily: 'var(--font-display)' }}>
            AETHER
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 relative">
          <form onSubmit={handleSearch} className="relative">
            <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subColor}`} />
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder="Search any city..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-sm outline-none transition-all duration-300 ${inputBg}`}
            />
            {query && (
              <button type="button" onClick={() => setQuery('')}
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${subColor} hover:text-white transition-colors`}>
                <X size={14} />
              </button>
            )}
          </form>

          {/* Recent searches dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className={`absolute top-full left-0 right-0 mt-2 ${cardBg} rounded-xl overflow-hidden shadow-2xl`}
              >
                <div className={`px-3 py-2 text-xs font-medium ${subColor} flex items-center gap-1.5`}>
                  <Clock size={11} /> Recent
                </div>
                {recentSearches.map((city, i) => (
                  <button key={i}
                    onClick={() => { fetchWeather(city); setFocused(false); }}
                    className={`w-full text-left px-3 py-2.5 text-sm ${textColor} transition-all
                      ${darkMode ? 'hover:bg-white/8' : 'hover:bg-black/5'}
                      flex items-center gap-2`}>
                    <MapPin size={13} className="text-violet-400 shrink-0" />
                    {city}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Locate */}
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handleLocate}
            className={`p-2 rounded-xl transition-all ${darkMode ? 'hover:bg-white/8 text-slate-300' : 'hover:bg-black/5 text-slate-600'}`}
            title="Use my location"
          >
            {locating ? <Loader2 size={16} className="animate-spin text-cyan-400" /> : <MapPin size={16} />}
          </motion.button>

          {/* Unit toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={toggleUnit}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all
              ${darkMode ? 'bg-white/8 text-slate-300 hover:bg-white/12' : 'bg-black/6 text-slate-600 hover:bg-black/10'}`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            °{unit === 'metric' ? 'C' : 'F'}
          </motion.button>

          {/* Dark mode */}
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={toggleDark}
            className={`p-2 rounded-xl transition-all ${darkMode ? 'hover:bg-white/8 text-amber-300' : 'hover:bg-black/5 text-slate-600'}`}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
