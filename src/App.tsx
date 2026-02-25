import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import CurrentWeather from './pages/CurrentWeather'
import Forecast from './pages/Forecast'
import Historical from './pages/Historical'
import Marine from './pages/Marine'
import LocationLookup from './pages/LocationLookup'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/current" element={<CurrentWeather />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/historical" element={<Historical />} />
        <Route path="/marine" element={<Marine />} />
        <Route path="/location" element={<LocationLookup />} />
      </Routes>
    </Layout>
  )
}

export default App
