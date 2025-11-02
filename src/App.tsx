import './App.css'
import Home from './pages/Home'

function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="header-inner">
          <div className="header-left">
            <div className="brand">EaseMyTrip</div>
          </div>

          <nav className="header-nav">
            <a href="#">Flights</a>
            <a href="#">Hotels</a>
            <a href="#">Flight+Hotel</a>
            <a href="#">Trains</a>
            <a href="#">Bus</a>
            <a href="#">Holidays</a>
            <a href="#">Cabs</a>
            <a href="#">Activities</a>
            <a href="#">Visa</a>
            <a href="#">More</a>
          </nav>

          <div className="header-right">
            <button className="login-btn">Login or Signup</button>
            <div className="country">India</div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Home />
      </main>
    </div>
  )
}

export default App
