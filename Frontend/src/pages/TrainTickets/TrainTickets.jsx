import React, { useState } from 'react';
import PageHero from '../../components/Common/PageHero';
import ServiceQuickEnquiry from '../../components/Common/ServiceQuickEnquiry';
import t1Img from '../../assets/t1.jpg';
import {
  MdTrain,
  MdFlashOn,
  MdDirectionsTransit,
  MdLandscape,
  MdOutlineCheckCircle,
  MdOutlinePhone,
  MdVerifiedUser,
  MdSpeed,
  MdSupportAgent
} from 'react-icons/md';
import '../Services/ServiceDetailShared.css';

const RAIL_SERVICES = [
  {
    id: 'irctc',
    title: 'IRCTC Confirmed Berth & Express Rail',
    shortName: 'Confirmed Rail',
    icon: <MdTrain />,
    tag: 'DOMESTIC RAIL RESERVATIONS',
    summary: 'Seamless ticket bookings across Sleeper, 3A, 2A, 1A First AC, and Executive Chair Car with strategic berth optimization.',
    description: 'Skip waitlist anxiety with Flybook’s dedicated rail ticketing desk. We coordinate general quota openings 60 days ahead, senior citizen lower-berth preferences, and connecting train itineraries across Indian Railways.',
    coverage: [
      'First Class AC (1A) & Two-Tier AC (2A) suites',
      'Three-Tier AC (3A) & 3E Economy reservations',
      'Rajdhani, Duronto & Superfast Express trains',
      'Group & family side-by-side berth allocation',
      'Foreign Tourist Quota (FTQ) reservations'
    ],
    highlights: [
      'Instant digital PNR & coach confirmation alerts',
      'Live waitlist probability & alternate route advice',
      'Transparent cancellations & rapid refund processing',
      'Wheelchair & senior citizen priority berth requests'
    ],
    requirements: [
      'Full passenger names & ages matching Govt ID',
      'Preferred boarding & destination station codes',
      'Travel date & preferred class (1A / 2A / 3A / SL)',
      'ID proof number (Aadhaar, Passport, or PAN)'
    ],
    pipeline: [
      'Route & Quota Availability Check',
      'Berth Preference Optimization',
      'Authorized IRCTC Ticket Issuance',
      'Live PNR & Chart Preparation Alert'
    ],
    turnaround: 'Instant Issuance (Minutes)'
  },
  {
    id: 'tatkal',
    title: 'Tatkal & Premium Tatkal Express',
    shortName: 'Tatkal Express',
    icon: <MdFlashOn />,
    tag: 'URGENT NEXT-DAY DEPARTURES',
    summary: 'High-priority booking execution right at 10:00 AM (AC) and 11:00 AM (Non-AC) Tatkal windows for urgent travel.',
    description: 'When emergency travel requires guaranteed next-day rail departure, timing and accuracy are everything. Our ticketing specialists prepare verified passenger manifests in advance to secure confirmed Tatkal seats within seconds of window opening.',
    coverage: [
      'AC Tatkal window execution (10:00 AM daily)',
      'Sleeper Tatkal window execution (11:00 AM daily)',
      'Premium Tatkal dynamic-fare confirmed seats',
      'Emergency family & medical rail mobilization'
    ],
    highlights: [
      'Pre-staged passenger lists for sub-minute booking',
      'Automatic fallback to nearby alternate stations',
      'Instant WhatsApp & email PNR ticket delivery',
      'Dedicated escalation desk for last-minute changes'
    ],
    requirements: [
      'Passenger details shared at least 2 hours prior',
      'Valid original Govt ID required during train journey',
      'Alternate train or class flexibility authorization',
      'Advance booking deposit for immediate checkout'
    ],
    pipeline: [
      'Pre-Window Manifest Preparation',
      '10:00 AM / 11:00 AM Window Execution',
      'Instant Confirmed Seat Lock',
      'Immediate Digital Ticket Dispatch'
    ],
    turnaround: 'Same-Day Tatkal Window'
  },
  {
    id: 'vande-bharat',
    title: 'Vande Bharat & Shatabdi Executive',
    shortName: 'Vande Bharat',
    icon: <MdDirectionsTransit />,
    tag: 'SEMI-HIGH-SPEED CORRIDORS',
    summary: 'Executive Chair Car (EC) and AC Chair Car (CC) bookings across India’s flagship high-speed day trains.',
    description: 'Ideal for corporate executives and same-day intercity travelers. Enjoy reclining 180-degree rotating seats, onboard gourmet catering options, and punctual daytime schedules across major metros.',
    coverage: [
      'Vande Bharat Express (EC & CC classes)',
      'Tejas Express & Gatimaan Express',
      'Shatabdi & Jan Shatabdi daytime routes',
      'Double Decker AC intercity corridors'
    ],
    highlights: [
      'Window-seat & forward-facing seat prioritization',
      'Vegetarian / Non-vegetarian onboard meal selection',
      'Corporate GST-compliant invoicing for business travel',
      'Station pick-up & drop chauffeur add-on'
    ],
    requirements: [
      'Passenger name, age & gender',
      'Meal preference (Veg / Non-Veg / No Food)',
      'Company GSTIN (optional for business invoices)'
    ],
    pipeline: [
      'Corridor & Schedule Selection',
      'Executive Seat & Meal Mapping',
      'Direct E-Ticket Confirmation',
      'Optional Airport/Station Transfer'
    ],
    turnaround: 'Instant E-Ticket'
  },
  {
    id: 'scenic-intl',
    title: 'International & Luxury Heritage Rail',
    shortName: 'Luxury & Global Rail',
    icon: <MdLandscape />,
    tag: 'SWISS ALPS, EURAIL & HERITAGE',
    summary: 'Curated bookings for Glacier Express, Eurostar, Shinkansen Bullet Trains, and Indian luxury rail journeys.',
    description: 'Transform rail travel into the centerpiece of your holiday. From panoramic Excellence Class seats across the Swiss Landwasser Viaduct to Japan’s JR Shinkansen and India’s Maharajas’ Express, we handle passes, seat reservations, and luggage transfers.',
    coverage: [
      'Swiss Travel Pass & Glacier Express Excellence Class',
      'Eurail Global Pass & Eurostar London–Paris',
      'Japan Rail (JR) Pass & Shinkansen Green Car',
      'Maharajas’ Express, Palace on Wheels & Deccan Odyssey'
    ],
    highlights: [
      'Mandatory European point-to-point seat reservations',
      'Multi-country rail pass optimization vs. single tickets',
      'Station-to-hotel porterage & private transfers',
      'Seamless synchronization with flight arrivals'
    ],
    requirements: [
      'Passport details matching international rail pass',
      'Exact city pairs & travel date flexibility',
      'Seating class (1st / Excellence / Green Car)'
    ],
    pipeline: [
      'Pass vs. Point-to-Point Fare Audit',
      'Panoramic Car Seat Reservation',
      'Mobile / Printed Pass Issuance',
      'On-Trip Schedule Concierge'
    ],
    turnaround: '2 – 24 Hours Confirmation'
  }
];

