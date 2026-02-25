import { useState } from 'react'
import {
  Waves,
  MapPin,
  Thermometer,
  Wind,
  Navigation,
  Droplets,
  Eye,
  Gauge,
  Sun,
  Cloud,
  Anchor
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { MarineData } from '../types/weather'
import SearchBar from '../components/SearchBar'
import type { SearchFilters, Units } from '../types/weather'

const getUnitLabel = (unit: Units) => {
  switch (unit) {
    case 'm': return { temp: '°C', speed: 'km/h', height: 'm' }
    case 's': return { temp: 'K', speed: 'm/s', height: 'm' }
    case 'f': return { temp: '°F', speed: 'mph', height: 'ft' }
  }
}

export default function Marine() {
  const [marine, setMarine] = useState<MarineData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [units, setUnits] = useState<Units>('m')

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true)
    setError('')
    setUnits(filters.units)
    try {
      const data = await weatherApi.getMarine(filters.query, filters.units)
      setMarine(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch marine data')
    } finally {
      setLoading(false)
    }
  }

  const unitLabels = getUnitLabel(units)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Waves size={28} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>
              Marine Weather
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Get specialized marine weather data including swell conditions and water temperature.
            </p>
          </div>
        </div>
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

      {/* Marine Data Display */}
      {marine && (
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
                    background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Anchor size={32} color="white" />
                </div>
                <div>
                  <h2 style={{ fontSize: '28px', fontWeight: 700 }}>
                    {marine.location.name}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                    {marine.location.region}, {marine.location.country}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {marine.location.localtime} • UTC{marine.location.utc_offset}
                  </p>
                </div>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                  <img
                    src={marine.current.weather_icons[0]}
                    alt={marine.current.weather_descriptions[0]}
                    style={{ width: '64px', height: '64px' }}
                  />
                </div>
                <p style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {marine.current.weather_descriptions[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Marine-Specific Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {/* Water Temperature */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Droplets size={20} color="#06b6d4" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Water Temperature
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {marine.current.water_temperature}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  {unitLabels.temp}
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Air Temperature</span>
                  <span style={{ fontWeight: 500 }}>{marine.current.temperature}{unitLabels.temp}</span>
                </div>
              </div>
            </div>

            {/* Swell Height */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Waves size={20} color="#3b82f6" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Swell Height
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {marine.current.swell_height}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  {unitLabels.height}
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Swell Period</span>
                  <span style={{ fontWeight: 500 }}>{marine.current.swell_period}s</span>
                </div>
              </div>
            </div>

            {/* Swell Direction */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Navigation size={20} color="var(--accent-tertiary)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Swell Direction
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {marine.current.swell_dir}°
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Wind Direction</span>
                  <span style={{ fontWeight: 500 }}>{marine.current.wind_dir} ({marine.current.wind_degree}°)</span>
                </div>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Wind size={20} color="var(--accent-success)" />
                <h3 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Wind Speed
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 700 }}>
                  {marine.current.wind_speed}
                </span>
                <span style={{ fontSize: '24px', color: 'var(--text-secondary)' }}>
                  {unitLabels.speed}
                </span>
              </div>
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Visibility</span>
                  <span style={{ fontWeight: 500 }}>{marine.current.visibility} km</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Marine Stats */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Additional Marine Data</h3>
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
                  <Gauge size={24} color="var(--accent-tertiary)" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pressure</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{marine.current.pressure} hPa</p>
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
                  <Droplets size={24} color="#3b82f6" />
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Humidity</p>
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{marine.current.humidity}%</p>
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
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{marine.current.uv_index}</p>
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
                  <p style={{ fontSize: '20px', fontWeight: 600 }}>{marine.current.cloudcover}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coordinates */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <MapPin size={18} color="#06b6d4" />
              <h3 style={{ fontSize: '14px', fontWeight: 600 }}>Location Coordinates</h3>
            </div>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Latitude</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{marine.location.lat}°</p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Longitude</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{marine.location.lon}°</p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Timezone</span>
                <p style={{ fontSize: '16px', fontWeight: 500 }}>{marine.location.timezone_id}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
