import React, { useState } from 'react';
import { ArrowRight, Phone, MessageSquare, CheckSquare, X, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FinalCTA() {
  const [activeModal, setActiveModal] = useState<'quote' | 'consult' | 'compat' | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState('');
  const [notes, setNotes] = useState('');

  const handleModalOpen = (type: 'quote' | 'consult' | 'compat') => {
    setActiveModal(type);
    setFormSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
      // Reset fields
      setName('');
      setEmail('');
      setModel('');
      setNotes('');
    }, 1500);
  };

  return (
    <section id="final-cta" className="py-28 md:py-36 bg-[#1d1d1b] relative overflow-hidden">
      {/* Decorative top grid lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      
      {/* Immersive background glowing mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#0F52BA]/10 to-[#264D87]/10 rounded-full filter blur-[150px] opacity-70 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        {/* Title & Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="text-sm uppercase tracking-[0.4em] text-[#0F52BA] font-black block">
            TAKE THE LEAP TO ZERO EMISSIONS
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Ready to Convert <br className="hidden sm:inline" /> Your Vehicle?
          </h2>
          <p className="text-neutral-300 font-light text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed">
            Get a custom EV conversion solution tailored to your exact fleet, routing, and ground operational requirements.
          </p>
        </motion.div>

        {/* 3-Button Call-to-Actions (Desktop inline, mobile stacked) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {/* Button 1: Get a Quote */}
          <button
            onClick={() => handleModalOpen('quote')}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-[#0F52BA] hover:bg-[#264D87] text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-transparent transition-all duration-300 shadow-[0_0_20px_rgba(15,82,186,0.25)] hover:shadow-[0_0_25px_rgba(15,82,186,0.45)] cursor-pointer"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          {/* Button 2: Schedule a Consultation */}
          <button
            onClick={() => handleModalOpen('consult')}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-neutral-900 hover:bg-neutral-850 text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-neutral-800 hover:border-neutral-700 transition-all duration-300 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#0F52BA]" />
            <span>Schedule Consultation</span>
          </button>

          {/* Button 3: Check Compatibility */}
          <button
            onClick={() => handleModalOpen('compat')}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-neutral-900/40 hover:bg-neutral-900 text-white text-xs md:text-sm uppercase tracking-[0.22em] font-black px-8 py-5 rounded-xl border border-neutral-800/50 hover:border-neutral-750 transition-all duration-300 cursor-pointer"
          >
            <CheckSquare className="w-4 h-4 text-emerald-500" />
            <span>Check Compatibility</span>
          </button>
        </motion.div>

        {/* Informative trust banner */}
        <div className="mt-16 flex justify-center items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-mono">
          <span>• 100% Free Initial Feasibility Study</span>
          <span>• Certified Engineering Review</span>
        </div>

      </div>

      {/* Interactive Modal System for the CTAs */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-neutral-900 border border-neutral-800 p-8 md:p-10 rounded-3xl w-full max-w-xl relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Corner design pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#0F52BA]/10 to-transparent rounded-bl-full pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 text-neutral-400 hover:text-white transition-colors p-2 rounded-full hover:bg-neutral-800/50"
              >
                <X className="w-5 h-5" />
              </button>

              {formSubmitted ? (
                <div className="text-center py-10 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#0F52BA]/15 border border-[#0F52BA]/30 flex items-center justify-center text-[#0F52BA] mx-auto shadow-[0_0_20px_rgba(15,82,186,0.2)]">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                    Request Submitted!
                  </h3>
                  <p className="text-base text-neutral-300 font-light max-w-sm mx-auto leading-relaxed">
                    Thank you. Our senior ground support engineer has received your parameters and will get in touch via email within 24 hours.
                  </p>
                  <button
                    onClick={() => setActiveModal(null)}
                    className="bg-[#0F52BA] hover:bg-[#264D87] text-white text-xs uppercase tracking-[0.2em] font-bold px-8 py-4 rounded-xl mt-4"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                      {activeModal === 'quote' && 'Request conversion quote'}
                      {activeModal === 'consult' && 'Schedule a Consultation'}
                      {activeModal === 'compat' && 'Check Tractor Compatibility'}
                    </h3>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed mt-1">
                      {activeModal === 'quote' && 'Get a granular financial ROI and kit pricing assessment for your ground fleet.'}
                      {activeModal === 'consult' && 'Book a live 30-minute virtual conference with our product engineering team.'}
                      {activeModal === 'compat' && 'Verify whether your existing baggage tractor frames support standard EVK integration.'}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Name input */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-1.5 font-mono">
                        Contact Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Robert Vance"
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-3.5 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    {/* Email input */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-1.5 font-mono">
                        Work Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. rvance@vanceair.com"
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-3.5 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    {/* Model details */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-1.5 font-mono">
                        {activeModal === 'compat' ? 'Tractor Model / Frame Type' : 'Current Tractor Fleet Size'}
                      </label>
                      <input
                        type="text"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        placeholder={activeModal === 'compat' ? 'e.g. Harlan Classic, TLD, Charlatte' : 'e.g. 12 Units'}
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-3.5 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-1.5 font-mono">
                        Additional Notes / Special Request
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about daily run hours, climate, or battery demands..."
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-3 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors h-24 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#0F52BA] hover:bg-[#264D87] disabled:bg-neutral-800 text-white text-xs md:text-sm uppercase tracking-[0.25em] font-black py-4.5 rounded-xl border border-transparent transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>PROCESSING...</span>
                      </>
                    ) : (
                      <span>SEND REQUEST</span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
