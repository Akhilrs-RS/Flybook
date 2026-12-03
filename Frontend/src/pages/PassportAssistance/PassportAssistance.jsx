import React, { useState } from 'react';
import PageHero from '../../components/Common/PageHero';
import ServiceQuickEnquiry from '../../components/Common/ServiceQuickEnquiry';
import s1Img from '../../assets/s1.jpg';
import {
  MdOutlineBadge,
  MdAutorenew,
  MdBolt,
  MdChildCare,
  MdVerifiedUser,
  MdReportProblem,
  MdOutlineCheckCircle,
  MdOutlinePhone,
  MdAssignmentTurnedIn,
  MdSchedule
} from 'react-icons/md';
import '../Services/ServiceDetailShared.css';

const PASSPORT_SERVICES = [
  {
    id: 'fresh',
    title: 'Fresh Indian Passport Application',
    shortName: 'Fresh Passport',
    icon: <MdOutlineBadge />,
    tag: 'NEW APPLICANTS (ADULT)',
    summary: 'Complete end-to-end preparation, online form filing, fee payment, and nearest PSK/POPSK appointment scheduling.',
    description: 'Applying for your first passport requires accurate documentation matching your Aadhaar, PAN, and educational certificates to avoid police verification delays. Flybook audits every record before booking your biometric slot.',
    coverage: [
      '36-page Ordinary & 60-page Jumbo Passports',
      'ECNR (Emigration Check Not Required) eligibility verification',
      'Nearest PSK / POPSK biometric slot booking',
      'Pre-appointment physical file organization'
    ],
    highlights: [
      'Zero spelling or date-of-birth mismatch errors',
      'Guaranteed earliest available PSK appointment date',
      'Guidance on smooth Police Verification completion',
      'Real-time dispatch & speed-post tracking'
    ],
    requirements: [
      'Aadhaar Card & PAN Card (address & identity)',
      '10th / 12th / Degree certificate (for ECNR status)',
      'Birth Certificate (mandatory for applicants born after 26/01/1989)',
      'Active Bank Passbook or Utility Bill (current address)'
    ],
    pipeline: [
      'Document Pre-Audit & ECNR Check',
      'Passport Seva Portal Filing & Fee',
      'PSK Biometric Appointment Attendance',
      'Police Verification & Dispatch'
    ],
    turnaround: '7 – 15 Working Days (Normal)'
  },
  {
    id: 'renewal',
    title: 'Passport Renewal & Re-Issue',
    shortName: 'Renewal / Re-Issue',
    icon: <MdAutorenew />,
    tag: 'EXPIRING OR FULL PAGES',
    summary: 'Hassle-free renewal for expiring passports (within 1 year of expiry), exhausted booklet pages, or appearance changes.',
    description: 'Many countries require at least 6 months of passport validity prior to visa stamping or boarding. Our specialists handle seamless re-issuance—often eligible for post-police or no-police verification depending on record continuity.',
    coverage: [
      'Validity expired or expiring within 12 months',
      'Exhausted visa booklet pages (upgrade to 60 pages)',
      'Address update, spouse name addition & signature change',
      'Validity extension from ECR to ECNR status'
    ],
    highlights: [
      'Pre-check for Pre- vs. Post-Police Verification eligibility',
      'Address change documentation checklist',
      'Preservation of existing valid long-term foreign visas',
      'Priority slot selection across regional PSK centers'
    ],
    requirements: [
      'Original Old Passport (plus self-attested copies)',
      'Updated Address Proof (if current address changed)',
      'Marriage Certificate (if adding spouse name)',
      '10th / Higher certificate (if upgrading ECR to ECNR)'
    ],
    pipeline: [
      'Old Booklet & Visa Audit',
      'Re-Issue Application & Fee Submission',
      'PSK Verification & Old Stamp Cancellation',
      'New Booklet Delivery via Speed Post'
    ],
    turnaround: '5 – 10 Working Days'
  },
  {
    id: 'tatkal',
    title: 'Tatkal Express Passport Service',
    shortName: 'Tatkal Passport',
    icon: <MdBolt />,
    tag: 'URGENT EXPEDITED PROCESSING',
    summary: 'Priority appointment scheduling and Annexure compliance for urgent international travel, employment, or medical needs.',
    description: 'Under the Tatkal scheme, passports are typically dispatched within 1–3 working days after successful PSK biometric verification, with police verification conducted post-issuance. Strict 3-document identity criteria apply—we verify everything beforehand.',
    coverage: [
      'Priority Tatkal PSK appointment slot locking',
      'Fresh & Re-issue Tatkal applications',
      'Three-ID compliance verification (Passport Seva rule)',
      'Annexure F / Verification Certificate guidance if needed'
    ],
    highlights: [
      'Strict pre-verification to avoid Tatkal rejection at counter',
      '1–3 business days post-appointment dispatch timeline',
      'Urgent airline & visa coordination alignment',
      'Dedicated advisor support until booklet delivery'
    ],
    requirements: [
      'Any 3 approved Govt IDs (Aadhaar, PAN, Voter ID, Driving License)',
      'Existing Passport (for Tatkal renewal cases)',
      'Urgency proof / travel itinerary (if applicable)',
      'Clear matching birth date & parent names across all IDs'
    ],
    pipeline: [
      'Strict 3-Document Tatkal Audit',
      'Priority Tatkal Slot Reservation',
      'Fast-Track PSK Biometric Approval',
      'Express Dispatch (1–3 Working Days)'
    ],
    turnaround: '1 – 3 Working Days (Post-PSK)'
  },
  {
    id: 'minor',
    title: 'Minor & Student Passports',
    shortName: 'Minor & Student',
    icon: <MdChildCare />,
    tag: 'CHILDREN UNDER 18 YEARS',
    summary: 'Specialized filing for newborns, school students, and minors including Annexure D parental consent preparation.',
    description: 'Minor passports require careful preparation of Annexure D (signed by both parents) or Annexure C (single parent / overseas guardian scenarios). We ensure smooth family appointments so children can travel seamlessly.',
    coverage: [
      'Newborn & infant fresh passport applications',
      '5-year or age-18 validity minor renewals',
      'Annexure D / Annexure C notarized declarations',
      'Single-parent & NRI parent attestation coordination'
    ],
    highlights: [
      'Accurate Annexure D / C drafting & review',
      'Linked parent appointment slot synchronization',
      'School ID & birth certificate matching review',
      'Student overseas admission priority scheduling'
    ],
    requirements: [
      'Child’s Municipal Birth Certificate',
      'Both parents’ original valid Passports & Aadhaar',
      'Signed Annexure D declaration by both parents',
      'Recent white-background photographs (for infants under 4)'
    ],
    pipeline: [
      'Parent Passport & Birth Record Check',
      'Annexure D/C Preparation',
      'PSK Biometric & Parent Attendance',
      'Direct Booklet Delivery'
    ],
    turnaround: '5 – 10 Working Days'
  },
  {
    id: 'pcc',
    title: 'Police Clearance Certificate (PCC)',
    shortName: 'PCC Services',
    icon: <MdVerifiedUser />,
    tag: 'EMPLOYMENT & MIGRATION',
    summary: 'Official PCC issuance through Passport Seva Kendras for Gulf work visas, Canada/Australia PR, and overseas residency.',
    description: 'A Police Clearance Certificate is mandatory when applying for residential status, employment permits, or long-term visas in countries such as UAE, Saudi Arabia, Kuwait, Qatar, Canada, and Australia.',
    coverage: [
      'PSK / Regional Passport Office PCC booking',
      'PCC for Employment Visas (GCC & Europe)',
      'PCC for Immigration / Permanent Residency (PR)',
      'Embassy & MEA Apostille follow-up on PCC if required'
    ],
    highlights: [
      'Correct destination country purpose mapping',
      'Coordination with local police verification unit',
      'Fast scheduling at nearest PSK / POPSK',
      'Seamless handover to Attestation team if MOFA/MEA required'
    ],
    requirements: [
      'Original Valid Passport (min. 6 months validity)',
      'Current Address Proof matching passport or recent utility bill',
      'Employment / Visa sponsorship offer letter (where applicable)'
    ],
    pipeline: [
      'Purpose & Country Filing',
      'PSK Biometric & Document Check',
      'Local Police Station Verification',
      'PCC Collection / Dispatch'
    ],
    turnaround: '7 – 18 Working Days'
  },
  {
    id: 'lost-correction',
    title: 'Lost, Damaged & Correction Re-Issue',
    shortName: 'Lost / Corrections',
    icon: <MdReportProblem />,
    tag: 'FIR, ANNEXURE F & UPDATES',
    summary: 'Expert assistance for lost or water-damaged booklets, name spelling corrections, and date/place of birth updates.',
    description: 'Replacing a lost or damaged passport involves mandatory police FIR/e-lost reports and Annexure F declarations. Similarly, rectifying clerical errors requires Gazette notifications or court affidavits—handled seamlessly by our team.',
    coverage: [
      'Lost or stolen passport replacement with Police FIR',
      'Damaged booklet re-issuance (torn / water damage)',
      'Name change post-marriage or Gazette notification',
      'Parent name or spouse deletion updates'
    ],
    highlights: [
      'Annexure F & lost/damaged affidavit drafting',
      'Police e-Lost report & Non-Traceable guidance',
      'Gazette & newspaper ad requirements review',
      'End-to-end RPO / PSK representation guidance'
    ],
    requirements: [
      'Police Lost Report / FIR copy (for lost booklets)',
      'Damaged physical booklet (for damaged cases)',
      'Photocopy of lost passport (if available) + IDs',
      'Annexure F signed declaration'
    ],
    pipeline: [
      'Case Assessment & Affidavit Drafting',
      'FIR / Gazette Documentation Alignment',
      'PSK Personal Appearance Filing',
      'Police Verification & Fresh Booklet'
    ],
    turnaround: '10 – 20 Working Days'
  }
];

