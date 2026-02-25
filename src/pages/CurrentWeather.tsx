import { useState } from 'react'
import {
  MapPin,
  Thermometer,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sun,
  Cloud,
  Navigation,
  Clock,
  Calendar
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { CurrentWeatherData } from '../types/weather'
import SearchBar from '../components/SearchBar'
import type { SearchFilters, Units } from '../types/weather'

const getUnitLabel = (unit: Units) => {
  switch (unit) {
    case 'm': return { temp: '°C', speed: 'km/h', pressure: 'hPa', visibility: 'km' }
    case 's': return { temp: 'K', speed: 'm/s', pressure: 'hPa', visibility: 'km' }
    case 'f': return { temp: '°F', speed: 'mph', pressure: 'hPa', visibility: 'miles' }
  }
}

export default function CurrentWeather() {
  const [weather, setWeather] = useState<CurrentWeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [units, setUnits] = useState<Units>('m')

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true)
    setError('')
    setUnits(filters.units)
    try {
      const data = await weatherApi.getCurrent(filters.query, filters.units)
      setWeather(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  const unitLabels = getUnitLabel(units)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
          Current Weather
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Get real-time weather conditions for any location worldwide.
        </p>
      </div>

      {/* Search */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Error */}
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

      {/* Weather Display */}
      {weather && (
        <>
          {/* Location Header */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin size={32} color="white" />
                </div>
                <div>
                  <h2 style={{ fontSize: '28px', fontWeight: 700 }}>
                    {weather.location.name}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                    {weather.location.region}, {weather.location.country}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={14} />
                      Local: {weather.location.localtime}
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Navigation size={14} />
                      UTC{weather.location.utc_offset}
                    </span>
                  </div>
                </div>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                  <img
                    src={weather.current.weather_icons[0]}
                    alt={weather.current.weather_descriptions[0]}
                    style={{ width: '64px', height: '64px' }}
                  />
                </div>
                <p style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {weather.current.weather_descriptions[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Main Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {/* Temperature Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Thermometer size={20} color="var(--accent-warm)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Temperature
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {weather.current.temperature}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  {unitLabels.temp}
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Feels Like</span>
                  <span style={{ fontWeight: 500 }}>{weather.current.feelslike}{unitLabels.temp}</span>
                </div>
              </div>
            </div>

            {/* Wind Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Wind size={20} color="var(--accent-success)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Wind
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {weather.current.wind_speed}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  {unitLabels.speed}
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Direction</span>
                  <span style={{ fontWeight: 500 }}>{weather.current.wind_dir} ({weather.current.wind_degree}°)</span>
                </div>
              </div>
            </div>

            {/* Humidity & Precipitation */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Droplets size={20} color="#3b82f6" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Humidity & Precip
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {weather.current.humidity}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>%</span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Precipitation</span>
                  <span style={{ fontWeight: 500 }}>{weather.current.precip} mm</span>
                </div>
              </div>
            </div>

            {/* Pressure */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Gauge size={20} color="var(--accent-tertiary)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Pressure
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {weather.current.pressure}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  hPa
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Observation Time</span>
                  <span style={{ fontWeight: 500 }}>{weather.current.observation_time} UTC</span>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Stats */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Additional Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--glass-bg-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Eye size={24} color="var(--accent-secondary)" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Visibility</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{weather.current.visibility} {unitLabels.visibility}</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--glass-bg-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Sun size={24} color="var(--accent-warm)" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>UV Index</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{weather.current.uv_index}</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--glass-bg-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Cloud size={24} color="var(--text-secondary)" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Cloud Cover</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{weather.current.cloudcover}%</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--glass-bg-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Calendar size={24} color="var(--accent-primary)" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Weather Code</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{weather.current.weather_code}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coordinates */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Navigation size={18} color="var(--accent-primary)" />
              <h3 style={{ fontSize: '14px', fontWeight: 600 }}>Coordinates</h3>
            </div>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Latitude</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{weather.location.lat}°</p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Longitude</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{weather.location.lon}°</p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Timezone</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{weather.location.timezone_id}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
