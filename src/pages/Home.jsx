import React from 'react';
import HomeHero from '../sections/HomeHero';
import AboutSection from '../sections/AboutSection';
import ServicesShowcase from '../sections/ServicesShowcase';
import GuideSection from '../sections/GuideSection';

export default function Home() {
  return (
    <div>
      <HomeHero />
      <AboutSection />
      <ServicesShowcase showIntro />
      <GuideSection />
    </div>
  );
}
