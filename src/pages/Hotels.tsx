import { useState } from 'react'
import './Hotels.css'

const Hotels = () => {
  const [city, setCity] = useState('Bangalore')
  const [checkIn] = useState('3 Nov 2025')
  const [checkOut] = useState('4 Nov 2025')
  const [roomsGuests] = useState('1 Room 2 Guests')
  const [naturalQuery, setNaturalQuery] = useState('')

  return (
    <div className="hotels-page">
      <section className="hotels-hero">
        <div className="hero-inner">
          <div className="search-card">
            <div className="search-row">
              <label className="city-input">
                <span className="field-label">City / Location / Hotel</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="city"
                />
              </label>

              <label className="field">
                <span className="field-label">Check-In</span>
                <input type="text" value={checkIn} readOnly />
              </label>

              <label className="field">
                <span className="field-label">Check-Out</span>
                <input type="text" value={checkOut} readOnly />
              </label>

              <label className="field small">
                <span className="field-label">Rooms & Guests</span>
                <select value={roomsGuests}>
                  <option>{roomsGuests}</option>
                </select>
              </label>

              <div className="search-button-wrap">
                <button className="search-btn">SEARCH</button>
              </div>
            </div>

            <div className="search-divider">
              <span>or</span>
            </div>

            <div className="natural-search-row">
              <input
                type="text"
                value={naturalQuery}
                onChange={(e) => setNaturalQuery(e.target.value)}
                placeholder="Type your hotel request (e.g., 'Hotel in Bangalore near MG Road for 2 guests next weekend')"
                className="natural-search-input"
              />
              <div className="search-button-wrap">
                <button className="search-btn">SEARCH</button>
              </div>
            </div>

            <div className="extras-row">
              <div className="last-minute">Last Minute Deals</div>
              <button className="list-hotel">List Your Hotel For Free</button>
            </div>
          </div>
        </div>
      </section>

      <section className="exclusive-offers">
        <div className="container">
          <h2>Exclusive Offers</h2>

          <div className="offers-grid">
            <article className="offer-card blue">
              <h3>New User Offer on Hotel Booking</h3>
              <p>Register &amp; Enjoy Great Discount on First Hotel Booking</p>
              <small>Valid till: 30th Nov, 2025</small>
            </article>

            <article className="offer-card pink">
              <h3>Book Hotels With ₹0 Payment</h3>
              <p>Book Your Favorite Hotels Now at ₹ 0 Payment with EaseMyTrip</p>
              <button className="card-cta">Book Now</button>
            </article>

            <article className="offer-card orange">
              <h3>Grab Up to 35% OFF</h3>
              <p>Grab Up to 35% OFF* &amp; Experience Rich Hospitality of Bengal</p>
              <small>Valid till: 31st Jan, 2026</small>
            </article>

            <article className="offer-card light">
              <h3>Weekend Hotel</h3>
              <p>Enjoy Discounts on Weekend Hotel</p>
              <small>Valid till: 30th Nov, 2025</small>
            </article>
          </div>

          <div className="view-all-wrap">
            <button className="view-all">View All</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hotels