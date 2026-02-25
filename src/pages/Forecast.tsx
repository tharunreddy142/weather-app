import { useState } from 'react'
import {
  Calendar,
  Thermometer,
  Wind,
  Droplets,
  Sun,
  Cloud,
  ChevronDown,
  ChevronUp,
  Clock
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { ForecastData, ForecastDay } from '../types/weather'
import SearchBar from '../components/SearchBar'
import type { SearchFilters, Units } from '../types/weather'
import { format } from 'date-fns'

const getUnitLabel = (unit: Units) => {
  switch (unit) {
    case 'm': return { temp: '°C', speed: 'km/h' }
    case 's': return { temp: 'K', speed: 'm/s' }
    case 'f': return { temp: '°F', speed: 'mph' }
  }
}

const getWeatherIcon = (code: number) => {
  if (code <= 113) return <Sun size={24} color="var(--accent-warm)" />
  if (code <= 143) return <Cloud size={24} color="var(--text-secondary)" />
  return <Cloud size={24} color="var(--accent-primary)" />
}

export default function Forecast() {
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [units, setUnits] = useState<Units>('m')
  const [expandedDay, setExpandedDay] = useState<string | null>(null)

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true)
    setError('')
    setUnits(filters.units)
    try {
      const days = filters.forecastDays || 7
      const data = await weatherApi.getForecast(filters.query, days, filters.units)
      setForecast(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch forecast data')
    } finally {
      setLoading(false)
    }
  }

  const unitLabels = getUnitLabel(units)

  const toggleDay = (date: string) => {
    setExpandedDay(expandedDay === date ? null : date)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
          Weather Forecast
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Get detailed weather forecasts up to 14 days ahead with hourly breakdowns.
        </p>
      </div>

      {/* Search */}
      <SearchBar
        onSearch={handleSearch}
        loading={loading}
        filterOptions={{ showForecastDays: true }}
      />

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

      {/* Forecast Display */}
      {forecast && (
        <>
          {/* Location Info */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h2 style={{ fontSize: '22px', fontWeight: 700 }}>
                  {forecast.location.name}, {forecast.location.country}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                  {forecast.location.localtime} • UTC{forecast.location.utc_offset}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={forecast.current.weather_icons[0]}
                  alt={forecast.current.weather_descriptions[0]}
                  style={{ width: '48px', height: '48px' }}
                />
                <div>
                  <p style={{ fontSize: '24px', fontWeight: 700 }}>{forecast.current.temperature}{unitLabels.temp}</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {forecast.current.weather_descriptions[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Forecast Days */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(forecast.forecast).map(([date, day]: [string, ForecastDay]) => (
              <div key={date} className="glass-card" style={{ overflow: 'hidden' }}>
                {/* Day Header */}
                <button
                  onClick={() => toggleDay(date)}
                  style={{
                    width: '100%',
                    padding: '20px',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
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
                      {getWeatherIcon(day.hourly[0]?.weather_code || 113)}
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <p style={{ fontSize: '16px', fontWeight: 600 }}>
                        {format(new Date(day.date), 'EEEE, MMM d')}
                      </p>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        {day.hourly[0]?.weather_descriptions[0] || 'Clear'}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>High</p>
                        <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--accent-warm)' }}>
                          {day.maxtemp}{unitLabels.temp}
                        </p>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Low</p>
                        <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--accent-secondary)' }}>
                          {day.mintemp}{unitLabels.temp}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Droplets size={16} color="var(--accent-primary)" />
                      <span style={{ fontSize: '14px' }}>{day.hourly[0]?.precip || 0}mm</span>
                    </div>
                    {expandedDay === date ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {/* Expanded Hourly Data */}
                {expandedDay === date && (
                  <div style={{ padding: '0 20px 20px' }}>
                    <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Clock size={16} />
                        Hourly Forecast
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
                        {day.hourly.slice(0, 8).map((hour, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: 'var(--glass-bg-light)',
                              borderRadius: 'var(--radius-md)',
                              padding: '12px',
                              textAlign: 'center',
                            }}
                          >
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                              {hour.time}
                            </p>
                            <img
                              src={hour.weather_icons[0]}
                              alt={hour.weather_descriptions[0]}
                              style={{ width: '32px', height: '32px', margin: '0 auto 8px' }}
                            />
                            <p style={{ fontSize: '16px', fontWeight: 600 }}>{hour.temperature}°</p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                <Droplets size={10} />
                                {hour.precip}mm
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                <Wind size={10} />
                                {hour.wind_speed}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Astro Data */}
                    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--glass-border)' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <Sun size={20} color="var(--accent-warm)" />
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sunrise</p>
                            <p style={{ fontSize: '14px', fontWeight: 500 }}>{day.astro.sunrise}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '20px', display: 'flex', justifyContent: 'center' }}>
                            <span style={{ fontSize: '16px' }}>🌅</span>
                          </div>
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sunset</p>
                            <p style={{ fontSize: '14px', fontWeight: 500 }}>{day.astro.sunset}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '20px' }}>🌙</span>
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Moon Phase</p>
                            <p style={{ fontSize: '14px', fontWeight: 500 }}>{day.astro.moon_phase}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <Sun size={20} color="var(--accent-warm)" />
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sun Hours</p>
                            <p style={{ fontSize: '14px', fontWeight: 500 }}>{day.sunhour}h</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
