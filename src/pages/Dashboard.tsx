import { useEffect, useState } from 'react'
import {
  Cloud,
  Sun,
  Calendar,
  History,
  Waves,
  MapPin,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Thermometer,
  Navigation
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { CurrentWeatherData } from '../types/weather'
import SearchBar from '../components/SearchBar'
import type { SearchFilters } from '../types/weather'

const quickStats = [
  { icon: Sun, label: 'Current Weather', desc: 'Real-time conditions', color: 'var(--accent-warm)', path: '/current' },
  { icon: Calendar, label: 'Forecast', desc: '14-day predictions', color: 'var(--accent-primary)', path: '/forecast' },
  { icon: History, label: 'Historical', desc: 'Past weather data', color: 'var(--accent-tertiary)', path: '/historical' },
  { icon: Waves, label: 'Marine', desc: 'Ocean conditions', color: 'var(--accent-secondary)', path: '/marine' },
]

export default function Dashboard() {
  const [weather, setWeather] = useState<CurrentWeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true)
    setError('')
    try {
      const data = await weatherApi.getCurrent(filters.query, filters.units)
      setWeather(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  // Load default location on mount
  useEffect(() => {
    handleSearch({ query: 'New York', units: 'm' })
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Welcome Section */}
      <div className="glass-card" style={{ padding: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
          Welcome to WeatherStack Pro
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
          Access comprehensive weather intelligence with current conditions, forecasts, historical data, and marine weather.
        </p>
      </div>

      {/* Search Section */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Error Message */}
      {error && (
        <div
          style={{
            padding: '16px 20px',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--accent-danger)',
          }}
        >
          {error}
        </div>
      )}

      {/* Current Weather Display */}
      {weather && (
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <MapPin size={20} color="var(--accent-primary)" />
            <h2 style={{ fontSize: '20px', fontWeight: 600 }}>
              {weather.location.name}, {weather.location.country}
            </h2>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              {weather.location.localtime}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {/* Temperature */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--accent-warm), #f97316)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Thermometer size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Temperature</p>
                <p style={{ fontSize: '28px', fontWeight: 700 }}>{weather.current.temperature}°</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Feels like {weather.current.feelslike}°
                </p>
              </div>
            </div>

            {/* Condition */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Cloud size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Condition</p>
                <p style={{ fontSize: '18px', fontWeight: 600 }}>{weather.current.weather_descriptions[0]}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Code: {weather.current.weather_code}
                </p>
              </div>
            </div>

            {/* Wind */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--accent-success), #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Wind size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Wind</p>
                <p style={{ fontSize: '28px', fontWeight: 700 }}>{weather.current.wind_speed}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {weather.current.wind_dir} ({weather.current.wind_degree}°)
                </p>
              </div>
            </div>

            {/* Humidity */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Droplets size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Humidity</p>
                <p style={{ fontSize: '28px', fontWeight: 700 }}>{weather.current.humidity}%</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Precip: {weather.current.precip}mm</p>
              </div>
            </div>

            {/* Pressure */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--accent-tertiary), #7c3aed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Gauge size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pressure</p>
                <p style={{ fontSize: '28px', fontWeight: 700 }}>{weather.current.pressure}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)'} }>hPa</p>
              </div>
            </div>

            {/* Visibility */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Eye size={28} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Visibility</p>
                <p style={{ fontSize: '28px', fontWeight: 700 }}>{weather.current.visibility}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)'} }>km</p>
              </div>
            </div>
          </div>

          {/* UV Index & Cloud Cover */}
          <div style={{ marginTop: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                flex: 1,
                minWidth: '200px',
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Sun size={20} color="var(--accent-warm)" />
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>UV Index</p>
                <p style={{ fontSize: '18px', fontWeight: 600 }}>{weather.current.uv_index}</p>
              </div>
            </div>
            <div
              style={{
                flex: 1,
                minWidth: '200px',
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Cloud size={20} color="var(--text-secondary)" />
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Cloud Cover</p>
                <p style={{ fontSize: '18px', fontWeight: 600 }}>{weather.current.cloudcover}%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Access Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        {quickStats.map((stat) => (
          <a
            key={stat.path}
            href={stat.path}
            className="glass-card"
            style={{
              padding: '24px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: `${stat.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <stat.icon size={24} color={stat.color} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {stat.label}
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{stat.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
