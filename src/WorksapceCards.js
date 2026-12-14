import React from 'react';
import './workspace_css/WorkspaceCards.css';

// 🖼️ Local image imports
import teamRoom from './assets/images/IMG_5011.avif';
import directorCabin from './assets/images/6.avif';
import officeSuite from './assets/images/IMG_5535.avif';
import businessAddress from './assets/images/IMG_5841.avif';
import gstPlan from './assets/images/PXL_20240807_054828272.avif';
import registrationPlan from './assets/images/Sector 58 new edit.avif';
import dayPass from './assets/images/f644.avif';
import meetingRoom from './assets/images/IMG_5636.avif';

const data = [
  {
    category: "Private Office",
    cards: [
      {
        title: "Team Rooms",
        subtitle: "Starts at 4 seats",
        price: "₹6,500/seat",
        note: "*exclusive of GST",
        image: teamRoom,
        description: "A private and collaborative space for growing teams to work together productively.",
        link: "https://www.altfcoworking.com/workspace-solutions/private-office/team-rooms/"
      },
      {
        title: "Director Cabins",
        subtitle: "1 table + 3 chairs",
        price: "₹26,000/month",
        note: "*exclusive of GST",
        image: directorCabin,
        description: "Premium cabins designed for senior leadership, offering both privacy and comfort.",
        link: "https://www.altfcoworking.com/workspace-solutions/private-office/director-cabins/"
      },
      {
        title: "Office Suites",
        subtitle: "Director’s Cabin + Connected Team Room",
        price: "₹6,500/seat",
        note: "*exclusive of GST",
        image: officeSuite,
        description: "Integrated office space combining leadership cabin with team seating for seamless coordination.",
        link: "https://www.altfcoworking.com/workspace-solutions/private-office/office-suites/"
      },
    ],
  },
  {
    category: "Virtual Office",
    cards: [
      {
        title: "Business Address Plan",
        subtitle: "",
        price: "₹8,500/year",
        note: "*exclusive of GST",
        image: businessAddress,
        description: "Get a premium business address for mail handling and professional presence without a physical office.",
        link: "https://www.altfcoworking.com/workspace-solutions/virtual-office/business-address-plan/"
      },
      {
        title: "GST Registration Plan",
        subtitle: "",
        price: "₹15,000/year",
        note: "*exclusive of GST",
        image: gstPlan,
        description: "Use our address for your company’s GST registration – ideal for startups and freelancers.",
        link: "https://www.altfcoworking.com/workspace-solutions/virtual-office/gst-registration-plan/"
      },
      {
        title: "Business Registration Plan",
        subtitle: "",
        price: "₹20,000/year",
        note: "*exclusive of GST",
        image: registrationPlan,
        description: "Register your business using our commercial address – legally compliant and hassle-free.",
        link: "https://www.altfcoworking.com/workspace-solutions/virtual-office/business-registration-plan/"
      },
    ],
  },
  {
    category: "alt.f access",
    cards: [
      {
        title: "Day Pass Bundles",
        subtitle: "",
        price: "₹500/seat",
        note: "*exclusive of GST",
        image: dayPass,
        description: "Flexible access to coworking spaces across our locations for a productive day of work.",
        link: "https://www.altfcoworking.com/workspace-solutions/flexible-office/day-pass/"
      },
      {
        title: "Meeting Rooms",
        subtitle: "",
        price: "₹100/seat/hour",
        note: "*exclusive of GST",
        image: meetingRoom,
        description: "Professional and well-equipped meeting rooms for your client meets and team discussions.",
        link: "https://www.altfcoworking.com/workspace-solutions/flexible-office/meeting-rooms/"
      },
    ],
  },
];

const WorkspaceCards = () => {
  return (
    <div className="wps-workspace-section">
      {data.map((section, index) => (
        <div
          key={index}
          className={`wps-workspace-category-box ${
            section.category === 'Virtual Office' ? 'wps-virtual-office-bg' : ''
          }`}
        >
          <div className="wps-workspace-category">
            <h2 className="wps-workspace-category-title">{section.category}</h2>
            <div
              className={`wps-workspace-card-container ${
                section.category === 'alt.f access' ? 'wps-flexible' : ''
              }`}
            >
              {section.cards.map((card, idx) => (
                <a
                  key={idx}
                  href={card.link}
                  className="wps-workspace-card-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="wps-workspace-card">
                    <div className="wps-workspace-card-image">
                      <img src={card.image} alt={card.title} className="wps-workspace-card-img" />
                    </div>
                    <div className="wps-workspace-card-content">
                      <div className="wps-workspace-card-title">{card.title}</div>
                      {card.subtitle && (
                        <div className="wps-workspace-card-subtitle">{card.subtitle}</div>
                      )}
                      <p className="wps-workspace-card-description">{card.description}</p>
                      <div className="wps-workspace-card-note">{card.note}</div>
                      <div className="wps-workspace-card-bottom">
                        <div className="wps-workspace-card-price-button">
                          {card.price}<sup>*</sup>
                        </div>
                        <button className="wps-workspace-card-know-more">Know More</button>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkspaceCards;
