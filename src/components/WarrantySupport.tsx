import React from 'react';
import { Shield, Clock, PhoneCall, HelpCircle, Mail, HelpCircle as SupportIcon, Laptop, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export default function WarrantySupport() {
  const warranties = [
    { name: 'Electric Motor', period: '5 Years / Unlimited Hours' },
    { name: 'Inverter / Controller', period: '3 Years Warranty' },
    { name: 'Lithium Battery System', period: '8 Years / 80% State of Health Guarantee' },
    { name: 'High-Voltage Electronics', period: '3 Years Full Coverage' },
  ];

  const supportOptions = [
    { icon: <Mail className="w-5 h-5" />, title: 'Email Support', detail: 'support@evkconversions.com' },
    { icon: <PhoneCall className="w-5 h-5" />, title: 'Direct Phone Line', detail: '+1 (800) EVK-KITS' },
    { icon: <Wrench className="w-5 h-5" />, title: 'Installation Assistance', detail: 'On-site engineer deployment globally' },
    { icon: <Laptop className="w-5 h-5" />, title: 'Diagnostic Support', detail: '24/7 remote CAN-bus system monitoring' },
  ];

  return (
    <section id="warranty" className="py-24 md:py-32 bg-[#1d1d1b] relative overflow-hidden">
      {/* Decorative background border */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-[#0F52BA] font-extrabold block mb-4">
            COMPREHENSIVE BACKING
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Warranty & Global Support.
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg md:text-xl max-w-3xl">
            A conversion project requires an ironclad safety net. We offer industry-leading warranties and live operational support to keep your airport vehicles running without downtime.
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Warranty Coverage (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-neutral-900/40 border border-neutral-800 p-8 md:p-12 rounded-3xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3.5 rounded-xl bg-[#0F52BA]/10 border border-[#0F52BA]/20 text-[#0F52BA]">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
                  Warranty Coverage
                </h3>
                <p className="text-sm text-neutral-400 font-mono tracking-wider uppercase mt-1">
                  Guaranteed operational protection
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {warranties.map((w, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-neutral-950/40 rounded-xl border border-neutral-850">
                  <span className="text-base md:text-lg font-medium text-white">{w.name}</span>
                  <span className="text-sm md:text-base text-[#0F52BA] font-mono font-bold bg-[#0F52BA]/10 px-3 py-1 rounded">
                    {w.period}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-neutral-500 font-mono tracking-wide mt-8 leading-relaxed">
              * Warranties are certified under standard industrial usage profiles. Extended warranty options are available for military and severe operations.
            </p>
          </motion.div>

          {/* Column 2: Ecosystem Support (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-neutral-900/40 border border-neutral-800 p-8 md:p-12 rounded-3xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 text-[#0F52BA]">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
                    Fleet Support Ecosystem
                  </h3>
                  <p className="text-sm text-neutral-400 font-mono tracking-wider uppercase mt-1">
                    Always online, always available
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {supportOptions.map((opt, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-neutral-900/30 transition-colors">
                    <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-850 text-neutral-300 h-fit">
                      {opt.icon}
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-bold text-white tracking-wide">
                        {opt.title}
                      </h4>
                      <p className="text-sm md:text-base text-neutral-400 font-light mt-1">
                        {opt.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
