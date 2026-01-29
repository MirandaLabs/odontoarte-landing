import React from 'react';
import { Hero } from './components/Hero';
import { WhyUs } from './components/WhyUs';
import { TeamCarousel } from './components/TeamCarousel';
import { AgilitySection } from './components/AgilitySection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
export function App() {
  return (
    <main className="w-full min-h-screen bg-white overflow-x-hidden">
      <Hero />
      <WhyUs />
      <TeamCarousel />
      <AgilitySection />
      <Testimonials />
      <Footer />
      <FloatingWhatsApp />
    </main>);

}