import { useState } from 'react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LayoutsSection from './components/sections/LayoutsSection';
import AreasSection from './components/sections/AreasSection';
import PatternsSection from './components/sections/PatternsSection';
import PrinciplesSection from './components/sections/PrinciplesSection';
import AntiPatternsSection from './components/sections/AntiPatternsSection';
import DecisionsSection from './components/sections/DecisionsSection';

export default function App() {
  const [active, setActive] = useState('layouts');

  const handleNavigate = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="site">
      <Hero />
      <Navigation active={active} onNavigate={handleNavigate} />
      <LayoutsSection />
      <AreasSection />
      <PatternsSection />
      <PrinciplesSection />
      <AntiPatternsSection />
      <DecisionsSection />
      <Footer />
    </div>
  );
}
