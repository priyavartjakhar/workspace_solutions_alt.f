import React, { useState } from 'react';
import './workspace_css/HeroSection.css';

const HeroSection = () => {
  const [form, setForm] = useState({
    need: '',
    seats: '',
    city: '',
    name: '',
    phone: '',
    company: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelect = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('Form Submitted:', form);
      setIsSubmitting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 2000);
  };

  return (
    <div className="wps-hero-wrapper">
      <section className="wps-hero-section">
        <div className="wps-hero-flex">
          <div className="wps-hero-content">
            <h1>
              Office solutions <br /> that grow with your business
            </h1>
            <p className="wps-subtitle">
              From dedicated cabins to compliance-ready virtual offices to pay-as-you-go access.
              Choose what works now and scale without switching providers.
            </p>
          </div>

          <div className="wps-quick-form-box">
            <h3>Find what suits your business</h3>
            <p className="wps-subtitle">
              Answer a few quick questions and we’ll show you tailored workspace options.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="wps-form-group">
                <label>I need:</label>
                <div className="wps-options">
                  {['Private office', 'Virtual office', 'alt.f access'].map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      className={form.need === opt ? 'selected' : ''}
                      onClick={() => handleSelect('need', opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wps-form-group">
                <label>Number of seats:</label>
                <div className="wps-options">
                  {['4', '6', '10', '15+'].map((seat) => (
                    <button
                      type="button"
                      key={seat}
                      className={form.seats === seat ? 'selected' : ''}
                      onClick={() => handleSelect('seats', seat)}
                    >
                      {seat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wps-form-group">
                <label>City:</label>
                <div className="wps-options">
                  {['Gurgaon', 'Delhi', 'Noida', 'Hyderabad'].map((city) => (
                    <button
                      type="button"
                      key={city}
                      className={form.city === city ? 'selected' : ''}
                      onClick={() => handleSelect('city', city)}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wps-form-group wps-double-input">
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="wps-form-group">
                <input
                  name="company"
                  type="text"
                  placeholder="Company (Optional)"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="wps-submit-button">
                {isSubmitting ? <div className="wps-spinner"></div> : 'Submit'}
              </button>
            </form>
          </div>
        </div>

        {showToast && (
          <div className="wps-success-toast">Form submitted successfully!</div>
        )}
      </section>
    </div>
  );
};

export default HeroSection;