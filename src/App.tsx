import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PracticeAreas } from './components/PracticeAreas';
import { TeamSection } from './components/TeamSection';
import { ClientsSection } from './components/ClientsSection';
import { ProcessesSection } from './components/ProcessesSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
export function App() {
  return (
    <div className="min-h-screen bg-light-warm font-sans text-primary-900 selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PracticeAreas />
        <TeamSection />
        <ClientsSection />
        <ProcessesSection />
        <ConsultationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>);

}