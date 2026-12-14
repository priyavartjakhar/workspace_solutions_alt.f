import React, { useState } from 'react';
import './workspace_css/FinalCTA.css';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

export default function FinalCTA() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 2000);
  };

  return (
    <section className="wps-final-cta">
      <div className="wps-final-cta-form-wrapper">
        <h2 className="wps-final-cta-title">Ready to move or still exploring?</h2>

        <form className="wps-final-cta-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" required />
          <input type="tel" placeholder="Phone" required />
          <input type="text" placeholder="Company" />
          <input type="number" placeholder="Seats" min="1" />

          <select required>
            <option disabled selected>Product interested in</option>
            <option>Team Rooms</option>
            <option>Director Cabins</option>
            <option>Office Suites</option>
            <option>Meeting Rooms</option>
          </select>

          <select required>
            <option disabled selected>Preferred location</option>
            <option>Gurgaon - Sohna Road</option>
            <option>Gurgaon - Golf Course</option>
            <option>Gurgaon - Cyber City</option>
            <option>South Delhi</option>
          </select>

          <div className="wps-final-cta-buttons">
            <button className="wps-submit-btn" type="submit" disabled={isSubmitting}>
              {isSubmitting ? <div className="wps-loader"></div> : 'Submit Enquiry'}
            </button>

            <button
              type="button"
              className="wps-callback-btn"
              onClick={() => window.location.href = 'tel:+919958500568'}
            >
              Schedule a Callback
            </button>
          </div>
        </form>

        <p className="wps-final-cta-note">You will hear from our team within one working hour.</p>

        <div className="wps-final-cta-links">
          <button
            className="wps-cta-white-btn"
            onClick={() => window.open('https://wa.me/919958500568', '_blank')}
          >
            <FaWhatsapp size={20} />
            WhatsApp Now
          </button>

          <button
            className="wps-cta-white-btn"
            onClick={() => window.location.href = 'tel:+919958500568'}
          >
            <FaPhoneAlt size={18} />
            Call Us
          </button>
        </div>
      </div>

      {showToast && <div className="wps-success-toast">Enquiry submitted successfully!</div>}
    </section>
  );
}
