import React from 'react';
import { DollarSign, ShieldAlert, Zap, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  bullets: string[];
  delay: number;
  key?: React.Key;
}

function BenefitCard({ icon, title, bullets, delay }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className="bg-neutral-900/40 border border-neutral-800/60 p-8 md:p-10 rounded-2xl flex flex-col justify-between hover:border-[#0F52BA]/40 transition-all duration-300 group"
    >
      <div>
        <div className="w-16 h-16 rounded-xl bg-[#0F52BA]/10 border border-[#0F52BA]/20 flex items-center justify-center text-[#0F52BA] mb-8 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-white mb-6 tracking-wide" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
          {title}
        </h3>
        <ul className="space-y-4">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-center gap-3.5 text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#0F52BA]" />
              <span className="text-base md:text-lg font-light leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function WhyConvert() {
  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Lower Operating Costs',
      bullets: ['No gasoline / fossil fuels required', 'Reduced scheduled maintenance', 'Significantly fewer moving parts'],
    },
    {
      icon: <ShieldAlert className="w-8 h-8" />,
      title: 'Improved Reliability',
      bullets: ['Modern industrial EV drivetrain', 'Drastically less physical wear & tear', 'High-durability failure-proof system'],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Torque',
      bullets: ['Significantly better vehicle acceleration', 'Extremely smooth, precise driving', 'Immediate response from zero RPM'],
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Sustainability',
      bullets: ['100% zero tailpipe emissions', 'Extended operational lifecycle of vehicle', 'Immediate alignment with green airports'],
    },
  ];

  return (
    <section id="why-convert" className="py-24 md:py-32 bg-[#1d1d1b] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0F52BA]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-[#0F52BA] font-extrabold block mb-4">
            THE STRATEGIC ADVANTAGE
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Why Convert to Electric?
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg md:text-xl max-w-3xl">
            Focusing on real, operational ground benefits rather than just technical checklists. Experience immediate fleet modernization.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {benefits.map((b, idx) => (
            <BenefitCard
              key={idx}
              icon={b.icon}
              title={b.title}
              bullets={b.bullets}
              delay={idx * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
