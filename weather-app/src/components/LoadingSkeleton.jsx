import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';

function SkeletonBlock({ className }) {
  return (
    <div className={`shimmer rounded-2xl ${className}`} />
  );
}

export default function LoadingSkeleton() {
  const { darkMode } = useWeather();
  const dark = darkMode;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="w-full space-y-4"
    >
      {/* Hero skeleton */}
      <div className={`rounded-3xl p-8 ${dark ? 'bg-white/4' : 'bg-black/4'}`}>
        <div className="flex justify-between items-start">
          <div className="space-y-4">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-24 w-48" />
            <SkeletonBlock className="h-5 w-36" />
            <SkeletonBlock className="h-4 w-52" />
          </div>
          <SkeletonBlock className="w-32 h-32 rounded-full" />
        </div>
      </div>

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`rounded-2xl p-4 ${dark ? 'bg-white/4' : 'bg-black/4'} space-y-3`}>
            <SkeletonBlock className="h-3 w-16" />
            <SkeletonBlock className="h-6 w-20" />
          </div>
        ))}
      </div>

      {/* Forecast skeleton */}
      <div className={`rounded-3xl overflow-hidden ${dark ? 'bg-white/4' : 'bg-black/4'}`}>
        <div className="px-6 py-4 border-b border-white/5">
          <SkeletonBlock className="h-3 w-24" />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-6 py-4">
            <SkeletonBlock className="h-4 w-10" />
            <SkeletonBlock className="h-9 w-9 rounded-full" />
            <SkeletonBlock className="h-3 flex-1 max-w-xs hidden sm:block" />
            <SkeletonBlock className="h-2 flex-1" />
          </div>
        ))}
      </div>

      {/* Centered loading text */}
      <div className="flex flex-col items-center justify-center py-4 gap-3">
        <div className="flex items-center gap-1.5">
          {[...Array(3)].map((_, i) => (
            <motion.div key={i}
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full bg-violet-400"
            />
          ))}
        </div>
        <p className={`text-xs ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
          Fetching weather data...
        </p>
      </div>
    </motion.div>
  );
}
