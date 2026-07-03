import React from 'react';
import { Zap, Gauge, BatteryCharging, Battery, Compass, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface SpecCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  delay: number;
  key?: React.Key;
}

function SpecCard({ icon, label, value, subValue, delay }: SpecCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay }}
      className="bg-gradient-to-br from-neutral-900 to-neutral-900/60 border border-neutral-800 p-8 rounded-2xl flex flex-col justify-between hover:border-[#0F52BA]/30 transition-all duration-300 relative overflow-hidden group"
    >
      {/* Decorative accent background line */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#0F52BA]/10 to-transparent rounded-bl-full group-hover:scale-125 transition-transform duration-500" />
      
      <div>
        <div className="flex items-center gap-4 text-neutral-400 mb-8">
          <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-[#0F52BA]">
            {icon}
          </div>
          <span className="text-xs md:text-sm font-mono tracking-widest uppercase font-bold text-neutral-500">
            {label}
          </span>
        </div>
        
        <div className="space-y-2">
          <h3 
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            {value}
          </h3>
          {subValue && (
            <p className="text-sm md:text-base text-[#666a66] font-mono tracking-wider uppercase font-semibold">
              {subValue}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function PerformanceSpecs() {
  const specs = [
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'System Power',
      value: '150 HP',
      subValue: 'Nominal peak power',
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      label: 'Maximum Torque',
      value: '250 lb-ft',
      subValue: 'Instantaneous from 0 RPM',
    },
    {
      icon: <Compass className="w-6 h-6" />,
      label: 'Tarmac Range',
      value: '100-250 Mi',
      subValue: 'Continuous shift rating',
    },
    {
      icon: <BatteryCharging className="w-6 h-6" />,
      label: 'Charging compatibility',
      value: 'L2 / DC Fast',
      subValue: 'Dual charge systems',
    },
    {
      icon: <Battery className="w-6 h-6" />,
      label: 'Battery Capacity',
      value: '20-80 kWh',
      subValue: 'Modular energy blocks',
    },
    {
      icon: <Layers className="w-6 h-6" />,
      label: 'System Voltage',
      value: '400V',
      subValue: 'High-voltage architecture',
    },
  ];

  return (
    <section id="performance" className="py-24 md:py-32 bg-[#1d1d1b] relative overflow-hidden">
      {/* Decorative top border line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-[#0F52BA] font-extrabold block mb-4">
            PERFORMANCE SPECIFICATIONS
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Important Numbers, <br />
            <span className="font-light text-neutral-400">Visualized Perfectly.</span>
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg md:text-xl">
            Clean and honest metrics of the EVK conversion kit. These figures translate directly to uninterrupted operational performance on the airport tarmac.
          </p>
        </div>

        {/* Visual Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {specs.map((spec, idx) => (
            <SpecCard
              key={idx}
              icon={spec.icon}
              label={spec.label}
              value={spec.value}
              subValue={spec.subValue}
              delay={idx * 0.05}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
