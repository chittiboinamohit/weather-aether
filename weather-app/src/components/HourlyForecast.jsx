import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { iconUrl, tempDisplay, formatTime } from '../utils/weather';

export default function HourlyForecast() {
  const { forecast, unit, darkMode, weather } = useWeather();
  if (!forecast) return null;

  const dark = darkMode;
  const textColor = dark ? 'text-white' : 'text-slate-800';
  const subColor = dark ? 'text-slate-400' : 'text-slate-500';
  const timezone = weather?.timezone || 0;

  // Next 8 hourly slots
  const hourly = forecast.list.slice(0, 8);
  const temps = hourly.map(h => h.main.temp);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const range = maxT - minT || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.6 }}
      className={`rounded-3xl overflow-hidden
        ${dark ? 'glass border-white/8' : 'glass-light border-white/80'} border shadow-xl`}
    >
      <div className={`px-6 pt-5 pb-3 border-b ${dark ? 'border-white/6' : 'border-black/6'}`}>
        <h2 className={`text-xs font-semibold uppercase tracking-widest ${subColor}`}
          style={{ fontFamily: 'var(--font-display)' }}>
          Hourly Forecast
        </h2>
      </div>

      <div className="overflow-x-auto scrollbar-none px-4 py-4">
        <div className="flex gap-3" style={{ minWidth: 'max-content' }}>
          {hourly.map((h, i) => {
            const tempHeight = ((h.main.temp - minT) / range) * 32 + 8;
            const isNow = i === 0;

            return (
              <motion.div
                key={h.dt}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.06 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className={`flex flex-col items-center gap-2 px-4 py-4 rounded-2xl min-w-[80px] transition-all cursor-default
                  ${isNow
                    ? 'bg-gradient-to-b from-violet-500/30 to-cyan-500/15 border border-violet-400/30'
                    : dark ? 'bg-white/5 hover:bg-white/8 border border-white/6' : 'bg-black/4 hover:bg-black/6 border border-black/6'
                  }`}
              >
                {/* Time */}
                <span className={`text-xs font-medium ${isNow ? 'text-violet-300' : subColor}`}>
                  {isNow ? 'Now' : formatTime(h.dt, timezone)}
                </span>

                {/* Icon */}
                <img src={iconUrl(h.weather[0].icon)} alt={h.weather[0].description}
                  className="w-10 h-10 drop-shadow" />

                {/* Temp bar indicator */}
                <div className="flex flex-col items-center gap-1">
                  <div className="w-1 rounded-full bg-white/10" style={{ height: '40px' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${tempHeight}px` }}
                      transition={{ delay: 0.7 + i * 0.06, duration: 0.7, ease: 'easeOut' }}
                      className="w-full rounded-full mt-auto"
                      style={{
                        background: 'linear-gradient(to top, #06b6d4, #8b5cf6)',
                        marginTop: `${40 - tempHeight}px`,
                      }}
                    />
                  </div>
                </div>

                {/* Temp */}
                <span className={`text-sm font-semibold ${textColor}`}
                  style={{ fontFamily: 'var(--font-display)' }}>
                  {tempDisplay(h.main.temp, unit)}
                </span>

                {/* Pop (chance of precip) */}
                {h.pop > 0 && (
                  <span className="text-xs text-cyan-400">
                    {Math.round(h.pop * 100)}%
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
