import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Battery, Zap, Cpu, Gauge, Cable, Radio, ChevronRight, Shield, ArrowRight } from 'lucide-react';
import { KIT_PARTS } from '../data';
import ptmImage from '../assets/images/evk_powertrain_module_1783096682910.jpg';

export default function KitComponents() {
  const [selectedPartId, setSelectedPartId] = useState<string>('motor');
  const selectedPart = KIT_PARTS.find(p => p.id === selectedPartId) || KIT_PARTS[0];

  // Map parts to relevant icons
  const getIcon = (id: string) => {
    switch (id) {
      case 'motor': return <Zap className="w-8 h-8" />;
      case 'inverter': return <Cpu className="w-8 h-8" />;
      case 'battery': return <Battery className="w-8 h-8" />;
      case 'charging': return <Radio className="w-8 h-8" />;
      case 'harness': return <Cable className="w-8 h-8" />;
      case 'telemetry': return <Gauge className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  const handleScrollToCTA = () => {
    const el = document.getElementById('final-cta');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section 
      id="components" 
      className="py-24 md:py-32 bg-[#1d1d1b] text-white relative overflow-hidden"
    >
      {/* Structural background lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header with Larger Typography */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-[#0F52BA] font-extrabold block mb-4">
            SYSTEM COMPONENTS
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            What's Included <br />
            <span className="font-light text-neutral-400">In the Complete EVK Kit.</span>
          </h2>
          <p className="text-neutral-200 font-light leading-relaxed text-lg md:text-xl">
            Our electric conversion kit is divided into 6 precision-engineered modules, designed to integrate seamlessly with your baggage tractor. Select a module to inspect its features.
          </p>
        </div>

        {/* Modular Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Component List Selector (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
            {KIT_PARTS.map((part) => {
               const isSelected = selectedPartId === part.id;
               return (
                 <button
                   key={part.id}
                   onClick={() => setSelectedPartId(part.id)}
                   className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                     isSelected
                       ? 'bg-neutral-900 border-[#0F52BA] shadow-[0_0_20px_rgba(15,82,186,0.12)]'
                       : 'bg-neutral-900/30 border-neutral-800/60 hover:bg-neutral-900/60 hover:border-neutral-700'
                   }`}
                 >
                   <div className="flex items-center gap-5">
                     <div 
                       className={`p-3.5 rounded-xl border transition-colors duration-300 ${
                         isSelected
                           ? 'bg-[#0F52BA]/10 border-[#0F52BA] text-[#0F52BA]'
                           : 'bg-neutral-950 border-neutral-800 text-neutral-400 group-hover:text-neutral-200'
                       }`}
                     >
                       {getIcon(part.id)}
                     </div>
                     <div>
                       <div className="text-[10px] md:text-xs font-mono font-bold text-[#666a66] uppercase tracking-wider mb-1">
                         {part.code}
                       </div>
                       <div className={`text-base md:text-lg tracking-wide font-black transition-colors ${
                         isSelected ? 'text-white' : 'text-neutral-300 group-hover:text-white'
                       }`} style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                         {part.name}
                       </div>
                     </div>
                   </div>
                   <ChevronRight 
                     className={`w-5 h-5 transition-all duration-300 ${
                       isSelected ? 'text-[#0F52BA] translate-x-1' : 'text-neutral-600 group-hover:text-neutral-400 group-hover:translate-x-0.5'
                     }`} 
                   />
                 </button>
               );
             })}
          </div>

          {/* Right Column: High-Tech Spec Inspector (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-900/40 border border-neutral-800/60 rounded-3xl overflow-hidden flex flex-col justify-between relative min-h-[550px]">
            {/* Visual dynamic image slot for Motor, and styled technical diagrams for others */}
            <div className="relative h-64 bg-neutral-950 flex items-center justify-center overflow-hidden border-b border-neutral-800/60">
              
              <AnimatePresence mode="wait">
                {selectedPartId === 'motor' ? (
                  <motion.div
                    key="motor-img"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={ptmImage}
                      alt="Electric Motor PTM"
                      className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.05]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="technical-diag"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-neutral-950 p-8"
                  >
                    {/* Animated blueprint grid background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                    
                    {/* Vector technical outline representation of the part */}
                    <div className="relative z-10 text-center flex flex-col items-center">
                      <div className="w-20 h-20 rounded-2xl bg-[#0F52BA]/10 border border-[#0F52BA]/30 flex items-center justify-center text-[#0F52BA] mb-4 shadow-[0_0_20px_rgba(15,82,186,0.1)]">
                        {getIcon(selectedPart.id)}
                      </div>
                      <div className="text-[10px] md:text-xs font-mono text-[#666a66] tracking-[0.25em] uppercase font-bold">
                        DETAILED MODULE INFOGRAPHIC
                      </div>
                      <div className="text-[10px] font-mono text-neutral-500 mt-1">
                        EVK-CAD // DESIGN ID: {selectedPart.code}-2026
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Float code badge */}
              <div className="absolute top-4 right-4 bg-neutral-900/90 border border-neutral-800 backdrop-blur-md px-3.5 py-1.5 rounded text-[10px] font-mono uppercase tracking-widest text-neutral-300 font-semibold">
                MODULE ID: {selectedPart.code}
              </div>
            </div>

            {/* Spec descriptions and bullet details with larger font sizes */}
            <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPart.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3.5 mb-5">
                    <span className="text-[10px] font-mono font-bold text-[#0F52BA] bg-[#0F52BA]/10 px-3 py-1.5 rounded">
                      Module 0{KIT_PARTS.findIndex(p => p.id === selectedPart.id) + 1}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                      {selectedPart.name}
                    </h3>
                  </div>

                  <p className="text-neutral-300 font-light leading-relaxed text-base md:text-lg mb-8">
                    {selectedPart.description}
                  </p>

                  {/* Bullet specs list with larger icons & readable sizes */}
                  <div className="space-y-4">
                    {selectedPart.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3.5">
                        <div className="p-1.5 rounded bg-neutral-950 border border-neutral-800 mt-1 flex-shrink-0 text-emerald-500">
                          <Shield className="w-4 h-4" />
                        </div>
                        <span className="text-base md:text-lg text-neutral-200 font-light leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Support footer note */}
              <div className="pt-6 border-t border-neutral-800/40 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
                <span>International Certification: CE / UN ECE R100</span>
                <span>Ingress Protection: IP67 Waterproofing</span>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic call to action below */}
        <div className="mt-16 flex flex-col items-center justify-center gap-6 bg-neutral-900/30 border border-neutral-800 p-8 md:p-12 rounded-3xl max-w-5xl mx-auto text-center">
          <p className="text-neutral-200 font-light text-lg md:text-xl max-w-3xl leading-relaxed">
            Need custom battery configurations, specific terminal connectors, or dual CCS fast-charge coupling for your airport?
          </p>
          <button
            onClick={handleScrollToCTA}
            className="group flex items-center gap-2.5 bg-[#0F52BA] hover:bg-[#264D87] text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-10 py-5 rounded-xl border border-transparent transition-all duration-300 shadow-[0_0_15px_rgba(15,82,186,0.25)] hover:shadow-[0_0_20px_rgba(15,82,186,0.45)] cursor-pointer"
          >
            <span>Request Custom Configuration</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
