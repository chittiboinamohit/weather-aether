/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const WeatherContext = createContext();

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'
  const [darkMode, setDarkMode] = useState(true);
  const [recentSearches, setRecentSearches] = useState(() => {
    try { return JSON.parse(localStorage.getItem('recentSearches')) || []; }
    catch { return []; }
  });
  const [bgCondition, setBgCondition] = useState('default');

  // Derive background condition from weather data
  const deriveBg = (data) => {
    if (!data) return 'default';
    const code = data.weather[0].id;
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour >= 20;
    if (isNight) return 'night';
    if (code >= 200 && code < 600) return 'rain';
    if (code >= 600 && code < 700) return 'snow';
    if (code >= 801) return 'cloudy';
    if (code === 800) return 'sunny';
    return 'default';
  };

  const fetchWeather = useCallback(async (city, activeUnit = unit) => {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      setError('demo');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let lat = null;
      let lon = null;

      try {
        const geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`);
        if (geoRes.data && geoRes.data.length > 0) {
          lat = geoRes.data[0].lat;
          lon = geoRes.data[0].lon;
        }
      } catch {
        // Fallback to standard search if geocoding fails
      }

      let w, f;
      if (lat !== null && lon !== null) {
        [w, f] = await Promise.all([
          axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${activeUnit}`),
          axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${activeUnit}`),
        ]);
      } else {
        [w, f] = await Promise.all([
          axios.get(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${activeUnit}`),
          axios.get(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${activeUnit}`),
        ]);
      }

      setWeather(w.data);
      setForecast(f.data);
      setBgCondition(deriveBg(w.data));
      // Save to recent searches
      setRecentSearches(prev => {
        const updated = [city, ...prev.filter(s => s.toLowerCase() !== city.toLowerCase())].slice(0, 6);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      if (err.response?.status === 404) setError('Location not found. Please check the name or try adding a state/country name.');
      else setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [unit]);

  const fetchByCoords = useCallback(async (lat, lon) => {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      setError('demo');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [w, f] = await Promise.all([
        axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`),
        axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`),
      ]);
      setWeather(w.data);
      setForecast(f.data);
      setBgCondition(deriveBg(w.data));
    } catch {
      setError('Failed to fetch weather for your location.');
    } finally {
      setLoading(false);
    }
  }, [unit]);

  const toggleUnit = () => {
    const nextUnit = unit === 'metric' ? 'imperial' : 'metric';
    setUnit(nextUnit);
    if (weather?.name) {
      fetchWeather(weather.name, nextUnit);
    }
  };

  const toggleDark = () => setDarkMode(d => !d);
  const clearError = () => setError(null);

  // Sync dark mode class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // On mount, load the last search or London default
  useEffect(() => {
    const defaultCity = recentSearches[0] || 'London';
    const timer = setTimeout(() => {
      fetchWeather(defaultCity);
    }, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <WeatherContext.Provider value={{
      weather, forecast, loading, error,
      unit, darkMode, recentSearches, bgCondition,
      fetchWeather, fetchByCoords,
      toggleUnit, toggleDark, clearError
    }}>
      {children}
    </WeatherContext.Provider>
  );
}

export const useWeather = () => useContext(WeatherContext);
