import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustBar from '../components/home/TrustBar';
import ServicesPreview from '../components/home/ServicesPreview';
import AboutPreview from '../components/home/AboutPreview';
import ApproachFlow from '../components/home/ApproachFlow';
import Differentiators from '../components/home/Differentiators';
import FinalCta from '../components/home/FinalCta';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustBar />
      <ServicesPreview />
      <AboutPreview />
      <ApproachFlow />
      <Differentiators />
      <FinalCta />
    </div>
  );
};

export default Home;
