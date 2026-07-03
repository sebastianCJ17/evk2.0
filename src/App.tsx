import Header from './components/Header';
import ScrollLine from './components/ScrollLine';
import Hero from './components/Hero';
import WhyConvert from './components/WhyConvert';
import KitComponents from './components/KitComponents';
import PerformanceSpecs from './components/PerformanceSpecs';
import SafetyFeatures from './components/SafetyFeatures';
import WarrantySupport from './components/WarrantySupport';
import DownloadCenter from './components/DownloadCenter';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'why-convert', label: 'Why Convert' },
  { id: 'components', label: 'The Kit' },
  { id: 'performance', label: 'Specs' },
  { id: 'safety', label: 'Safety' },
  { id: 'warranty', label: 'Warranty' },
  { id: 'downloads', label: 'Downloads' },
  { id: 'final-cta', label: 'Start Conversion' },
];

export default function App() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#1d1d1b] text-white min-h-screen relative antialiased selection:bg-[#0F52BA] selection:text-white">
      {/* Immersive Scroll-linked vertical SVG line with side-nodes */}
      <ScrollLine sections={SECTIONS} />

      {/* Premium Sticky Navigation Header */}
      <Header sections={SECTIONS} />

      {/* Main Flow of Independent Modular Sections */}
      <main className="relative">
        <Hero 
          onQuoteClick={() => handleScrollToSection('final-cta')}
          onCompatClick={() => handleScrollToSection('final-cta')}
          onConsultClick={() => handleScrollToSection('final-cta')}
        />
        
        <WhyConvert />
        
        <KitComponents />
        
        <PerformanceSpecs />
        
        <SafetyFeatures />
        
        <WarrantySupport />
        
        <DownloadCenter />
        
        <FinalCTA />
      </main>

      {/* Premium Footer with brand alignments */}
      <Footer sections={SECTIONS} />
    </div>
  );
}
