import React, { useState } from 'react';
import './workspace_css/LocationShowcase.css';
import { MdLocationPin } from 'react-icons/md';


// 🖼️ Local image imports
import img1 from './assets/images/sohna_road.avif';
import img2 from './assets/images/golf_course_road.avif';
import img3 from './assets/images/gcd_extension.avif';
import img4 from './assets/images/gbp.avif';
import img5 from './assets/images/jmd.avif';
import img6 from './assets/images/mgf.avif';
import img7 from './assets/images/udyog.avif';
import img8 from './assets/images/mohan.avif';
import img9 from './assets/images/okhla.avif';
import img10 from './assets/images/barakhamba.avif';
import img11 from './assets/images/62.avif';
import img12 from './assets/images/58.avif';
import img13 from './assets/images/142.avif';
import img14 from './assets/images/68.avif';
import img15 from './assets/images/fd.avif';
import img16 from './assets/images/hitec.avif';

const locations = [
  {
    name: 'Sohna Road, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: '100m from Subhash Chowk',
    image: img1,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-orchid-business-park/',
    pricing: {
      teamRooms: '8,500/seat',
      directorCabin: '34,000/month',
      officeSuites: '8,500/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Golf Course Road, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: '2 minutes walk from Sector 42-43 Rapid Metro Station',
    image: img2,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-mpd-tower/',
    pricing: {
      teamRooms: '14,000/seat',
      directorCabin: '56,000/month',
      officeSuites: '14,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '200/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Golf Course Road Ext. , Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: 'Free parking & Massive terrace with dual decks',
    image: img3,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-success-tower/',
    pricing: {
      teamRooms: '7,000/seat',
      directorCabin: '28,000/month',
      officeSuites: '7,000/seat',
      businessAddressPlan: 'N/A',
      gstRegistrationPlan: 'N/A',
      businessRegistrationPlan: 'N/A',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'MG Road, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: 'Right next to Guru Dronacharya Metro Station',
    image: img4,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-global-business-park/',
    pricing: {
      teamRooms: '12,000/seat',
      directorCabin: '48,000/month',
      officeSuites: '12,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '200/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'MG Road, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: '300m from Sikanderpur Metro Station',
    image: img5,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-empire-square/',
    pricing: {
      teamRooms: '13,000/seat',
      directorCabin: '52,000/month',
      officeSuites: '13,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '15,000/year',
      businessRegistrationPlan: '20,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'MG Road, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: '5-minute walking distance from Sikanderpur Metro Station',
    image: img6,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-megacity/',
    pricing: {
      teamRooms: '10,000/seat',
      directorCabin: '40,000/month',
      officeSuites: '10,000/seat',
      businessAddressPlan: 'N/A',
      gstRegistrationPlan: 'N/A',
      businessRegistrationPlan: 'N/A',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Udyog Vihar, Gurgaon',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Gurgaon',
    metro: '----',
    image: img7,
    link: 'https://www.altfcoworking.com/coworking-space/gurgaon/altf-udyog-vihar/',
    pricing: {
      teamRooms: '8,000/seat',
      directorCabin: '32,000/month',
      officeSuites: '8,000/seat',
      businessAddressPlan: '8,500/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Mohan Cooperative, Delhi',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Delhi',
    metro: '5 minutes from Sarita Vihar Metro and Mohan Cooperative Metro',
    image: img8,
    link: 'https://www.altfcoworking.com/coworking-space/delhi/altf-mohan-cooperative/',
    pricing: {
      teamRooms: '8,000/seat',
      directorCabin: '32,000/month',
      officeSuites: '8,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Okhla, Delhi',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Delhi',
    metro: '5 minutes from NSIC Okhla Metro Station',
    image: img9,
    link: 'https://www.altfcoworking.com/coworking-space/delhi/altf-101-okhla/',
    pricing: {
      teamRooms: '9,000/seat',
      directorCabin: '36,000/month',
      officeSuites: '9,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
  name: 'Barakhamba Road, Delhi',
  address: 'Sohna Road, Sector 48, Gurgaon',
  city: 'Delhi',
  metro: 'Located just 150m from Barakhamba Metro Station',
  image: img10,
  link: 'https://www.altfcoworking.com/coworking-space/delhi/altf-statesman-house/',
  pricing: {
    teamRooms: '15,000/seat',
    directorCabin: '60,000/month',
    officeSuites: '15,000/seat',
    businessAddressPlan: '10,000/year',
    gstRegistrationPlan: '25,000/year',
    businessRegistrationPlan: '30,000/year',
    dayPassBundles: '600/seat/day',
    meetingRoom: '200/seat/hour'
  }
},
  {
    name: 'Sector 62, Noida',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Noida',
    metro: 'Close to Metro Station',
    image: img11,
    link: 'https://www.altfcoworking.com/coworking-space/noida/altf-noida-62/',
    pricing: {
      teamRooms: '7,500/seat',
      directorCabin: '30,000/month',
      officeSuites: '7,500/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '15,000/year',
      businessRegistrationPlan: '20,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Sector 58,Noida',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Noida',
    metro: 'Close to Metro Station',
    image: img12,
    link: 'https://www.altfcoworking.com/coworking-space/noida/altf-noida-58/',
    pricing: {
      teamRooms: '7,500/seat',
      directorCabin: '30,000/month',
      officeSuites: '7,500/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '15,000/year',
      businessRegistrationPlan: '20,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Sector 142, Noida',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Noida',
    metro: '5 minutes walk from Sector 142 Metro Station',
    image: img13,
    link: 'https://www.altfcoworking.com/coworking-space/noida/altf-noida-142/',
    pricing: {
      teamRooms: '7,000/seat',
      directorCabin: '28,000/month',
      officeSuites: '7,000/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '15,000/year',
      businessRegistrationPlan: '20,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'Sector 68, Noida',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Noida',
    metro: 'Conveniently located from Sector 62 Metro Station',
    image: img14,
    link: 'https://www.altfcoworking.com/coworking-space/noida/altf-grovy-optiva/',
    pricing: {
      teamRooms: '7,000/seat',
      directorCabin: '28,000/month',
      officeSuites: '7,000/seat',
      businessAddressPlan: 'N/A',
      gstRegistrationPlan: 'N/A',
      businessRegistrationPlan: 'N/A',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
    name: 'alt.f financial district, Hyderabad',
    address: 'Sohna Road, Sector 48, Gurgaon',
    city: 'Hyderabad',
    metro: '5 minutes walk from Metro Station',
    image: img15,
    link: 'https://www.altfcoworking.com/coworking-space/hyderabad/altf-financial-district/',
    pricing: {
      teamRooms: '8,500/seat',
      directorCabin: '34,000/month',
      officeSuites: '8,500/seat',
      businessAddressPlan: '10,000/year',
      gstRegistrationPlan: '20,000/year',
      businessRegistrationPlan: '25,000/year',
      meetingRoom: '100/seat/hour',
      dayPassBundles: '500/seat/day'
    }
  },
  {
  name: 'alt.f Hitec City, Hyderabad',
  address: 'Sohna Road, Sector 48, Gurgaon',
  city: 'Hyderabad',
  metro: '----',
  image: img16,
  link: 'https://www.altfcoworking.com/coworking-space/hyderabad/altf-hitec-city/',
  pricing: {
    link: '/locations/sohna-road',
    teamRooms: '8,000/seat',
    directorCabin: '32,000/month',
    officeSuites: '8,000/seat',
    dayPassBundles: '500/seat/day',
    meetingRoom: '100/seat/hour'
  }
},
];
const officeTypePricingMap = {
  'Private Office': ['teamRooms', 'directorCabin', 'officeSuites'],
  'Virtual Office': ['businessAddressPlan', 'gstRegistrationPlan', 'businessRegistrationPlan'],
  'alt.f Access': ['dayPassBundles', 'meetingRoom']
};

const labelMap = {
  teamRooms: 'Team Rooms',
  directorCabin: 'Director Cabin',
  officeSuites: 'Office Suites',
  businessAddressPlan: 'Business Address Plan',
  gstRegistrationPlan: 'GST Registration Plan',
  businessRegistrationPlan: 'Business Registration Plan',
  meetingRoom: 'Meeting Room',
  dayPassBundles: 'Day Pass Bundles'
};

export default function LocationShowcase() {
  const [filters, setFilters] = useState({ city: '', officeType: '' });
  const [showResults, setShowResults] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState([]);
  // NEW STATE: To store the officeType that was used to filter the cards
  const [appliedOfficeType, setAppliedOfficeType] = useState('');


  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    // IMPORTANT: Do NOT call setShowResults(false) or setFilteredLocations([]) here.
  };

  const applyFilters = () => {
    if (!filters.city || !filters.officeType) {
      alert('Please select both City and Office Type to see results.');
      setShowResults(false);
      setFilteredLocations([]);
      setAppliedOfficeType(''); // Reset applied office type if validation fails
      return;
    }

    const matched = locations.filter((loc) => {
      const matchesCity = loc.city === filters.city;
      const keys = officeTypePricingMap[filters.officeType];
      const matchesOfficeType = keys.some(
        (key) => loc.pricing[key] && loc.pricing[key] !== 'N/A'
      );
      return matchesCity && matchesOfficeType;
    });

    setFilteredLocations(matched);
    setShowResults(true);
    setAppliedOfficeType(filters.officeType); // Store the officeType that was used for filtering
  };

  const resetFilters = () => {
    setFilters({ city: '', officeType: '' });
    setFilteredLocations([]);
    setShowResults(false);
    setAppliedOfficeType(''); // Reset when filters are reset
  };

  return (
    <div className="wps-ls-workspace-section">
      <h2 className="wps-ls-workspace-category-title">
        17 locations built for <span className="wps-ls-highlight">productivity</span>, not show
      </h2>

      {/* Filter Controls */}
      <div className="wps-ls-filter-bar">
        <div className="wps-ls-filter-dropdowns">
          <div className="wps-ls-filter-card">
            <label htmlFor="city">City</label>
            <select name="city" onChange={handleChange} value={filters.city}>
              <option value="">Select City</option>
              <option value="Gurgaon">Gurgaon</option>
              <option value="Delhi">Delhi</option>
              <option value="Noida">Noida</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </div>

          <div className="wps-ls-filter-card">
            <label htmlFor="officeType">Office Type</label>
            <select name="officeType" onChange={handleChange} value={filters.officeType}>
              <option value="">Select Office Type</option>
              {Object.keys(officeTypePricingMap).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="wps-ls-btn-container">
          <button
            className="wps-ls-check-btn"
            onClick={applyFilters}
            disabled={!filters.city || !filters.officeType}
          >
            Check Availability
          </button>
          <button className="wps-ls-reset-btn" onClick={resetFilters}>Reset Filters</button>
        </div>
      </div>

      {/* Results Section */}
      {showResults && (
        <div className="wps-ls-scroll-wrapper">
          <div className="wps-ls-workspace-card-container">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((loc, idx) => (
                <a
                  key={idx}
                  href={loc.link || '#'}
                  className="wps-ls-workspace-card"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="wps-ls-workspace-card-image">
                    <img src={loc.image} alt={loc.name} className="wps-ls-workspace-card-img" />
                  </div>
                  <div className="wps-ls-workspace-card-content">
                    <div className="wps-ls-workspace-card-title-highlight">{loc.name}</div>

                    {loc.metro && loc.metro !== '----' && (
                      <div className="wps-ls-metro-info">
                        <div className="wps-ls-arrow-icon-circle">
                          <span className="wps-ls-right-arrow" />
                        </div>
                        <span className="wps-ls-metro-text">{loc.metro}</span>
                      </div>
                    )}

                    <ul className="wps-ls-features-list">
                      {/* Use appliedOfficeType here */}
                      {(appliedOfficeType
                        ? officeTypePricingMap[appliedOfficeType]
                        : Object.keys(loc.pricing)
                      ).map((key, i) => {
                        const val = loc.pricing[key];
                        if (!val || val === 'N/A') return null;
                        return (
                          <li key={i}>
                            {labelMap[key]} – {val}
                          </li>
                        );
                      })}
                    </ul>

                    <div className="wps-ls-workspace-card-bottom">
                      <button className="wps-ls-know-more-btn">Know More</button>
                    </div>
                  </div>
                </a>
              ))
            ) : (
              <p style={{ textAlign: 'center', width: '100%' }}>
                No locations match the selected filters.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}