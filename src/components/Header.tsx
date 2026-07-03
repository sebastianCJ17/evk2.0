import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Zap } from 'lucide-react';
import EvkLogo from './EvkLogo';

interface HeaderProps {
  sections: { id: string; label: string }[];
}

export default function Header({ sections }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#1d1d1b]/90 backdrop-blur-md border-b border-neutral-800 py-3 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 md:px-16 lg:px-24 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="cursor-pointer flex items-center" 
            onClick={() => handleNavClick('hero')}
          >
            <EvkLogo className="h-14 md:h-20" light={true} align="left" hideSubtitle={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                className="text-sm uppercase tracking-[0.22em] text-neutral-400 hover:text-white transition-colors duration-300 font-bold relative group"
              >
                {section.label}
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-[#0F52BA] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('final-cta')}
              className="group flex items-center gap-2.5 bg-[#0F52BA] hover:bg-[#264D87] text-white text-xs md:text-sm uppercase tracking-[0.2em] font-black px-6 py-3.5 rounded border border-transparent hover:border-white/10 transition-all duration-300 shadow-[0_0_15px_rgba(15,82,186,0.3)] hover:shadow-[0_0_20px_rgba(15,82,186,0.5)] cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-white" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-neutral-300 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[60px] z-40 bg-[#1d1d1b]/98 backdrop-blur-lg lg:hidden flex flex-col justify-between px-6 py-12"
          >
            <div className="flex flex-col gap-8 text-center mt-8">
              {sections.map((section, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className="text-sm uppercase tracking-[0.25em] text-neutral-400 hover:text-white transition-colors duration-300 py-2 font-medium"
                >
                  {section.label}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col items-center gap-6 pb-12">
              <button
                onClick={() => handleNavClick('final-cta')}
                className="w-full max-w-xs flex items-center justify-center gap-2 bg-[#0F52BA] text-white text-xs uppercase tracking-[0.2em] font-bold py-4 rounded shadow-lg"
              >
                <span>Request Quote</span>
                <Zap className="w-4 h-4 text-white" />
              </button>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-neutral-500">
                <span>EVK S.A.S. • 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
