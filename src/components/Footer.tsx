import EvkLogo from './EvkLogo';
import { Mail, MapPin, Globe, ArrowUp, ChevronRight } from 'lucide-react';

interface FooterProps {
  sections: { id: string; label: string }[];
}

export default function Footer({ sections }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#111110] text-neutral-400 text-xs py-16 md:py-20 border-t border-neutral-900 relative overflow-hidden">
      
      {/* Absolute faint background brand symbol */}
      <div className="absolute right-[-100px] bottom-[-100px] text-neutral-900 pointer-events-none select-none opacity-30">
        <svg className="w-80 h-80" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M52 15 L28 55 L48 55 L44 85 L70 42 L48 42 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
          
          {/* Logo & Contact details (Left - 5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <EvkLogo className="h-14 md:h-20" light={true} align="left" hideSubtitle={true} />
            
            <p className="text-neutral-500 font-light leading-relaxed max-w-sm mt-4">
              EVK S.A.S. specializes in the design, engineering, and distribution of high-voltage electric conversion systems for airport ground support and industrial utility vehicles.
            </p>

            <div className="space-y-3 pt-2 text-neutral-400">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-neutral-600" />
                <a href="mailto:info@evkconversions.com" className="hover:text-white transition-colors">
                  info@evkconversions.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-neutral-600" />
                <span>Global Headquarters & Authorized Workshops</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-neutral-600" />
                <span>www.evkconversions.com</span>
              </div>
            </div>
          </div>

          {/* Sitemap quick links (Right - 4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-white font-bold">
              Sitemap Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleScrollToSection(section.id)}
                  className="flex items-center gap-1 hover:text-white transition-colors text-left text-neutral-500 group"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-700 group-hover:text-[#0F52BA] transition-colors" />
                  <span>{section.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Technical Specs quick details (Right - 3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-white font-bold">
              Standards & Certifications
            </h4>
            <ul className="space-y-2.5 text-neutral-500 font-light">
              <li>• Machinery Directive 2006/42/EC</li>
              <li>• IP69K Electrical Ingress Certification</li>
              <li>• Intelligent Integrated Safety BMS</li>
              <li>• CAN bus Protocol ISO 11898</li>
              <li>• Automotive-Grade Battery UL9540A</li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-neutral-600 text-[10px] uppercase tracking-[0.18em]">
          <div>
            © 2026 EVK S.A.S. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <button 
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 hover:text-white transition-colors bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded-full"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
