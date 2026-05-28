import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { parseForecast, formatDay, iconUrl, tempDisplay } from '../utils/weather';

export default function ForecastSection() {
  const { forecast, unit, darkMode } = useWeather();
  if (!forecast) return null;

  const days = parseForecast(forecast);
  const dark = darkMode;
  const textColor = dark ? 'text-white' : 'text-slate-800';
  const subColor = dark ? 'text-slate-400' : 'text-slate-500';

  const allTemps = days.flatMap(d => [d.main.temp_min, d.main.temp_max]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.6 }}
      className={`rounded-3xl overflow-hidden
        ${dark ? 'glass border-white/8' : 'glass-light border-white/80'} border shadow-xl`}
    >
      {/* Header */}
      <div className={`px-6 pt-5 pb-3 border-b ${dark ? 'border-white/6' : 'border-black/6'}`}>
        <h2 className={`text-xs font-semibold uppercase tracking-widest ${subColor}`}
          style={{ fontFamily: 'var(--font-display)' }}>
          5-Day Forecast
        </h2>
      </div>

      {/* Forecast rows */}
      <div className="divide-y divide-white/5">
        {days.map((day, i) => {
          const minPct = ((day.main.temp_min - globalMin) / range) * 100;
          const maxPct = ((day.main.temp_max - globalMin) / range) * 100;

          return (
            <motion.div
              key={day.dt}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.07, duration: 0.5 }}
              whileHover={{ x: 4 }}
              className={`flex items-center gap-4 px-6 py-4 transition-all cursor-default
                ${dark ? 'hover:bg-white/4' : 'hover:bg-black/3'}`}
            >
              {/* Day */}
              <div className="w-10 shrink-0">
                <span className={`text-sm font-semibold ${textColor}`}
                  style={{ fontFamily: 'var(--font-display)' }}>
                  {i === 0 ? 'Today' : formatDay(day.dt)}
                </span>
              </div>

              {/* Icon */}
              <div className="w-10 shrink-0 flex justify-center">
                <img src={iconUrl(day.weather[0].icon)} alt={day.weather[0].description}
                  className="w-9 h-9 drop-shadow" />
              </div>

              {/* Description */}
              <div className="hidden sm:block flex-1 min-w-0">
                <span className={`text-sm capitalize truncate ${subColor}`}>
                  {day.weather[0].description}
                </span>
              </div>

              {/* Temp range bar */}
              <div className="flex-1 flex items-center gap-3">
                <span className={`text-sm font-medium w-12 text-right shrink-0 ${subColor}`}>
                  {tempDisplay(day.main.temp_min, unit)}
                </span>
                <div className="flex-1 h-1.5 rounded-full overflow-hidden"
                  style={{ background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${maxPct - minPct}%` }}
                    transition={{ delay: 0.6 + i * 0.07, duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{
                      marginLeft: `${minPct}%`,
                      background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                    }} />
                </div>
                <span className={`text-sm font-semibold w-12 shrink-0 ${textColor}`}>
                  {tempDisplay(day.main.temp_max, unit)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
