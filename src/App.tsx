import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Hotels from './pages/Hotels'
import FlightHotel from './pages/FlightHotel'
import Trains from './pages/Trains'
import Bus from './pages/Bus'
import Holidays from './pages/Holidays'
import Cabs from './pages/Cabs'
import Activities from './pages/Activities'
import Visa from './pages/Visa'
import NotFound from './pages/NotFound'
import PlanTrip from './pages/PlanTrip';

function App() {
  return (
    <div className="app-root">
        <header className="site-header">
          <div className="header-inner">
            <div className="header-left">
              <Link to="/" className="brand">EaseMyTrip</Link>
            </div>

            <nav className="header-nav">
              <Link to="/flights">Flights</Link>
              <Link to="/hotels">Hotels</Link>
              <Link to="/flight-hotel">Flight+Hotel</Link>
              <Link to="/trains">Trains</Link>
              <Link to="/bus">Bus</Link>
              <Link to="/holidays">Holidays</Link>
              <Link to="/cabs">Cabs</Link>
              <Link to="/activities">Activities</Link>
              <Link to="/visa">Visa</Link>
              <Link to="/more">More</Link>
              <Link to="/plan-trip" className="ai-feature">Plan my trip</Link>
            </nav>

            <div className="header-right">
              <button className="login-btn">Login or Signup</button>
              <div className="country">India</div>
            </div>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flights" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/flight-hotel" element={<FlightHotel />} />
            <Route path="/trains" element={<Trains />} />
            <Route path="/bus" element={<Bus />} />
            <Route path="/holidays" element={<Holidays />} />
            <Route path="/cabs" element={<Cabs />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/visa" element={<Visa />} />
            <Route path="/more" element={<NotFound />} />
            <Route path="/plan-trip" element={<PlanTrip />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
  )
}

export default App
