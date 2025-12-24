
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBy } from './components/TrustedBy';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { Testimonial } from './components/Testimonial';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { GeminiAssistant } from './components/GeminiAssistant';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen flex flex-col group/design-root overflow-x-hidden">
      <Navbar isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />
      
      <main className="flex-1">
        <Hero />
        <TrustedBy />
        <Features />
        <Gallery />
        <HowItWorks />
        <Pricing />
        <Testimonial />
        <CTA />
      </main>

      <Footer />
      
      {/* Floating AI Assistant */}
      <GeminiAssistant />
    </div>
  );
};

export default App;
