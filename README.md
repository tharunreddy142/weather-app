# WeatherStack Pro - Premium Weather Intelligence SaaS

A professional-grade weather application built with React, TypeScript, and Vite, featuring a stunning glassmorphic design. Access current weather, forecasts, historical data, marine conditions, and location lookup powered by the WeatherStack API.

## Features

### Core Weather Features
- **Current Weather** - Real-time weather conditions for any location worldwide
- **Forecast** - Up to 14-day weather forecasts with hourly breakdowns
- **Historical Weather** - Access past weather data dating back to 2008
- **Marine Weather** - Specialized ocean conditions including swell data and water temperature
- **Location Lookup** - Autocomplete search with detailed location information

### Design & UX
- **Glassmorphic Design** - Modern frosted glass aesthetic with backdrop blur effects
- **Dark Theme** - Professional dark mode optimized for extended use
- **Responsive Layout** - Fully responsive design for desktop and mobile
- **Smooth Animations** - Subtle transitions and hover effects
- **Real-time Search** - Location autocomplete with instant suggestions

### Technical Features
- **TypeScript** - Full type safety throughout the application
- **React Router** - Seamless navigation between features
- **WeatherStack API** - Reliable weather data from a trusted provider
- **Unit Conversion** - Support for Metric, Scientific, and Fahrenheit units

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd weather-saas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
weather-saas/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Layout.tsx    # Main app layout with navigation
│   │   └── SearchBar.tsx # Advanced search with filters
│   ├── pages/            # Feature pages
│   │   ├── Dashboard.tsx
│   │   ├── CurrentWeather.tsx
│   │   ├── Forecast.tsx
│   │   ├── Historical.tsx
│   │   ├── Marine.tsx
│   │   └── LocationLookup.tsx
│   ├── services/         # API services
│   │   └── weatherApi.ts # WeatherStack API integration
│   ├── types/            # TypeScript type definitions
│   │   └── weather.ts
│   ├── styles/           # Global styles
│   │   └── global.css
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## API Configuration

The application uses the WeatherStack API. The API key is already configured in the application:

```typescript
const API_KEY = 'bfe9bbd2244fbd852eb5b537dafd06ea'
```

### API Endpoints Used

- **Current Weather**: `/current` - Real-time weather data
- **Forecast**: `/forecast` - Up to 14-day forecasts
- **Historical**: `/historical` - Past weather data
- **Autocomplete**: `/autocomplete` - Location search

## Design System

### Color Palette
- **Background**: Deep navy (#0a0f1a, #111827)
- **Primary Accent**: Blue (#3b82f6)
- **Secondary Accent**: Cyan (#06b6d4)
- **Tertiary Accent**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

### Glassmorphic Effects
- Backdrop blur: 20px
- Background opacity: 65%
- Border: 1px solid rgba(148, 163, 184, 0.12)
- Border radius: 12-24px

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is built for demonstration purposes.

## Credits

- Weather data provided by [WeatherStack](https://weatherstack.com)
- Icons by [Lucide](https://lucide.dev)
- Built with [React](https://react.dev), [Vite](https://vitejs.dev), and [TypeScript](https://typescriptlang.org)
