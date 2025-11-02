import { useState } from 'react'
import './Hotels.css'

const Hotels = () => {
  const [city, setCity] = useState('Bangalore')
  const [checkIn] = useState('3 Nov 2025')
  const [checkOut] = useState('4 Nov 2025')
  const [roomsGuests] = useState('1 Room 2 Guests')
  const [naturalQuery, setNaturalQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [apiResponse, setApiResponse] = useState<any[] | null>(null)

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
                <button
                  className="search-btn"
                  onClick={async () => {
                    // perform the two-step API call
                    debugger
                    setApiError(null)
                    setApiResponse(null)
                    if (!naturalQuery || naturalQuery.trim() === '') {
                      setApiError('Please enter a search query')
                      return
                    }
                    setLoading(true)
                    try {
                      // 1) create session
                      await fetch('http://localhost:8000/apps/travel_concierge/users/user123/sessions/abc123', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ state: {} }),
                      })

                      // 2) run with the natural query
                      const runResp = await fetch('http://localhost:8000/run', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          app_name: 'travel_concierge',
                          user_id: 'user123',
                          session_id: 'abc123',
                          new_message: {
                            role: 'user',
                            parts: [{ text: naturalQuery }],
                          },
                        }),
                      })

                      if (!runResp.ok) {
                        const text = await runResp.text()
                        throw new Error(`Run API error: ${runResp.status} ${text}`)
                      }

                      const json = await runResp.json()
                      // expecting an array response (sample provided)
                      setApiResponse(Array.isArray(json) ? json : [json])
                    } catch (err: any) {
                      setApiError(err?.message || String(err))
                    } finally {
                      setLoading(false)
                    }
                  }}
                >
                  SEARCH
                </button>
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
          {/* Results area (appears after natural search) */}
          {loading && (
            <div className="results-area">
              <div className="loader" aria-hidden></div>
              <div className="loader-text">Thinking…</div>
            </div>
          )}

          {apiError && <div className="api-error">{apiError}</div>}

          {apiResponse && (
            <div className="results-area">
              {apiResponse.map((item, idx) => {
                // try to extract readable text parts
                const parts = item?.content?.parts ?? []
                // if any part contains a functionResponse with flights, render them specially
                const flightParts = parts.filter((p: any) => p.functionResponse && p.functionResponse.response && p.functionResponse.response.flights)
                if (flightParts.length > 0) {
                  // aggregate flights from all matching parts
                  const flights = flightParts.flatMap((p: any) => p.functionResponse.response.flights || [])
                  return (
                    <div key={idx} className="flights-list">
                        {flights.map((f: any, i: number) => (
                          <div className="flight-card" key={i}>
                            <div className="flight-left">
                              <img src={f.airline_logo || '/images/airplane.png'} alt="logo" className="airline-logo" />
                              <div className="airlines">{(f.airlines || []).join(', ')} <span className="flight-no">{f.flight_number}</span></div>
                              <div className="flight-from">{f.departure.city_name} ({f.departure.airport_code})</div>
                            </div>

                            <div className="flight-mid">
                              <div className="depart-time">{new Date(f.departure.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                              <div className="duration">{f.number_of_stops === 0 ? 'Non-stop' : `${f.number_of_stops} stop(s)`}</div>
                              <div className="arrive-time">{new Date(f.arrival.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                              <div className="arrival">{f.arrival.city_name} ({f.arrival.airport_code})</div>
                            </div>

                            <div className="flight-right">
                              <div className="price">₹{f.price_in_usd}</div>
                              <button className="book-btn">BOOK NOW</button>
                              <div className="lock-price">Lock Price ₹250</div>
                            </div>

                            <div className="flight-footer">
                              <a className="flight-detail" href="#">Flight Detail</a>
                            </div>
                          </div>
                        ))}
                    </div>
                  )
                }

                // fallback: show any textual parts
                const texts = parts.map((p: any) => p.text || (p.functionResponse && JSON.stringify(p.functionResponse.response))).join('\n\n')
                return (
                  <div key={idx} className="result-card">
                    <pre className="result-text">{texts}</pre>
                  </div>
                )
              })}
            </div>
          )}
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