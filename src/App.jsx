import { useState, useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LayoutsSection from './components/sections/LayoutsSection';
import AreasSection from './components/sections/AreasSection';
import PatternsSection from './components/sections/PatternsSection';
import PrinciplesSection from './components/sections/PrinciplesSection';
import AntiPatternsSection from './components/sections/AntiPatternsSection';
import DecisionsSection from './components/sections/DecisionsSection';
import { NAV } from './data/navigation';

export default function App() {
  const [active, setActive] = useState('layouts');
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const sectionIds = NAV.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id) => {
    setActive(id);
    isClickScrolling.current = true;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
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