const PASSPORT_MATRIX = [
  { service: 'Fresh Passport (Normal)', timeline: '7 – 15 Working Days', policeCheck: 'Pre / Post Verification', bestFor: 'First-time adult & student travelers' },
  { service: 'Passport Renewal', timeline: '5 – 10 Working Days', policeCheck: 'Often Exempt (same address)', bestFor: 'Expiring validity (<1 yr) or full pages' },
  { service: 'Tatkal Express', timeline: '1 – 3 Working Days', policeCheck: 'Post-Issuance Verification', bestFor: 'Urgent flights, visas & medical emergencies' },
  { service: 'Police Clearance (PCC)', timeline: '7 – 18 Working Days', policeCheck: 'Mandatory Local Police', bestFor: 'GCC work permits, PR & long-stay visas' }
];

const PassportAssistance = () => {
  const [activeId, setActiveId] = useState('fresh');
  const activeService = PASSPORT_SERVICES.find((s) => s.id === activeId) || PASSPORT_SERVICES[0];

  const scrollToEnquiry = () => {
    const el = document.getElementById('service-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="service-detail-page">
      <PageHero
        subtitle="DOCUMENTATION & PASSPORT CONCIERGE"
        title="Passport Assistance Services"
        tagline="Error-free fresh applications, renewals, Tatkal PSK appointments, minor passports, and Police Clearance Certificates (PCC)."
        bgImage={s1Img}
        minHeight="56vh"
        align="left"
      />

      {/* Trust Bar */}
      <section className="sd-trust-bar">
        <div className="sd-trust-container">
          <div className="sd-trust-item">
            <MdAssignmentTurnedIn className="sd-trust-ico" />
            <div>
              <strong>Zero-Error Pre-Audit</strong>
              <span>Every ID & address detail verified before PSK visit</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdSchedule className="sd-trust-ico" />
            <div>
              <strong>Earliest PSK Slot Booking</strong>
              <span>Fast Normal & Tatkal appointment scheduling</span>
            </div>
          </div>
          <div className="sd-trust-item">
            <MdVerifiedUser className="sd-trust-ico" />
            <div>
              <strong>End-to-End Guidance</strong>
              <span>From application filing to smooth Police Verification</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Modules */}
      <section className="sd-main-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">PASSPORT CONCIERGE DESK</span>
            <h2 className="sd-section-title">Select Your Passport Requirement</h2>
            <p className="sd-section-desc">
              Explore tailored documentation checklists, Tatkal eligibility rules, and processing timelines for every passport need.
            </p>
          </div>

          <div className="sd-tabs-nav">
            {PASSPORT_SERVICES.map((srv) => (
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
                <span>Typical Timeline</span>
                <strong>{activeService.turnaround}</strong>
              </div>
            </div>

            <p className="sd-detail-desc">{activeService.description}</p>

            <div className="sd-info-grid">
              <div className="sd-info-col">
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Services Covered</h4>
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
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> How Flybook Helps</h4>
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
                <h4 className="sd-info-title"><span className="sd-bullet">✦</span> Required Documents</h4>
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
              <h4 className="sd-pipeline-heading">Step-by-Step Passport Process</h4>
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
                Start {activeService.shortName} Application &rarr;
              </button>
              <a href="tel:+919865232346" className="sd-card-phone-btn">
                <MdOutlinePhone /> Speak to Documentation Officer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Matrix Table */}
      <section className="sd-matrix-section">
        <div className="sd-container">
          <div className="sd-section-header">
            <span className="sd-eyebrow">TIMELINE & VERIFICATION OVERVIEW</span>
            <h2 className="sd-section-title">Passport Processing At A Glance</h2>
          </div>

          <div className="sd-matrix-table-wrap">
            <table className="sd-matrix-table">
              <thead>
                <tr>
                  <th>Application Type</th>
                  <th>Estimated Timeline</th>
                  <th>Police Verification</th>
                  <th>Recommended For</th>
                </tr>
              </thead>
              <tbody>
                {PASSPORT_MATRIX.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row.service}</strong></td>
                    <td><span className="sd-speed-pill">{row.timeline}</span></td>
                    <td>{row.policeCheck}</td>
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
        serviceName="Passport Assistance"
        heading="Book Your Passport Consultation"
        subheading="Avoid counter rejections and appointment delays. Our passport specialists prepare your complete application and book your nearest PSK / POPSK slot."
        perks={[
          'Pre-verification of Aadhaar, PAN & DOB records',
          'Tatkal 3-document compliance verification',
          'Annexure D / C / F drafting assistance',
          'Dedicated support across Kerala & Tamil Nadu PSK centers'
        ]}
        selectLabel="Application Category"
        options={[
          'Fresh Passport Application',
          'Passport Renewal / Re-Issue',
          'Tatkal Express Passport',
          'Minor / Infant Passport',
          'Police Clearance Certificate (PCC)',
          'Lost / Damaged / Name Correction'
        ]}
        destinationLabel="City / Nearest PSK"
        destinationPlaceholder="e.g. Nagercoil, Trivandrum, Kochi, Chennai"
      />
    </div>
  );
};

export default PassportAssistance;
