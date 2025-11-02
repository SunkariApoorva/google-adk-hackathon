import React, { useState } from 'react'

import './Home.css'

export default function Home() {
  const [naturalQuery, setNaturalQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [flights, setFlights] = useState<any[]>([])
  const [modelText, setModelText] = useState('')

  // constants used for the sample API requests
  const USER_ID = 'user123'
  const SESSION_ID = 'abc123'

  async function handleNaturalSearch() {
    const query = naturalQuery?.trim()
    if (!query) return

    setLoading(true)
    setFlights([])
    setModelText('')

    try {
      // 1) create a session (as per the cURL sample)
      await fetch(`http://localhost:8000/apps/travel_concierge/users/${USER_ID}/sessions/${SESSION_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: {} }),
      })

      // 2) send the user's natural query to /run
      const runResp = await fetch('http://localhost:8000/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app_name: 'travel_concierge',
          user_id: USER_ID,
          session_id: SESSION_ID,
          new_message: {
            role: 'user',
            parts: [{ text: query }],
          },
        }),
      })

      const json = await runResp.json()

      // parse the sample-style response (array of items)
      const collectedFlights: any[] = []
      let collectedText = ''

      if (Array.isArray(json)) {
        for (const item of json) {
          const parts = item?.content?.parts || []
          for (const p of parts) {
            if (p.functionResponse?.response?.flights) {
              collectedFlights.push(...p.functionResponse.response.flights)
            }
            if (p.functionResponse?.response) {
              // sometimes flights could be nested under other keys
              const maybeFlights = p.functionResponse.response.flights
              if (Array.isArray(maybeFlights)) collectedFlights.push(...maybeFlights)
            }
            if (p.text) {
              collectedText += (p.text || '') + '\n'
            }
          }

          // also check actions/stateDelta for flight state
          const flightState = item?.actions?.stateDelta?.flight?.flights
          if (Array.isArray(flightState)) collectedFlights.push(...flightState)
        }
      } else if (json?.content?.parts) {
        // some responses may be single-object shaped
        for (const p of json.content.parts) {
          if (p.functionResponse?.response?.flights) collectedFlights.push(...p.functionResponse.response.flights)
          if (p.text) collectedText += p.text + '\n'
        }
      }

      setFlights(collectedFlights)
      setModelText(collectedText.trim())
    } catch (err: any) {
      console.error('Search error', err)
      setModelText('Failed to fetch results. See console for details.')
    } finally {
      setLoading(false)
    }
  }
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
                <button
                  className="search-btn"
                  onClick={() => handleNaturalSearch()}
                  disabled={loading}
                >
                  {loading ? 'Searching...' : 'SEARCH'}
                </button>
              </div>
            </div>
            
            <div className="search-sub">Special Fares (Optional): Defence Forces · Students · Senior Citizens · Doctors Nurses</div>
          </div>
        </div>
      </section>

      {/* Results area */}
      <section className="search-results">
        {loading && (
          <div className="overlay-loader" role="status" aria-live="polite">
            <div className="overlay-backdrop" />
            <div className="overlay-card">
              <div className="overlay-spinner">
                <svg className="ring" viewBox="0 0 50 50" aria-hidden>
                  <circle className="ring-bg" cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
                  <circle className="ring-fg" cx="25" cy="25" r="20" fill="none" strokeWidth="4" strokeLinecap="round" />
                </svg>

                {/* <svg className="plane" viewBox="0 0 24 24" aria-hidden>
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" fill="#0ea5e9" />
                </svg> */}
              </div>

              <div className="overlay-text">Just a moment, we are searching for the flights on this route.</div>
            </div>
          </div>
        )}

        {modelText && (
          <div className="model-text">
            <pre>{modelText}</pre>
          </div>
        )}

        {flights.length > 0 && (
          <div className="flights-list">
            {flights.map((f, idx) => {
              const depart = f.departure || f.depart || {}
              const arrive = f.arrival || f.arrive || {}
              const airline = (f.airlines && f.airlines[0]) || 'Airline'
              const price = f.price_in_usd || f.price || 'N/A'
              // format time if possible
              const departTime = depart.timestamp ? new Date(depart.timestamp).toLocaleString() : ''
              const arriveTime = arrive.timestamp ? new Date(arrive.timestamp).toLocaleString() : ''

              return (
                <div className="flight-card" key={idx}>
                  <div className="flight-left">
                    <img src={f.airline_logo || '/images/airplane.png'} alt={airline} className="airline-logo" />
                    <div className="flight-meta">
                      <div className="flight-number">{f.flight_number || '-'}</div>
                      <div className="flight-airline">{airline}</div>
                    </div>
                  </div>

                  <div className="flight-mid">
                    <div className="flight-times">
                      <div className="depart">
                        <div className="city">{depart.city_name || depart.city || ''}</div>
                        <div className="time">{departTime}</div>
                      </div>
                      <div className="arrow">→</div>
                      <div className="arrive">
                        <div className="city">{arrive.city_name || arrive.city || ''}</div>
                        <div className="time">{arriveTime}</div>
                      </div>
                    </div>
                    <div className="stops">{(f.number_of_stops ?? f.stops) > 0 ? `${f.number_of_stops ?? f.stops} stop(s)` : 'Non-stop'}</div>
                  </div>

                  <div className="flight-right">
                    <div className="price">{typeof price === 'number' ? `₹${Math.round(price * 82)}` : price}</div>
                    <button className="book-btn">BOOK NOW</button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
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
