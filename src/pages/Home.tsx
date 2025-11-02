import React, { useState } from 'react'

import './Home.css'

export default function Home() {
  const [naturalQuery, setNaturalQuery] = useState('')
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-inner">
          <div className="brand-row">
            <div className="brand">EaseMyTrip</div>
            <nav className="top-nav">
              <a href="#">Flights</a>
              <a href="#">Hotels</a>
              <a href="#">Holidays</a>
              <a href="#">More</a>
            </nav>
          </div>

          <div className="search-card">
            <div className="search-row">
              <label>
                FROM
                <input defaultValue="Delhi" />
              </label>
              <label>
                TO
                <input defaultValue="Mumbai" />
              </label>
              <label>
                DEPART
                <input type="date" />
              </label>
              <label className="small">
                TRAVELLER
                <select>
                  <option>1 Traveller, Economy</option>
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
                placeholder="Type your flight request (e.g., 'I need a flight from Delhi to Mumbai next Friday for 2 people')"
                className="natural-search-input"
              />
              <div className="search-button-wrap">
                <button className="search-btn">SEARCH</button>
              </div>
            </div>
            
            <div className="search-sub">Special Fares (Optional): Defence Forces · Students · Senior Citizens · Doctors Nurses</div>
          </div>
        </div>
      </section>

      <section className="offers">
        <h2>Exclusive Offers</h2>
        <div className="offers-tabs">
          <button className="active">Flight</button>
          <button>Hotel</button>
          <button>Bus</button>
          <button>Holidays</button>
        </div>

        <div className="cards-grid">
          <article className="card offer-1">
            <h3>Huge discounts on UPI Payments</h3>
            <p>Use code: UPIPAY · Valid till: 30th Nov, 2025</p>
          </article>
          <article className="card offer-2">
            <h3>Early Bird Fares on Air India</h3>
            <p>Starting from INR 1,499 · Valid till 2nd Nov 2025</p>
          </article>
          <article className="card offer-3">
            <h3>Enjoy Special Deal on Akasa Air</h3>
            <p>Use code: EMT200 · Valid till: 10th Nov 2025</p>
          </article>
          <article className="card offer-4">
            <h3>Ancillary Discounts on IndiGo</h3>
            <p>Upgrade your journey with extra savings.</p>
          </article>
        </div>
      </section>
    </div>
  )
}
