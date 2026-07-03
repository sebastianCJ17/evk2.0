import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Gauge, Check, Sparkles, Battery, Cpu, Landmark } from 'lucide-react';
import heroImage from '../assets/images/evk_hero_tug_1783096646814.jpg';
import ptmImage from '../assets/images/evk_powertrain_module_1783096682910.jpg';
import hangarImage from '../assets/images/evk_converted_tug_hangar_1783096714747.jpg';

interface HeroProps {
  onQuoteClick: () => void;
  onCompatClick: () => void;
  onConsultClick: () => void;
}

export default function Hero({ onQuoteClick, onCompatClick, onConsultClick }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'vehicle' | 'battery' | 'motor' | 'progress'>('vehicle');

  const tabs = [
    {
      id: 'vehicle' as const,
      label: 'Vehicle Overview',
      image: heroImage,
      description: 'The standard heavy-duty baggage tractor chassis, converted to premium, silent pure electric operation.',
    },
    {
      id: 'battery' as const,
      label: 'Battery Pack',
      image: null, // Custom visual battery card
      description: 'Integrated modular high-voltage lithium battery pack designed to fit in standard diesel engine compartments.',
    },
    {
      id: 'motor' as const,
      label: 'Motor & Controller',
      image: ptmImage,
      description: 'Brushless permanent magnet synchronous motor delivering instant torque and massive pulling capacity.',
    },
    {
      id: 'progress' as const,
      label: 'Conversion In Progress',
      image: hangarImage,
      description: 'Actual workshop conversion showing the direct clean drop-in mating process with existing transmission.',
    },
  ];

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen bg-[#1d1d1b] flex items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Dynamic Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img
          src={heroImage}
          alt="EVK Background"
          className="w-full h-full object-cover object-center scale-105 filter blur-sm brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1b] via-transparent to-[#1d1d1b]/90" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Headline, Subheadline, CTA Buttons, Key Selling Points (7 cols) */}
        <div className="lg:col-span-7 space-y-8 md:space-y-10">
          
          {/* Tagline */}
          <div className="flex items-center gap-2.5 bg-[#0F52BA]/15 border border-[#0F52BA]/30 rounded-full px-5 py-2 w-fit shadow-[0_0_15px_rgba(15,82,186,0.1)]">
            <Sparkles className="w-4 h-4 text-[#0F52BA]" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-extrabold font-mono">
              UNIVERSAL GSE CONVERSION SYSTEM
            </span>
          </div>

          {/* Headlines (Requested exactly as in the document) */}
          <div className="space-y-4">
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight"
              style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
            >
              Universal Electric <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-[#0F52BA]">
                Baggage Tractor Kit
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-neutral-300 font-light tracking-wide max-w-2xl">
              Convert Your Baggage Tractor to Electric Without Compromising Reliability.
            </p>
          </div>

          {/* CTA buttons matching the 3 requested list items */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onQuoteClick}
              className="group flex items-center justify-center gap-3 bg-[#0F52BA] hover:bg-[#264D87] text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-transparent transition-all duration-300 shadow-[0_0_20px_rgba(15,82,186,0.3)] hover:shadow-[0_0_25px_rgba(15,82,186,0.5)] cursor-pointer text-center"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onCompatClick}
              className="group flex items-center justify-center gap-3 bg-neutral-900 hover:bg-neutral-850 text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-neutral-800 hover:border-neutral-750 transition-all duration-300 cursor-pointer"
            >
              <span>Check Compatibility</span>
            </button>

            <button
              onClick={onConsultClick}
              className="group flex items-center justify-center gap-3 bg-neutral-900/40 hover:bg-neutral-900 text-neutral-300 hover:text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-neutral-850 hover:border-neutral-800 transition-all duration-300 cursor-pointer"
            >
              <span>Schedule Consultation</span>
            </button>
          </div>

          {/* Key Selling Points List with modern checkmarks */}
          <div className="pt-6 border-t border-neutral-800/80">
            <h3 className="text-xs uppercase tracking-[0.25em] text-neutral-500 font-bold mb-4 font-mono">
              Key Selling Points
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {[
                'Zero Emissions',
                'Lower Operating Costs',
                'Retain Your Existing Vehicle',
                'Engineered & Tested Components',
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3 text-neutral-300 text-base md:text-lg">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-light">{point}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Interactive Visual Tab Showcase (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-2xl flex gap-1.5 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 text-xs uppercase tracking-wider font-bold py-3.5 px-4 rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap text-center ${
                  activeTab === tab.id
                    ? 'bg-[#0F52BA] text-white shadow-md'
                    : 'bg-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/40'
                }`}
              >
                {tab.id === 'vehicle' && 'Overview'}
                {tab.id === 'battery' && 'Battery'}
                {tab.id === 'motor' && 'Motor'}
                {tab.id === 'progress' && 'In Progress'}
              </button>
            ))}
          </div>

          {/* Visual Canvas Panel */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden aspect-square flex flex-col justify-between relative shadow-2xl">
            <div className="relative flex-1 bg-neutral-950 overflow-hidden flex items-center justify-center">
              
              <AnimatePresence mode="wait">
                {currentTab.image ? (
                  <motion.img
                    key={currentTab.id}
                    src={currentTab.image}
                    alt={currentTab.label}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  // Custom stunning high-tech battery pack card
                  <motion.div
                    key="battery-card"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950 p-8 text-center"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                    <div className="relative z-10 space-y-4">
                      <div className="w-24 h-24 rounded-3xl bg-[#0F52BA]/15 border border-[#0F52BA]/30 flex items-center justify-center text-[#0F52BA] mx-auto shadow-[0_0_25px_rgba(15,82,186,0.15)] animate-pulse">
                        <Battery className="w-12 h-12" />
                      </div>
                      <div className="text-xs font-mono text-[#666a66] tracking-[0.25em] uppercase font-bold">
                        HIGH VOLTAGE ENERGY STORAGE
                      </div>
                      <p className="text-sm text-neutral-400 font-light max-w-xs mx-auto leading-relaxed">
                        LiFePO4 high-density cell matrix engineered specifically for extreme ground utility vehicle cycles.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tag overlay */}
              <div className="absolute bottom-4 left-4 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3.5 py-1.5 rounded text-[10px] font-mono uppercase tracking-widest text-neutral-300">
                {currentTab.label}
              </div>
            </div>

            {/* Description Area */}
            <div className="p-6 md:p-8 bg-neutral-900 border-t border-neutral-800/80">
              <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                {currentTab.label}
              </h4>
              <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed">
                {currentTab.description}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
