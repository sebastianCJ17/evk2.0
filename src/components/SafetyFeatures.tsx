import React from 'react';
import { ShieldCheck, ToggleLeft, ShieldAlert, Cpu, Activity, Zap, Flame, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface SafetyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  key?: React.Key;
}

function SafetyCard({ icon, title, description, delay }: SafetyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay }}
      className="bg-neutral-900/30 border border-neutral-800/80 p-8 rounded-2xl flex flex-col justify-between hover:border-red-500/30 transition-all duration-300 group"
    >
      <div className="flex items-start gap-5">
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-wide" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
            {title}
          </h3>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SafetyFeatures() {
  const safetyFeatures = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'High Voltage Interlock Loop (HVIL)',
      description: 'Continuous monitoring loop that automatically de-energizes the vehicle system instantly if any high-voltage connector is unplugged or severed.',
    },
    {
      icon: <ToggleLeft className="w-6 h-6" />,
      title: 'Main Service Disconnect (MSD)',
      description: 'Physical, manual safety pull-lever located in a highly visible position for maintenance technicians to safely isolate the entire battery pack.',
    },
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: 'Emergency Shutdown',
      description: 'Highly accessible, physical red stop-button located on the cockpit dash, permitting the operator to kill all electrical power instantly.',
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Battery Management System (BMS)',
      description: 'Advanced micro-controller tracking cell-level parameters, voltage balancing, and state-of-charge with instant automated safety shutoffs.',
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Isolation Monitoring',
      description: 'Continuous electronic testing of ground isolation integrity, warning operators of any potential ground leakage long before risks emerge.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Fused Protection',
      description: 'Ultra-fast-acting physical fuses protecting the battery blocks, inverter, and accessories from even the slightest overcurrent event.',
    },
    {
      icon: <Flame className="w-6 h-6" />,
      title: 'Thermal Management',
      description: 'Active temperature control of the cells and electronics, keeping operation stable inside tight temperature bands regardless of the tarmac climate.',
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: 'High Voltage Warning Labels',
      description: 'Conspicuous, durable international warning labels positioned at all junction areas to ensure complete technician safety during ground service.',
    },
  ];

  return (
    <section id="safety" className="py-24 md:py-32 bg-[#1d1d1b] relative overflow-hidden">
      {/* Decorative background radial highlights */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-red-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-red-500 font-extrabold block mb-4">
            SAFETY ENGINEERING FIRST
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Zero Compromise <br />
            <span className="font-light text-neutral-400">On Operator Safety.</span>
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg md:text-xl max-w-3xl">
            In industrial EV conversions, safety is the single most critical parameter. Every EVK kit includes a full suite of engineered safety protocols matching strict global aviation and automotive compliance standards.
          </p>
        </div>

        {/* Safety Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {safetyFeatures.map((feat, idx) => (
            <SafetyCard
              key={idx}
              icon={feat.icon}
              title={feat.title}
              description={feat.description}
              delay={idx * 0.05}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
