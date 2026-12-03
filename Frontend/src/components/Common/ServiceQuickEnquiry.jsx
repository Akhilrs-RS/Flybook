import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineCheckCircle, MdOutlineArrowBack } from 'react-icons/md';
import { enquiryService } from '../../services/enquiryService';

const ServiceQuickEnquiry = ({
  serviceName,
  heading,
  subheading,
  perks = [],
  selectLabel = 'Service Option',
  options = [],
  destinationLabel = 'Destination / Route',
  destinationPlaceholder = 'Enter destination or route details'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedOption: options[0] || serviceName,
    destination: '',
    travelDate: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    enquiryService.addEnquiry({
      name: formData.name,
      email: formData.email,
      countryCode: '+91',
      phone: formData.phone,
      service: `${serviceName} - ${formData.selectedOption}`,
      destination: formData.destination || formData.selectedOption,
      travelDate: formData.travelDate,
      message: formData.message
    });
    setSubmitted(true);
  };

  return (
    <section className="sd-enquiry-section" id="service-enquiry">
      <div className="sd-container">
        <div className="sd-enquiry-wrapper">
          <div className="sd-enquiry-info">
            <span className="sd-eyebrow">DIRECT CONCIERGE DESK</span>
            <h3>{heading}</h3>
            <p>{subheading}</p>
            {perks.length > 0 && (
              <ul className="sd-enquiry-perks">
                {perks.map((perk, idx) => (
                  <li key={idx}>
                    <MdOutlineCheckCircle className="sd-list-ico green" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/services" className="sd-enquiry-back-link">
              <MdOutlineArrowBack /> Back to All Services
            </Link>
          </div>

          <div>
            {submitted ? (
              <div className="sd-success-box">
                <h4>Request Submitted Successfully</h4>
                <p>
                  Our dedicated {serviceName} specialist has received your request and will contact you shortly.
                </p>
                <button
                  type="button"
                  className="sd-reset-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      selectedOption: options[0] || serviceName,
                      destination: '',
                      travelDate: '',
                      message: ''
                    });
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form className="sd-enquiry-form" onSubmit={handleSubmit}>
                <div className="sd-form-row">
                  <div className="sd-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="sd-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="sd-form-row">
                  <div className="sd-field">
                    <label>Mobile / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="sd-field">
                    <label>{selectLabel}</label>
                    <select
                      value={formData.selectedOption}
                      onChange={(e) => setFormData({ ...formData, selectedOption: e.target.value })}
                    >
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="sd-form-row">
                  <div className="sd-field">
                    <label>{destinationLabel}</label>
                    <input
                      type="text"
                      placeholder={destinationPlaceholder}
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    />
                  </div>
                  <div className="sd-field">
                    <label>Preferred Date</label>
                    <input
                      type="text"
                      placeholder="dd/mm/yyyy"
                      value={formData.travelDate}
                      onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="sd-field">
                  <label>Additional Notes</label>
                  <textarea
                    rows="3"
                    placeholder="Passenger count, urgency, or special preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="sd-submit-btn">
                  Request {serviceName} Assistance &rarr;
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceQuickEnquiry;
