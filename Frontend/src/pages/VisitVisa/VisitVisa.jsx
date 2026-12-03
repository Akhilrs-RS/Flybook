import React, { useState } from 'react';
import PageHero from '../../components/Common/PageHero';
import ServiceQuickEnquiry from '../../components/Common/ServiceQuickEnquiry';
import g6Img from '../../assets/g6.png';
import {
  MdOutlineCheckCircle,
  MdOutlinePhone,
  MdPublic,
  MdSpeed,
  MdVerifiedUser
} from 'react-icons/md';
import '../Services/ServiceDetailShared.css';

const VISA_CORRIDORS = [
  {
    id: 'uae',
    title: 'UAE Visit & Tourist Visas (Dubai / Abu Dhabi)',
    shortName: 'UAE (Dubai)',
    flag: '🇦🇪',
    tag: 'EXPRESS E-VISA ISSUANCE',
    summary: '30-Day and 60-Day single or multiple-entry tourist visas for Dubai, Abu Dhabi, Sharjah, and all 7 Emirates.',
    description: 'Whether visiting family, attending business expos, or holidaying in Dubai, Flybook provides rapid UAE e-Visa processing with bundled travel insurance and optional airport meet-and-greet.',
    coverage: [
      '30-Day Single & Multiple Entry Tourist Visas',
      '60-Day Long Stay Visit Visas',
      '5-Year Multiple Entry UAE Tourist Visa guidance',
      'In-country Visa Extension & A2A flight packages'
    ],
    highlights: [
      '100% online paperless e-Visa processing',
      'Bundled UAE-compliant COVID & medical travel insurance',
      'High approval rate with thorough pre-submission check',
      'Express 24-hour urgent processing option available'
    ],
    requirements: [
      'Passport front & last page scan (min. 6 months validity)',
      'Recent passport-size photograph (white background)',
      'Confirmed return ticket & hotel / relative stay details',
      'PAN Card copy (for specific tourist categories)'
    ],
    pipeline: [
      'WhatsApp / Email Document Scan',
      'Immigration Portal Verification',
      'GDRFA / ICP E-Visa Approval',
      'Digital PDF Visa Delivery'
    ],
    turnaround: '24 – 72 Hours'
  },
  {
    id: 'bahrain',
    title: 'Bahrain Visit & Family Tourist Visas',
    shortName: 'Bahrain',
    flag: '🇧🇭',
    tag: 'KINGDOM OF BAHRAIN CORRIDOR',
    summary: '14-Day, 30-Day, and 90-Day single or multiple-entry Bahrain e-Visas processed seamlessly via NPRA coordination.',
    description: 'Bahrain offers quick e-Visa issuance for Indian travelers holding valid GCC, UK, US, or Schengen residency/visas as well as direct visit sponsorships. Our specialists ensure clean financial and return-flight documentation.',
    coverage: [
      '2-Week Single Entry Visit e-Visa',
      '3-Month Multiple Entry Tourist Visa',
      '1-Year Multiple Entry Business / Visitor Visa',
      'Family visit sponsorship documentation alignment'
    ],
    highlights: [
      'Direct NPRA application compliance review',
      'Return ticket & hotel voucher support included',
      'Clear guidance for GCC-resident cross-border visits',
      'Dedicated WhatsApp application status updates'
    ],
    requirements: [
      'Color passport copy (6+ months validity)',
      'Confirmed return air ticket itinerary',
      'Hotel booking or Bahrain host CPR & address copy',
      'Last 3 months stamped bank statement (minimum balance)'
    ],
    pipeline: [
      'Eligibility & Financial Check',
      'NPRA Portal Submission',
      'Authority Review & Clearance',
      'Approved E-Visa Dispatch'
    ],
    turnaround: '3 – 5 Working Days'
  },
  {
    id: 'saudi',
    title: 'Saudi Arabia Tourist, Family & Business Visas',
    shortName: 'Saudi Arabia',
    flag: '🇸🇦',
    tag: 'KINGDOM OF SAUDI ARABIA',
    summary: 'Comprehensive support for Saudi Visit Visas, Family Visit Visas, Umrah coordination, and VFS Tasheer appointments.',
    description: 'Traveling to Riyadh, Jeddah, or Dammam requires strict adherence to Saudi MOFA invitation numbers, Enjaz/Ksavisa portal filings, and VFS Tasheer biometrics. We manage the entire process end-to-end.',
    coverage: [
      '1-Year Multiple Entry Tourist e-Visa (for US/UK/Schengen holders)',
      'Family Visit Visa VFS Tasheer stamping & appointments',
      'Business Visit Visa Chamber-verified invitations',
      'Umrah packages & Nusuk permit coordination'
    ],
    highlights: [
      'Error-free KSA Visa & VFS Tasheer slot booking',
      'Mandatory Saudi medical insurance integration',
      'Seamless link to MEA / Saudi Embassy Document Attestation',
      'Family sponsorship relation proof verification'
    ],
    requirements: [
      'Original Passport (min. 6 months validity, 2 blank pages)',
      'MOFA Invitation Letter / Family Visa Slip (if applicable)',
      '2 white-background recent color photos',
      'Biometric attendance at nearest VFS Tasheer center'
    ],
    pipeline: [
      'Visa Category & Invitation Audit',
      'Portal Filing & Medical Insurance',
      'VFS Tasheer Biometrics / E-Visa',
      'Stamped Passport / Digital Visa'
    ],
    turnaround: '3 – 7 Working Days'
  },
  {
    id: 'australia',
    title: 'Australia Visitor Visa (Subclass 600)',
    shortName: 'Australia',
    flag: '🇦🇺',
    tag: 'TOURIST & FAMILY SPONSORED',
    summary: 'Expert ImmiAccount filing for Australia Subclass 600 Visitor Visas with strong financial, employment & itinerary structuring.',
    description: 'Australian tourist visas rely heavily on well-structured documentation proving genuine temporary stay, financial capacity, and ties to India. Flybook prepares persuasive cover letters, financial summaries, and biometric bookings.',
    coverage: [
      'Subclass 600 Tourist Stream (1-Year / 3-Year validity)',
      'Sponsored Family Stream (visiting relatives in Australia)',
      'Business Visitor Stream for conferences & meetings',
      'VFS Global biometric appointment scheduling'
    ],
    highlights: [
      'Custom-drafted SOP / Travel Cover Letter for high approval',
      'Complete financial & ITR portfolio organization',
      'Day-wise Australian travel itinerary & hotel vouchers',
      'Real-time ImmiAccount tracking until Visa Grant Notice'
    ],
    requirements: [
      'Passport scan + previous travel & visa stamp history',
      'Last 6 months bank statement + 3 years ITR acknowledgments',
      'Employment NOC / Leave approval or Business registration',
      'Invitation letter & VEVO/Passport of Australian host (if visiting family)'
    ],
    pipeline: [
      'Profile & Financial Strength Audit',
      'ImmiAccount Lodgment & Fee Payment',
      'VFS Biometric Enrollment',
      'Visa Grant Notice PDF Issuance'
    ],
    turnaround: '15 – 25 Working Days'
  },
  {
    id: 'worldwide',
    title: 'Schengen, UK, USA, Singapore & Worldwide',
    shortName: 'Worldwide Visas',
    flag: '🌍',
    tag: '50+ GLOBAL DESTINATIONS',
    summary: 'Complete visa filing, VFS/BLS appointments, dummy/verifiable flight & hotel support, and travel insurance worldwide.',
    description: 'Planning an international holiday across Europe, Singapore, Malaysia, Thailand, UK, or the United States? Our visa specialists coordinate application forms, consular interviews, and embassy-compliant documentation.',
    coverage: [
      'Schengen Tourist Visas (France, Switzerland, Italy, Netherlands)',
      'UK Standard Visitor Visa & USA B1/B2 DS-160 support',
      'Singapore, Thailand, Malaysia & Vietnam e-Visas',
      'Schengen-compliant €30,000 Medical Travel Insurance'
    ],
    highlights: [
      'Accurate VFS / BLS / Embassy slot monitoring & booking',
      'Embassy-ready itinerary, flight reservations & hotel vouchers',
      'Mock consular interview preparation for US B1/B2',
      'Multi-country transit visa coordination'
    ],
    requirements: [
      'Original Passport (min. 6 months validity beyond return)',
      'Financial proofs (6-month bank statement & ITRs)',
      'Employer NOC / Business registration / Student Bonafide',
      'Travel Insurance & Confirmed Accommodation Details'
    ],
    pipeline: [
      'Destination Requirement Checklist',
      'Form Filling & Itinerary Packaging',
      'VFS / Embassy Biometric Attendance',
      'Passport Collection & Visa Check'
    ],
    turnaround: '3 – 20 Working Days (By Country)'
  }
];

