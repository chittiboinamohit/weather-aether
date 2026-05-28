# AETHER — Weather Intelligence 🌌

Aether is a premium, state-of-the-art real-time weather forecasting application built using **React 19**, **Vite**, and **Tailwind CSS v4**. It features vibrant interactive designs, dynamic particle-simulated backgrounds, and geocoding-backed search capable of resolving the smallest villages worldwide.

---

## ✨ Features

- **🌐 Village-Level Geocoding Search**: Resolves search queries (village names, districts, postcodes, or states) to precise coordinates first, allowing highly accurate forecasts for smaller subdivisions that standard weather engines fail to find.
- **✨ Pure Particle Simulation Backgrounds**: Responsive canvas-like dynamic background animations tailored to the local weather condition (animated falling Rain, drifting Clouds, twinkling night Stars, and glowing solar Sun orbs).
- **🌗 Synchronized Dark/Light Modes**: A beautiful theme engine that dynamically adjusts styling, contrast ratios, and particle densities, synced with browser DOM classes for high readability.
- **📊 Hourly & 5-Day Forecasts**: Visualizes temperature swings via elegant gradient range bars and progress curves.
- **📱 Geolocation Detection**: Instantly fetch weather data for your local environment using the interactive navigation button.
- **🌡️ Metric/Imperial Toggles**: Switch effortlessly between Celsius/metric and Fahrenheit/imperial scales with immediate data refetching.

---

## 🚀 Tech Stack

- **Core**: React 19, Vite 8, JavaScript
- **Styling**: Tailwind CSS v4, HSL curated palettes, CSS variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API Clients**: Axios (querying OpenWeatherMap API)

---

## 🛠️ Quickstart

### Prerequisites
1. Get a free API key at [OpenWeatherMap](https://openweathermap.org/).
2. Create a `.env` file in the `weather-app` directory and add your API key:
   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

### Installation
Clone the repository, navigate to the `weather-app` folder, and install all dependencies:
```bash
# Navigate to the app directory
cd weather-app

# Install packages
npm install
```

### Development
Start the Vite hot-reloading development server locally:
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### Production Build
Compile the application into a highly optimized production bundle:
```bash
npm run build
```

### Linting
Validate the codebase against React 19 and Fast Refresh purity guidelines:
```bash
npm run lint
```

---

## 📁 Repository Structure

```
weather-app-aether/
├── README.md                # Main repository guide
└── weather-app/             # React application source code
    ├── public/              # Icons and SVGs
    ├── src/
    │   ├── components/      # UI widgets (Navbar, Background, Forecasts)
    │   ├── context/         # State management context
    │   └── utils/           # Time, wind, and data parsing utilities
    ├── index.html
    ├── package.json
    └── vite.config.js
```
