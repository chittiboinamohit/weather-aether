import { AnimatePresence, motion } from 'framer-motion';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import WeatherBackground from './components/WeatherBackground';
import Navbar from './components/Navbar';
import HeroWeather from './components/HeroWeather';
import ForecastSection from './components/ForecastSection';
import HourlyForecast from './components/HourlyForecast';
import LoadingSkeleton from './components/LoadingSkeleton';
import { ErrorCard, EmptyState } from './components/ErrorCard';

function AppContent() {
  const { weather, loading, error, darkMode } = useWeather();
  const hasData = !!weather;

  return (
    <div className="min-h-screen">
      <WeatherBackground />
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" exit={{ opacity: 0 }}>
              <LoadingSkeleton />
            </motion.div>
          ) : (
            <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {error && (
                <motion.div className="mb-4">
                  <ErrorCard />
                </motion.div>
              )}
              {!hasData && !error && <EmptyState />}
              {hasData && (
                <div className="space-y-4">
                  <HeroWeather />
                  <HourlyForecast />
                  <ForecastSection />
                  <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className={`text-center text-xs pb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}
                  >
                    Data from OpenWeatherMap · Updated just now
                  </motion.p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}
