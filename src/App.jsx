import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UliSdkSpotlight from './components/UliSdkSpotlight';
import UliKayaSpotlight from './components/UliKayaSpotlight';
import EcosystemSection from './components/EcosystemSection';
import FederalSection from './FederalSection';
import ContactSection from './ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-light font-sans text-primary">
      <Navbar />
      <main>
        <Hero />
        <UliSdkSpotlight />
        <UliKayaSpotlight />
        <EcosystemSection />
        <FederalSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
