import { useState, useCallback, useEffect } from 'react'
import {
  MapPin,
  Search,
  Globe,
  Clock,
  Navigation,
  Check,
  X
} from 'lucide-react'
import weatherApi from '../services/weatherApi'
import type { LocationResult, LocationLookupData } from '../types/weather'

export default function LocationLookup() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<LocationResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null)

  const searchLocations = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([])
      return
    }
    setLoading(true)
    setError('')
    try {
      const data: LocationLookupData = await weatherApi.searchLocations(searchQuery)
      setResults(data.results || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search locations')
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => searchLocations(query), 300)
    return () => clearTimeout(timer)
  }, [query, searchLocations])

  const handleSelectLocation = (location: LocationResult) => {
    setSelectedLocation(location)
    setQuery(`${location.name}, ${location.country}`)
    setResults([])
  }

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
              background: 'linear-gradient(135deg, var(--accent-success), #059669)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MapPin size={28} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>
              Location Lookup
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Search and discover locations worldwide with autocomplete suggestions.
            </p>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            marginBottom: '12px',
          }}
        >
          <Search size={18} />
          Search Location
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              if (selectedLocation) setSelectedLocation(null)
            }}
            placeholder="Type to search cities, regions, or countries..."
            className="glass-input"
            style={{ paddingLeft: '48px', fontSize: '16px' }}
          />
          <Search
            size={20}
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setResults([])
                setSelectedLocation(null)
              }}
              style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                padding: '4px',
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Search Results */}
        {results.length > 0 && (
          <div
            style={{
              marginTop: '12px',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--radius-md)',
              maxHeight: '300px',
              overflowY: 'auto',
            }}
          >
            {results.map((location, index) => (
              <button
                key={location.id}
                onClick={() => handleSelectLocation(location)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: index < results.length - 1 ? '1px solid var(--glass-border)' : 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--glass-bg-light)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, var(--accent-success), #059669)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin size={20} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {location.name}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {location.region}, {location.country}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {location.lat}°, {location.lon}°
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--accent-success)' }}>
                    UTC{location.utc_offset}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div style={{ marginTop: '16px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <span className="animate-pulse-slow">Searching locations...</span>
          </div>
        )}

        {error && (
          <div
            style={{
              marginTop: '12px',
              padding: '12px 16px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--accent-danger)',
            }}
          >
            {error}
          </div>
        )}
      </div>

      {/* Selected Location Details */}
      {selectedLocation && (
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--accent-success), #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={24} color="white" />
            </div>
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: 700 }}>Location Details</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Selected location information
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {/* Location Name */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <MapPin size={20} color="var(--accent-success)" />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Location
                </span>
              </div>
              <p style={{ fontSize: '20px', fontWeight: 600 }}>{selectedLocation.name}</p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                {selectedLocation.region}, {selectedLocation.country}
              </p>
            </div>

            {/* Coordinates */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Navigation size={20} color="var(--accent-primary)" />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Coordinates
                </span>
              </div>
              <p style={{ fontSize: '20px', fontWeight: 600 }}>
                {selectedLocation.lat}°, {selectedLocation.lon}°
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Latitude / Longitude
              </p>
            </div>

            {/* Timezone */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Globe size={20} color="var(--accent-secondary)" />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Timezone
                </span>
              </div>
              <p style={{ fontSize: '18px', fontWeight: 600 }}>{selectedLocation.timezone_id}</p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                UTC{selectedLocation.utc_offset}
              </p>
            </div>

            {/* Local Time */}
            <div
              style={{
                background: 'var(--glass-bg-light)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Clock size={20} color="var(--accent-warm)" />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Local Time
                </span>
              </div>
              <p style={{ fontSize: '18px', fontWeight: 600 }}>{selectedLocation.localtime}</p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Current local time
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={`/current?location=${encodeURIComponent(`${selectedLocation.name}, ${selectedLocation.country}`)}`}
              className="glass-button"
            >
              <MapPin size={18} />
              View Current Weather
            </a>
            <a
              href={`/forecast?location=${encodeURIComponent(`${selectedLocation.name}, ${selectedLocation.country}`)}`}
              className="glass-button secondary"
            >
              <Clock size={18} />
              View Forecast
            </a>
          </div>
        </div>
      )}

      {/* Info Card */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} color="var(--accent-primary)" />
          About Location Search
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
          The location lookup feature supports searching by city name, region, country, or coordinates. 
          Results include detailed information such as timezone, coordinates, and local time. 
          You can use these locations to quickly access weather data for any place worldwide.
        </p>
      </div>
    </div>
  )
}
