import { useState } from 'react'
import {
  History,
  Calendar,
  Thermometer,
  Wind,
  Droplets,
  Sun,
  Cloud,
  ChevronDown,
  ChevronUp,
  Clock,
  ArrowRight
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { HistoricalData } from '../types/weather'
import SearchBar from '../components/SearchBar'
import type { SearchFilters, Units } from '../types/weather'
import { format, parseISO } from 'date-fns'

const getUnitLabel = (unit: Units) => {
  switch (unit) {
    case 'm': return { temp: '°C', speed: 'km/h' }
    case 's': return { temp: 'K', speed: 'm/s' }
    case 'f': return { temp: '°F', speed: 'mph' }
  }
}

export default function Historical() {
  const [historical, setHistorical] = useState<HistoricalData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [units, setUnits] = useState<Units>('m')
  const [expandedDay, setExpandedDay] = useState<string | null>(null)
  const [searchMode, setSearchMode] = useState<'single' | 'range'>('single')

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true)
    setError('')
    setUnits(filters.units)
    try {
      let data
      if (filters.historicalDateStart && filters.historicalDateEnd) {
        data = await weatherApi.getHistoricalTimeframe(
          filters.query,
          filters.historicalDateStart,
          filters.historicalDateEnd,
          filters.units
        )
      } else if (filters.historicalDate) {
        data = await weatherApi.getHistorical(filters.query, filters.historicalDate, filters.units)
      } else {
        // Default to yesterday if no date specified
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const dateStr = yesterday.toISOString().split('T')[0]
        data = await weatherApi.getHistorical(filters.query, dateStr, filters.units)
      }
      setHistorical(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch historical data')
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
          Historical Weather
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Access past weather data for any location. View historical conditions dating back to 2008.
        </p>
      </div>

      {/* Search Mode Toggle */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setSearchMode('single')}
            className={`glass-button ${searchMode === 'single' ? '' : 'secondary'}`}
            style={{ flex: 1 }}
          >
            <Calendar size={18} />
            Single Date
          </button>
          <button
            onClick={() => setSearchMode('range')}
            className={`glass-button ${searchMode === 'range' ? '' : 'secondary'}`}
            style={{ flex: 1 }}
          >
            <ArrowRight size={18} />
            Date Range
          </button>
        </div>
      </div>

      {/* Search */}
      <SearchBar
        onSearch={handleSearch}
        loading={loading}
        filterOptions={{
          showHistoricalDate: searchMode === 'single',
          showDateRange: searchMode === 'range',
        }}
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

      {/* Historical Data Display */}
      {historical && (
        <>
          {/* Location Info */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <History size={24} color="var(--accent-tertiary)" />
              <div>
                <h2 style={{ fontSize: '22px', fontWeight: 700 }}>
                  {historical.location.name}, {historical.location.country}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                  Historical Data • {Object.keys(historical.historical).length} day(s)
                </p>
              </div>
            </div>
          </div>

          {/* Historical Days */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(historical.historical).map(([date, day]) => (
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
                      <Calendar size={24} color="var(--accent-primary)" />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <p style={{ fontSize: '16px', fontWeight: 600 }}>
                        {format(new Date(day.date), 'EEEE, MMMM d, yyyy')}
                      </p>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        {day.hourly[0]?.weather_descriptions[0] || 'No data'}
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
                      <Sun size={16} color="var(--accent-warm)" />
                      <span style={{ fontSize: '14px' }}>{day.sunhour}h</span>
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
                        Hourly Data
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
                          <span style={{ fontSize: '20px' }}>🌅</span>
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
                          <Thermometer size={20} color="var(--accent-primary)" />
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Avg Temp</p>
                            <p style={{ fontSize: '14px', fontWeight: 500 }}>{day.avgtemp}{unitLabels.temp}</p>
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