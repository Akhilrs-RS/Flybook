import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchLiveFlightOffers } from '../../services/flightApiService';
import FlightResultsDashboard from '../FlightResults/FlightResultsDashboard';
import './FlightSearchWidget.css';

const AIRPORT_SUGGESTIONS = [
  'TRV - Trivandrum',
  'COK - Kochi',
  'DEL - New Delhi',
  'BOM - Mumbai',
  'BLR - Bengaluru',
  'MAA - Chennai',
  'DXB - Dubai',
  'AUH - Abu Dhabi',
  'DOH - Doha',
  'RUH - Riyadh',
  'SIN - Singapore',
  'LHR - London',
  'MLE - Male'
];

const SPECIAL_FARES = [
  'Student',
  'Senior Citizen',
  'Armed Forces',
  'Doctors & Nurses'
];

const CABIN_CLASSES = ['Economy', 'Premium Economy', 'Business', 'First Class'];

const formatShortDate = (isoDate) => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(d.getTime())) return isoDate;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]}`;
};

const FlightSearchWidget = ({ variant = 'default' }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // State - Clean unfilled defaults (no prefilled data)
  const [tripType, setTripType] = useState('One Way');
  const [fromLoc, setFromLoc] = useState('');
  const [toLoc, setToLoc] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  // Travellers & Class state
  const [travellersConfigured, setTravellersConfigured] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState('Economy');

  // Interactive popovers
  const [activeField, setActiveField] = useState(null); // 'from' | 'to' | 'travellers' | null

  // Special fares & Free Cancellation
  const [specialFare, setSpecialFare] = useState('');
  const [freeCancellation, setFreeCancellation] = useState(false);

  // Validation states
  const [fromError, setFromError] = useState(false);
  const [toError, setToError] = useState(false);
  const [departError, setDepartError] = useState(false);
  const [returnError, setReturnError] = useState(false);

  // Results state
  const [searchCriteria, setSearchCriteria] = useState(null);
  const [flightOffers, setFlightOffers] = useState([]);
  const [isLoadingFlights, setIsLoadingFlights] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const widgetRef = useRef(null);
  const departInputRef = useRef(null);
  const returnInputRef = useRef(null);

  // Close popovers on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target)) {
        setActiveField(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const totalTravellers = adults + children + infants;
  const travellersSummary = `${totalTravellers} ${totalTravellers === 1 ? 'Traveller' : 'Travellers'}, ${cabinClass}`;

  const handleSwap = (e) => {
    e.stopPropagation();
    const prevFrom = fromLoc;
    setFromLoc(toLoc);
    setToLoc(prevFrom);
    if (toLoc) setFromError(false);
    if (prevFrom) setToError(false);
  };

  const openDatePicker = (inputRef) => {
    setActiveField(null);
    if (inputRef.current) {
      if (typeof inputRef.current.showPicker === 'function') {
        try {
          inputRef.current.showPicker();
        } catch {
          inputRef.current.focus();
        }
      } else {
        inputRef.current.focus();
      }
    }
  };

  const handleReturnClick = () => {
    if (tripType === 'One Way') {
      setTripType('Round Trip');
      setTimeout(() => openDatePicker(returnInputRef), 40);
    } else {
      openDatePicker(returnInputRef);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setActiveField(null);
    let hasError = false;

    if (!fromLoc.trim()) {
      setFromError(true);
      hasError = true;
    } else {
      setFromError(false);
    }

    if (!toLoc.trim()) {
      setToError(true);
      hasError = true;
    } else {
      setToError(false);
    }

    if (!departDate) {
      setDepartError(true);
      hasError = true;
    } else {
      setDepartError(false);
    }

    if (tripType === 'Round Trip' && !returnDate) {
      setReturnError(true);
      hasError = true;
    } else {
      setReturnError(false);
    }

    if (hasError) return;

    setIsLoadingFlights(true);
    setSearchPerformed(true);

    const criteria = {
      fromLoc: fromLoc.trim(),
      toLoc: toLoc.trim(),
      departDate,
      returnDate: tripType === 'One Way' ? '' : returnDate,
      tripType: tripType === 'One Way' ? 'One way' : 'Return',
      travellers: travellersSummary,
      specialFare: specialFare || null,
      freeCancellation,
      currency: 'INR'
    };
    setSearchCriteria(criteria);

    try {
      const results = await fetchLiveFlightOffers(criteria);
      setFlightOffers(results);
    } catch (err) {
      console.error('Error fetching live flight offers:', err);
      setFlightOffers([]);
    } finally {
      setIsLoadingFlights(false);
    }
  };

  const filterSuggestions = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return AIRPORT_SUGGESTIONS.slice(0, 6);
    return AIRPORT_SUGGESTIONS.filter((a) => a.toLowerCase().includes(q)).slice(0, 6);
  };

  return (
    <section
      ref={widgetRef}
      className={`flight-search-section ${variant === 'hero' ? 'hero-variant' : ''}`}
    >
      <div className="flight-search-container">
        <div className="fsw-glass-card">
          {/* 1. Top Bar: One Way / Round Trip Pills + 24x7 Customer Support */}
          <div className="fsw-card-top-row">
            <div className="fsw-trip-pills">
              {['One Way', 'Round Trip'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`fsw-trip-pill ${tripType === type ? 'active' : ''}`}
                  onClick={() => {
                    setTripType(type);
                    if (type === 'One Way') setReturnError(false);
                  }}
                >
                  {type}
                </button>
              ))}
            </div>

            <Link to="/contact" className="fsw-support-link" title="Contact 24x7 Travel Support">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
              </svg>
              <span>24x7 Customer Support</span>
            </Link>
          </div>

          {/* 2. Connected 5-Segment Search Bar + Search > Button */}
          <form className="fsw-search-form" onSubmit={handleSearch}>
            <div className="fsw-segments-bar">
              {/* Segment 1: From */}
              <div
                className={`fsw-segment fsw-seg-from ${fromError ? 'seg-error' : ''}`}
                onClick={() => setActiveField('from')}
              >
                {(fromLoc || activeField === 'from' || fromError) && (
                  <span className="fsw-seg-label">
                    From {fromError && <span className="fsw-err-msg">• Required</span>}
                  </span>
                )}
                <input
                  type="text"
                  className="fsw-seg-input"
                  value={fromLoc}
                  placeholder={activeField === 'from' ? 'City or Airport (e.g. TRV)' : 'From'}
                  onFocus={() => setActiveField('from')}
                  onChange={(e) => {
                    setFromLoc(e.target.value);
                    if (e.target.value.trim()) setFromError(false);
                  }}
                />

                {activeField === 'from' && (
                  <div className="fsw-popover-menu" onClick={(e) => e.stopPropagation()}>
                    {filterSuggestions(fromLoc).map((airport) => (
                      <button
                        key={airport}
                        type="button"
                        className="fsw-popover-item"
                        onClick={() => {
                          setFromLoc(airport);
                          setFromError(false);
                          setActiveField('to');
                        }}
                      >
                        <span className="fsw-ap-icon">✈</span>
                        <span>{airport}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Floating Circular Swap Button */}
                <button
                  type="button"
                  className="fsw-swap-circle"
                  onClick={handleSwap}
                  aria-label="Swap departure and destination"
                  title="Swap cities"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </button>
              </div>

              {/* Segment 2: To */}
              <div
                className={`fsw-segment fsw-seg-to ${toError ? 'seg-error' : ''}`}
                onClick={() => setActiveField('to')}
              >
                {(toLoc || activeField === 'to' || toError) && (
                  <span className="fsw-seg-label">
                    To {toError && <span className="fsw-err-msg">• Required</span>}
                  </span>
                )}
                <input
                  type="text"
                  className="fsw-seg-input"
                  value={toLoc}
                  placeholder={activeField === 'to' ? 'City or Airport (e.g. DXB)' : 'To'}
                  onFocus={() => setActiveField('to')}
                  onChange={(e) => {
                    setToLoc(e.target.value);
                    if (e.target.value.trim()) setToError(false);
                  }}
                />

                {activeField === 'to' && (
                  <div className="fsw-popover-menu" onClick={(e) => e.stopPropagation()}>
                    {filterSuggestions(toLoc).map((airport) => (
                      <button
                        key={airport}
                        type="button"
                        className="fsw-popover-item"
                        onClick={() => {
                          setToLoc(airport);
                          setToError(false);
                          setActiveField(null);
                        }}
                      >
                        <span className="fsw-ap-icon">✈</span>
                        <span>{airport}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Segment 3: Departure */}
              <div
                className={`fsw-segment fsw-seg-date ${departError ? 'seg-error' : ''}`}
                onClick={() => openDatePicker(departInputRef)}
              >
                {(departDate || departError) ? (
                  <>
                    <span className="fsw-seg-label">
                      Departure {departError && <span className="fsw-err-msg">• Select</span>}
                    </span>
                    <span className="fsw-seg-value">
                      {departDate ? formatShortDate(departDate) : 'Select date'}
                    </span>
                  </>
                ) : (
                  <span className="fsw-seg-placeholder">Departure</span>
                )}
                <input
                  ref={departInputRef}
                  type="date"
                  min={todayStr}
                  value={departDate}
                  aria-label="Departure Date"
                  className="fsw-hidden-date"
                  onChange={(e) => {
                    setDepartDate(e.target.value);
                    if (e.target.value) setDepartError(false);
                  }}
                />
              </div>

              {/* Segment 4: Return */}
              <div
                className={`fsw-segment fsw-seg-date ${returnError ? 'seg-error' : ''}`}
                onClick={handleReturnClick}
              >
                {tripType === 'Round Trip' && (returnDate || returnError) ? (
                  <>
                    <span className="fsw-seg-label">
                      Return {returnError && <span className="fsw-err-msg">• Select</span>}
                    </span>
                    <span className="fsw-seg-value">
                      {returnDate ? formatShortDate(returnDate) : 'Select date'}
                    </span>
                  </>
                ) : (
                  <span className="fsw-seg-placeholder">Return</span>
                )}
                <input
                  ref={returnInputRef}
                  type="date"
                  min={departDate || todayStr}
                  value={tripType === 'Round Trip' ? returnDate : ''}
                  aria-label="Return Date"
                  className="fsw-hidden-date"
                  onChange={(e) => {
                    if (tripType === 'One Way') setTripType('Round Trip');
                    setReturnDate(e.target.value);
                    if (e.target.value) setReturnError(false);
                  }}
                />
              </div>

              {/* Segment 5: Travellers & Class */}
              <div
                className="fsw-segment fsw-seg-travellers"
                onClick={() => {
                  setTravellersConfigured(true);
                  setActiveField(activeField === 'travellers' ? null : 'travellers');
                }}
              >
                {travellersConfigured ? (
                  <>
                    <span className="fsw-seg-label">Travellers &amp; Class</span>
                    <span className="fsw-seg-value">{travellersSummary}</span>
                  </>
                ) : (
                  <span className="fsw-seg-placeholder">Travellers &amp; Class</span>
                )}

                {activeField === 'travellers' && (
                  <div
                    className="fsw-popover-menu fsw-travellers-popover"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="fsw-pax-row">
                      <div>
                        <strong>Adults</strong>
                        <span>12+ yrs</span>
                      </div>
                      <div className="fsw-pax-ctrl">
                        <button
                          type="button"
                          onClick={() => setAdults((v) => Math.max(1, v - 1))}
                          disabled={adults <= 1}
                        >
                          −
                        </button>
                        <span>{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults((v) => Math.min(9, v + 1))}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="fsw-pax-row">
                      <div>
                        <strong>Children</strong>
                        <span>2–12 yrs</span>
                      </div>
                      <div className="fsw-pax-ctrl">
                        <button
                          type="button"
                          onClick={() => setChildren((v) => Math.max(0, v - 1))}
                          disabled={children <= 0}
                        >
                          −
                        </button>
                        <span>{children}</span>
                        <button
                          type="button"
                          onClick={() => setChildren((v) => Math.min(6, v + 1))}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="fsw-pax-row">
                      <div>
                        <strong>Infants</strong>
                        <span>Under 2 yrs</span>
                      </div>
                      <div className="fsw-pax-ctrl">
                        <button
                          type="button"
                          onClick={() => setInfants((v) => Math.max(0, v - 1))}
                          disabled={infants <= 0}
                        >
                          −
                        </button>
                        <span>{infants}</span>
                        <button
                          type="button"
                          onClick={() => setInfants((v) => Math.min(adults, v + 1))}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="fsw-cabin-section">
                      <span className="fsw-cabin-title">Cabin Class</span>
                      <div className="fsw-cabin-grid">
                        {CABIN_CLASSES.map((cls) => (
                          <button
                            key={cls}
                            type="button"
                            className={`fsw-cabin-pill ${cabinClass === cls ? 'active' : ''}`}
                            onClick={() => setCabinClass(cls)}
                          >
                            {cls}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="fsw-popover-done"
                      onClick={() => setActiveField(null)}
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Segment 6: Search > Button */}
              <button type="submit" className="fsw-search-btn">
                <span>Search</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </form>

          {/* 3. Special Fares (Optional) Row */}
          <div className="fsw-special-fares-row">
            <span className="fsw-sf-heading">
              <strong>Special Fares</strong> <span className="fsw-sf-opt">(Optional) :</span>
            </span>
            <div className="fsw-sf-pills">
              {SPECIAL_FARES.map((fare) => (
                <button
                  key={fare}
                  type="button"
                  className={`fsw-sf-pill ${specialFare === fare ? 'active' : ''}`}
                  onClick={() => setSpecialFare(specialFare === fare ? '' : fare)}
                >
                  {fare}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Always opt for Free Cancellation Strip */}
          <div
            className={`fsw-free-cancel-strip ${freeCancellation ? 'checked' : ''}`}
            onClick={() => setFreeCancellation(!freeCancellation)}
          >
            <div className="fsw-fc-left">
              <input
                type="checkbox"
                checked={freeCancellation}
                onChange={(e) => setFreeCancellation(e.target.checked)}
                onClick={(e) => e.stopPropagation()}
                className="fsw-fc-checkbox"
                aria-label="Always opt for Free Cancellation"
              />
              <span className="fsw-fc-title">Always opt for Free Cancellation</span>

              <div className="fsw-fc-perks">
                <span className="fsw-fc-dot" aria-hidden="true">•</span>
                <span className="fsw-fc-perk">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 7h18v4a2 2 0 1 0 0 4v4H3v-4a2 2 0 1 0 0-4V7z" />
                    <path d="M9 9l6 6M15 9l-6 6" />
                  </svg>
                  <span>&#8377;0 cancellation fee</span>
                </span>

                <span className="fsw-fc-dot" aria-hidden="true">•</span>
                <span className="fsw-fc-perk">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M10 9h4m-4 3h3l-3 4h4" />
                  </svg>
                  <span>No-questions-asked instant refunds</span>
                </span>

                <span className="fsw-fc-dot" aria-hidden="true">•</span>
                <span className="fsw-fc-perk">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 12a8 8 0 0 1 16 0" />
                    <rect x="2" y="12" width="4" height="6" rx="2" />
                    <rect x="18" y="12" width="4" height="6" rx="2" />
                  </svg>
                  <span>Priority customer service</span>
                </span>
              </div>
            </div>

            {/* Right Monochrome Shield Emblem */}
            <div className="fsw-fc-shield" aria-hidden="true">
              <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                <path
                  d="M12 1.5L2 5.8V13.2C2 19.6 6.2 25.1 12 26.8C17.8 25.1 22 19.6 22 13.2V5.8L12 1.5Z"
                  fill="rgba(255, 255, 255, 0.25)"
                  stroke="rgba(255, 255, 255, 0.85)"
                  strokeWidth="1.6"
                />
                <path
                  d="M12 3.2V25C16.7 23.5 20.2 18.8 20.2 13.2V6.9L12 3.2Z"
                  fill="rgba(255, 255, 255, 0.22)"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading Radar Scanner State */}
        {isLoadingFlights && (
          <div className="fsw-loading-scanner-box">
            <div className="fsw-radar-spinner">
              <span className="fsw-radar-sweep"></span>
              <span className="fsw-radar-icon">✈</span>
            </div>
            <h4>Searching real-time airfares...</h4>
            <p>Comparing live seat availability and fares across 25+ global carriers</p>
          </div>
        )}

        {/* Real-time Flight Fare Comparison & Filtration Dashboard */}
        {searchPerformed && !isLoadingFlights && (
          <FlightResultsDashboard
            offers={flightOffers}
            searchCriteria={searchCriteria}
            onResetSearch={() => {
              setSearchPerformed(false);
              setFlightOffers([]);
            }}
          />
        )}
      </div>
    </section>
  );
};

export default FlightSearchWidget;
