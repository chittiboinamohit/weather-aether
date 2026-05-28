/**
 * Format Unix timestamp to readable time
 */
export const formatTime = (unix, timezone = 0) => {
  const date = new Date((unix + timezone) * 1000);
  return date.toUTCString().slice(17, 22);
};

/**
 * Format Unix timestamp to day name
 */
export const formatDay = (unix) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[new Date(unix * 1000).getDay()];
};

/**
 * Get wind direction from degrees
 */
export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

/**
 * Get OpenWeather icon URL
 */
export const iconUrl = (code, size = '2x') =>
  `https://openweathermap.org/img/wn/${code}@${size}.png`;

/**
 * Parse 5-day forecast into daily grouped data
 */
export const parseForecast = (forecastData) => {
  if (!forecastData) return [];
  const daily = {};
  forecastData.list.forEach(item => {
    const day = new Date(item.dt * 1000).toDateString();
    if (!daily[day]) {
      daily[day] = { ...item, temps: [item.main.temp], icons: [item.weather[0].icon] };
    } else {
      daily[day].temps.push(item.main.temp);
      daily[day].icons.push(item.weather[0].icon);
    }
  });
  return Object.values(daily).slice(1, 6).map(d => ({
    ...d,
    main: {
      ...d.main,
      temp_max: Math.max(...d.temps),
      temp_min: Math.min(...d.temps),
    },
    weather: [{ ...d.weather[0], icon: d.icons[Math.floor(d.icons.length / 2)] }],
  }));
};

/**
 * Temperature display with unit
 */
export const tempDisplay = (temp, unit) =>
  `${Math.round(temp)}°${unit === 'metric' ? 'C' : 'F'}`;

/**
 * Get UV index label
 */
export const uvLabel = (uvi) => {
  if (uvi <= 2) return { label: 'Low', color: '#4ade80' };
  if (uvi <= 5) return { label: 'Moderate', color: '#fbbf24' };
  if (uvi <= 7) return { label: 'High', color: '#f97316' };
  if (uvi <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#a855f7' };
};

/**
 * Visibility in readable format
 */
export const visibilityDisplay = (m) => {
  if (m >= 1000) return `${(m / 1000).toFixed(1)} km`;
  return `${m} m`;
};