const RAIL_MATRIX = [
  { service: 'General IRCTC Rail', classes: '1A, 2A, 3A, 3E, SL', window: 'Up to 60 Days Prior', bestFor: 'Planned family vacations & leisure trips' },
  { service: 'Tatkal / Premium Tatkal', classes: '2A, 3A, CC, SL', window: '1 Day Prior (10 / 11 AM)', bestFor: 'Urgent business & emergency travel' },
  { service: 'Vande Bharat / Shatabdi', classes: 'Executive (EC) & Chair (CC)', window: 'Up to 60 Days Prior', bestFor: 'Same-day business & intercity corridors' },
  { service: 'Swiss / Eurail / Shinkansen', classes: '1st, Excellence, Green Car', window: 'Up to 6 Months Prior', bestFor: 'International luxury scenic itineraries' }
];

const TrainTickets = () => {
  const [activeId, setActiveId] = useState('irctc');
  const activeService = RAIL_SERVICES.find((s) => s.id === activeId) || RAIL_SERVICES[0];

  const scrollToEnquiry = () => {
    const el = document.getElementById('service-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="service-detail-page">
      <PageHero
        subtitle="RAIL RESERVATION & CONCIERGE"
        title="Train Tickets & Scenic Rail"
        tagline="Confirmed domestic berths, priority Tatkal execution, Vande Bharat executive seats, and iconic global panoramic trains."
        bgImage={t1Img}
        minHeight="56vh"
        align="left"
      />

      {/* Trust Bar */}
      <section className="sd-trust-bar">
        <div className="sd-trust-container">
          <div className="sd-trust-item">
            <MdSpeed className="sd-trust-ico" />
            <div>
              <strong>Priority Tatkal Execution</strong>
              <span>Pre-staged passenger lists for 10 AM & 11 AM windows</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdVerifiedUser className="sd-trust-ico" />
            <div>
              <strong>Authorized IRCTC & Global Rail</strong>
              <span>100% verified PNRs, GST bills & instant WhatsApp delivery</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdSupportAgent className="sd-trust-ico" />
            <div>
              <strong>24/7 Rail Desk Support</strong>
              <span>Live chart updates, alternate routing & quick cancellations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Modules */}
      <section className="sd-main-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">RAIL TICKETING SOLUTIONS</span>
            <h2 className="sd-section-title">Every Rail Journey Smoothly Reserved</h2>
            <p className="sd-section-desc">
              Select a rail booking category below to explore quota windows, seat classes, and booking prerequisites.
            </p>
          </div>

          <div className="sd-tabs-nav">
            {RAIL_SERVICES.map((srv) => (
              <button
                key={srv.id}
                type="button"
                className={`sd-tab-btn ${activeId === srv.id ? 'active' : ''}`}
                onClick={() => setActiveId(srv.id)}
              >
                <span className="sd-tab-ico">{srv.icon}</span>
                <span className="sd-tab-label">{srv.shortName}</span>
              </button>
            ))}
          </div>

          <div className="sd-detail-card">
            <div className="sd-detail-header">
              <div className="sd-detail-title-group">
                <div className="sd-detail-icon-box">{activeService.icon}</div>
                <div>
                  <span className="sd-detail-tag">{activeService.tag}</span>
                  <h3 className="sd-detail-title">{activeService.title}</h3>
                  <p className="sd-detail-summary">{activeService.summary}</p>
                </div>
              </div>
              <div className="sd-turnaround-badge">
                <span>Booking Speed</span>
                <strong>{activeService.turnaround}</strong>
              </div>
            </div>

            <p className="sd-detail-desc">{activeService.description}</p>

            <div className="sd-info-grid">
              <div className="sd-info-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Classes & Trains Covered</h4>
                <ul className="sd-info-list">
                  {activeService.coverage.map((c, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-info-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Flybook Concierge Advantages</h4>
                <ul className="sd-info-list">
                  {activeService.highlights.map((h, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-info-col highlight-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Details Needed To Book</h4>
                <ul className="sd-info-list">
                  {activeService.requirements.map((r, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico green" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sd-pipeline-box">
              <h4 className="sd-pipeline-heading">Booking Execution Flow</h4>
              <div className="sd-pipeline-steps">
                {activeService.pipeline.map((step, idx) => (
                  <div key={idx} className="sd-pipe-step">
                    <div className="sd-pipe-num">0{idx + 1}</div>
                    <div className="sd-pipe-text">{step}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sd-card-cta-row">
              <button type="button" className="sd-card-cta-btn" onClick={scrollToEnquiry}>
                Book {activeService.shortName} Now &rarr;
              </button>
              <a href="tel:+919865232346" className="sd-card-phone-btn">
                <MdOutlinePhone /> Call Rail Desk: +91 98652 32346
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Matrix Table */}
      <section className="sd-matrix-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">QUOTA & CLASS GUIDE</span>
            <h2 className="sd-section-title">Rail Booking Options At A Glance</h2>
          </div>

          <div className="sd-matrix-table-wrap">
            <table className="sd-matrix-table">
              <thead>
                <tr>
                  <th>Rail Service</th>
                  <th>Available Classes</th>
                  <th>Booking Window</th>
                  <th>Best Suited For</th>
                </tr>
              </thead>
              <tbody>
                {RAIL_MATRIX.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row.service}</strong></td>
                    <td>{row.classes}</td>
                    <td><span className="sd-speed-pill">{row.window}</span></td>
                    <td>{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quick Enquiry */}
      <ServiceQuickEnquiry
        serviceName="Train Tickets"
        heading="Reserve Your Train Seat Today"
        subheading="Share your boarding station, destination, and preferred travel date. Our rail specialists will check live quota availability and confirm your booking."
        perks={[
          'Instant PNR confirmation on WhatsApp & Email',
          'Dedicated 10 AM & 11 AM Tatkal booking support',
          'Full refund guidance on cancelled or rescheduled trains',
          'GST invoices available for corporate train bookings'
        ]}
        selectLabel="Rail Category"
        options={[
          'IRCTC Confirmed Berth (1A/2A/3A/SL)',
          'Tatkal / Premium Tatkal Express',
          'Vande Bharat / Shatabdi Executive',
          'International / Luxury Heritage Rail'
        ]}
        destinationLabel="From → To Stations"
        destinationPlaceholder="e.g. Nagercoil (NCJ) to Chennai (MAS)"
      />
    </div>
  );
};

export default TrainTickets;
