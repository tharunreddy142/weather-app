import { useState, useCallback, useEffect } from 'react'
import { Search, MapPin, Thermometer, Clock, Filter } from 'lucide-react'
import type { Units, SearchFilters } from '../types/weather'
import weatherApi from '../services/weatherApi'

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void
  loading?: boolean
  showFilters?: boolean
  filterOptions?: {
    showUnits?: boolean
    showForecastDays?: boolean
    showHistoricalDate?: boolean
    showDateRange?: boolean
  }
}

const unitOptions: { value: Units; label: string }[] = [
  { value: 'm', label: 'Metric (°C, km/h)' },
  { value: 's', label: 'Scientific (K, m/s)' },
  { value: 'f', label: 'Fahrenheit (°F, mph)' },
]

export default function SearchBar({
  onSearch,
  loading = false,
  showFilters = true,
  filterOptions = {},
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [units, setUnits] = useState<Units>('m')
  const [forecastDays, setForecastDays] = useState(7)
  const [historicalDate, setHistoricalDate] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const {
    showUnits = true,
    showForecastDays = false,
    showHistoricalDate = false,
    showDateRange = false,
  } = filterOptions

  // Debounced location search for suggestions
  const fetchSuggestions = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([])
      return
    }
    try {
      const data = await weatherApi.searchLocations(searchQuery)
      if (data.results) {
        setSuggestions(data.results.map(r => `${r.name}, ${r.country}`))
      }
    } catch {
      setSuggestions([])
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => fetchSuggestions(query), 300)
    return () => clearTimeout(timer)
  }, [query, fetchSuggestions])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const filters: SearchFilters = {
      query: query.trim(),
      units,
    }
    if (showForecastDays) filters.forecastDays = forecastDays
    if (showHistoricalDate && historicalDate) filters.historicalDate = historicalDate
    if (showDateRange && startDate && endDate) {
      filters.historicalDateStart = startDate
      filters.historicalDateEnd = endDate
    }
    onSearch(filters)
    setShowSuggestions(false)
  }

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <form onSubmit={handleSubmit}>
        {/* Main Search Row */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {/* Location Input */}
          <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginBottom: '8px',
              }}
            >
              <MapPin size={14} />
              Location
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setShowSuggestions(true)
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search city, coordinates, or zipcode..."
                className="glass-input"
                style={{ paddingLeft: '44px' }}
              />
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              
              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '8px',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    zIndex: 100,
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}
                >
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setQuery(suggestion)
                        setShowSuggestions(false)
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        borderBottom: index < suggestions.length - 1 ? '1px solid var(--glass-border)' : 'none',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--glass-bg-light)'
                        e.currentTarget.style.color = 'var(--text-primary)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = 'var(--text-secondary)'
                      }}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Units Selector */}
          {showUnits && (
            <div style={{ minWidth: '160px' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                }}
              >
                <Thermometer size={14} />
                Units
              </label>
              <select
                value={units}
                onChange={(e) => setUnits(e.target.value as Units)}
                className="glass-input"
                style={{ cursor: 'pointer' }}
              >
                {unitOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} style={{ background: 'var(--bg-secondary)' }}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Forecast Days */}
          {showForecastDays && (
            <div style={{ minWidth: '120px' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                }}
              >
                <Clock size={14} />
                Days
              </label>
              <input
                type="number"
                min={1}
                max={14}
                value={forecastDays}
                onChange={(e) => setForecastDays(Number(e.target.value))}
                className="glass-input"
              />
            </div>
          )}

          {/* Search Button */}
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="glass-button"
            style={{
              height: '44px',
              opacity: loading || !query.trim() ? 0.6 : 1,
              cursor: loading || !query.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <span className="animate-pulse-slow">Searching...</span>
            ) : (
              <>
                <Search size={18} />
                Search
              </>
            )}
          </button>
        </div>

        {/* Historical Date Filters */}
        {(showHistoricalDate || showDateRange) && showFilters && (
          <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Filter size={14} color="var(--text-muted)" />
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Date Filters</span>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {showHistoricalDate && (
                <div>
                  <label
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      marginBottom: '4px',
                      display: 'block',
                    }}
                  >
                    Historical Date
                  </label>
                  <input
                    type="date"
                    value={historicalDate}
                    onChange={(e) => setHistoricalDate(e.target.value)}
                    className="glass-input"
                    style={{ width: 'auto' }}
                  />
                </div>
              )}

              {showDateRange && (
                <>
                  <div>
                    <label
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        marginBottom: '4px',
                        display: 'block',
                      }}
                    >
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="glass-input"
                      style={{ width: 'auto' }}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        marginBottom: '4px',
                        display: 'block',
                      }}
                    >
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="glass-input"
                      style={{ width: 'auto' }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