const VISA_MATRIX = [
  { country: '🇦🇪 UAE (Dubai / Abu Dhabi)', types: '30 / 60 Days Single & Multiple', mode: '100% Online E-Visa', speed: '24 – 72 Hours' },
  { country: '🇧🇭 Bahrain', types: '14 Days / 3 Months / 1 Year', mode: 'NPRA E-Visa Portal', speed: '3 – 5 Working Days' },
  { country: '🇸🇦 Saudi Arabia', types: 'Tourist / Family Visit / Business', mode: 'E-Visa / VFS Tasheer', speed: '3 – 7 Working Days' },
  { country: '🇦🇺 Australia (Subclass 600)', types: 'Tourist & Family Visitor', mode: 'ImmiAccount + VFS Biometrics', speed: '15 – 25 Working Days' },
  { country: '🌍 Schengen / UK / Singapore', types: 'Short-Stay & E-Visas', mode: 'E-Visa / VFS Global', speed: '3 – 20 Working Days' }
];

const VisitVisa = () => {
  const [activeId, setActiveId] = useState('uae');
  const activeCorridor = VISA_CORRIDORS.find((v) => v.id === activeId) || VISA_CORRIDORS[0];

  const scrollToEnquiry = () => {
    const el = document.getElementById('service-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="service-detail-page">
      <PageHero
        subtitle="GLOBAL VISIT & TOURIST VISA SPECIALISTS"
        title="Visit Visa Services"
        tagline="Express visit and tourist visa processing for UAE, Bahrain, Saudi Arabia, Australia, Europe & 50+ global destinations."
        bgImage={g6Img}
        minHeight="56vh"
        align="left"
      />

      {/* Trust Bar */}
      <section className="sd-trust-bar">
        <div className="sd-trust-container">
          <div className="sd-trust-item">
            <MdSpeed className="sd-trust-ico" />
            <div>
              <strong>24–72 Hr UAE Express</strong>
              <span>Paperless tourist & visit e-visas with insurance</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdVerifiedUser className="sd-trust-ico" />
            <div>
              <strong>High Approval Compliance</strong>
              <span>SOPs, itineraries & financial files vetted by specialists</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdPublic className="sd-trust-ico" />
            <div>
              <strong>50+ Global Corridors</strong>
              <span>GCC, Australia, Schengen, UK, USA & Southeast Asia</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Modules */}
      <section className="sd-main-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">COUNTRY VISA GUIDES</span>
            <h2 className="sd-section-title">Select Your Destination Corridor</h2>
            <p className="sd-section-desc">
              Review required documents, biometric rules, and realistic turnaround times before lodging your visa application.
            </p>
          </div>

          <div className="sd-tabs-nav">
            {VISA_CORRIDORS.map((corridor) => (
              <button
                key={corridor.id}
                type="button"
                className={`sd-tab-btn ${activeId === corridor.id ? 'active' : ''}`}
                onClick={() => setActiveId(corridor.id)}
              >
                <span className="sd-tab-ico" style={{ fontSize: '22px' }}>{corridor.flag}</span>
                <span className="sd-tab-label">{corridor.shortName}</span>
              </button>
            ))}
          </div>

          <div className="sd-detail-card">
            <div className="sd-detail-header">
              <div className="sd-detail-title-group">
                <div className="sd-detail-icon-box" style={{ fontSize: '30px' }}>{activeCorridor.flag}</div>
                <div>
                  <span className="sd-detail-tag">{activeCorridor.tag}</span>
                  <h3 className="sd-detail-title">{activeCorridor.title}</h3>
                  <p className="sd-detail-summary">{activeCorridor.summary}</p>
                </div>
              </div>
              <div className="sd-turnaround-badge">
                <span>Processing Time</span>
                <strong>{activeCorridor.turnaround}</strong>
              </div>
            </div>

            <p className="sd-detail-desc">{activeCorridor.description}</p>

            <div className="sd-info-grid">
              <div className="sd-info-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Visa Categories</h4>
                <ul className="sd-info-list">
                  {activeCorridor.coverage.map((c, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-info-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Flybook Advantage</h4>
                <ul className="sd-info-list">
                  {activeCorridor.highlights.map((h, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-info-col highlight-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Document Checklist</h4>
                <ul className="sd-info-list">
                  {activeCorridor.requirements.map((r, idx) => (
                    <li key={idx}>
                      <MdOutlineCheckCircle className="sd-list-ico green" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sd-pipeline-box">
              <h4 className="sd-pipeline-heading">Visa Approval Pathway</h4>
              <div className="sd-pipeline-steps">
                {activeCorridor.pipeline.map((step, idx) => (
                  <div key={idx} className="sd-pipe-step">
                    <div className="sd-pipe-num">0{idx + 1}</div>
                    <div className="sd-pipe-text">{step}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sd-card-cta-row">
              <button type="button" className="sd-card-cta-btn" onClick={scrollToEnquiry}>
                Apply for {activeCorridor.shortName} Visa &rarr;
              </button>
              <a href="tel:+919865232346" className="sd-card-phone-btn">
                <MdOutlinePhone /> Speak with Visa Specialist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Matrix Table */}
      <section className="sd-matrix-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">AT A GLANCE</span>
            <h2 className="sd-section-title">Visit Visa Processing Matrix</h2>
          </div>

          <div className="sd-matrix-table-wrap">
            <table className="sd-matrix-table">
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Visa Durations / Types</th>
                  <th>Submission Mode</th>
                  <th>Turnaround</th>
                </tr>
              </thead>
              <tbody>
                {VISA_MATRIX.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row.country}</strong></td>
                    <td>{row.types}</td>
                    <td>{row.mode}</td>
                    <td><span className="sd-speed-pill">{row.speed}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quick Enquiry */}
      <ServiceQuickEnquiry
        serviceName="Visit Visa"
        heading="Start Your Visit Visa Application"
        subheading="Tell us your target destination and travel timeline. Our visa experts will share an exact checklist, fee breakdown, and start your filing immediately."
        perks={[
          'Express 24–72 hr Dubai & UAE tourist e-visas',
          'Bahrain, Saudi Arabia & Australia end-to-end filing',
          'Embassy-compliant flight itinerary & hotel vouchers',
          'Approved travel insurance bundled seamlessly'
        ]}
        selectLabel="Destination Country"
        options={[
          'UAE (Dubai / Abu Dhabi)',
          'Bahrain',
          'Saudi Arabia',
          'Australia (Subclass 600)',
          'Schengen / Europe',
          'UK / USA / Singapore / Other'
        ]}
        destinationLabel="Duration & Visa Type"
        destinationPlaceholder="e.g. 30 Days Tourist, Family Visit, Multiple Entry"
      />
    </div>
  );
};

export default VisitVisa;
