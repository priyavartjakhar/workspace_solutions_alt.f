import React from 'react';
import HeroSection from './HeroSection';
import WhyChoose from './WhyChoose';
import WorkspaceCards from './WorksapceCards';
import CustomerQuotes from './CustomerQuotes';
import LocationShowcase from './LocationShowcase';
import FinalCTA from './FinalCTA';

function App() {
  return (
    <>
      <HeroSection />
      <WorkspaceCards />
      <LocationShowcase />
      <CustomerQuotes />
      <WhyChoose />
      <FinalCTA />
    </>
  );
}

export default App;