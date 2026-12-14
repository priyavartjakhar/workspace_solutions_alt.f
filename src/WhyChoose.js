import React from 'react';
import './workspace_css/WhyChoose.css';
import { FaLock, FaMoneyBillWave, FaBolt, FaChair, FaDoorClosed, FaMapMarkerAlt } from 'react-icons/fa';

const points = [
  { icon: <FaDoorClosed />, title: 'Private offices only—no hotdesks or chaos' },
  { icon: <FaLock />, title: 'Just a 2-month security deposit' },
  { icon: <FaMoneyBillWave />, title: 'Zero brokerage or platform fees' },
  { icon: <FaBolt />, title: '48-hour onboarding in most cases' },
  { icon: <FaChair />, title: 'Transparent, seat-wise pricing' },
  { icon: <FaMapMarkerAlt />, title: 'In prime business locations' },
];

const whatsappNumber = '919958500568';

const WhyChoose = () => {
  return (
    <section className="wps-why-section">
      <div className="wps-why-container center-align">
        <h2 className="wps-why-heading">
          Built for <span className="wps-highlight-red">businesses</span>, not <span className="wps-highlight-red">trends</span>
        </h2>

        <div className="wps-why-list">
          {points.map((point, index) => (
            <div className="wps-why-item" key={index}>
              <span className="wps-why-icon">{point.icon}</span>
              <h4 className="wps-why-title">{point.title}</h4>
            </div>
          ))}
        </div>

        <div className="wps-why-buttons">
          <a
            href="https://www.altfcoworking.com/coworking-space/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="wps-why-btn">Explore Workspace Prices</button>
          </a>

          <a
            href={`https://wa.me/${whatsappNumber}?text=Hi%2C%20I%20want%20to%20talk%20to%20a%20workspace%20advisor.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="wps-why-btn secondary">Talk to a workspace advisor</button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
