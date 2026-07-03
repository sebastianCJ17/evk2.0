import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function DownloadCenter() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    vehicleType: 'Baggage Tug',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [downloadingFile, setDownloadingFile] = useState<string | null>(null);

  const files = [
    { name: 'Product Brochure', size: '4.2 MB', tag: 'BROCHURE' },
    { name: 'Installation Guide', size: '12.8 MB', tag: 'MANUAL' },
    { name: 'Vehicle Compatibility Guide', size: '2.1 MB', tag: 'COMPATIBILITY' },
    { name: 'Technical Specifications', size: '1.5 MB', tag: 'DATASHEET' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const triggerDownload = (fileName: string) => {
    if (status !== 'success') {
      // Prompt user to fill form first
      const formEl = document.getElementById('download-form-box');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Pulse animation or feedback can be done
      }
      return;
    }

    setDownloadingFile(fileName);
    setTimeout(() => {
      setDownloadingFile(null);
      // Simulate real file download prompt
      alert(`Preparing download for: EVK_${fileName.replace(/\s+/g, '_')}_2026.pdf`);
    }, 1200);
  };

  return (
    <section id="downloads" className="py-24 md:py-32 bg-[#1d1d1b] relative overflow-hidden">
      {/* Structural background elements */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <span className="text-sm uppercase tracking-[0.35em] text-[#0F52BA] font-extrabold block mb-4">
            RESOURCES & SPECIFICATIONS
          </span>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6"
            style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}
          >
            Download Center
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg md:text-xl max-w-3xl">
            Access certified blueprint drawings, compatibility guides, and comprehensive datasheets. Provide your details below to unlock immediate downloads.
          </p>
        </div>

        {/* Form and Cards Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Files listing (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5 justify-center">
            <h3 className="text-xs uppercase tracking-[0.25em] text-neutral-500 font-bold mb-2">
              Available Documents {status !== 'success' && <span className="text-[#0F52BA] lowercase font-normal">(Unlock via form)</span>}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {files.map((file, idx) => (
                <div
                  key={idx}
                  onClick={() => triggerDownload(file.name)}
                  className={`p-6 rounded-2xl border transition-all duration-350 flex flex-col justify-between h-48 select-none group cursor-pointer ${
                    status === 'success'
                      ? 'bg-neutral-900 border-neutral-800 hover:border-[#0F52BA] hover:shadow-[0_0_20px_rgba(15,82,186,0.15)]'
                      : 'bg-neutral-900/30 border-neutral-900 opacity-60 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 group-hover:text-white transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-[#666a66] font-bold">
                      {file.tag}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug group-hover:text-[#0F52BA] transition-colors">
                      {file.name}
                    </h4>
                    
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-neutral-500 font-mono">{file.size} // PDF</span>
                      
                      <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-400 font-bold">
                        {downloadingFile === file.name ? (
                          <span className="text-[#0F52BA] flex items-center gap-1.5">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            PREPARING...
                          </span>
                        ) : status === 'success' ? (
                          <span className="text-[#0F52BA] flex items-center gap-1 group-hover:translate-y-0.5 transition-transform">
                            DOWNLOAD
                            <Download className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="text-neutral-500 text-[10px]">LOCKED</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Lead Capture Form Box (5 cols) */}
          <div id="download-form-box" className="lg:col-span-5">
            <div className="bg-neutral-900/40 border border-neutral-800 p-8 md:p-10 rounded-3xl h-full flex flex-col justify-between">
              
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 flex flex-col items-center justify-center h-full space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-[#0F52BA]/10 border border-[#0F52BA]/20 flex items-center justify-center text-[#0F52BA] mb-2 shadow-[0_0_25px_rgba(15,82,186,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                    Access Granted!
                  </h3>
                  <p className="text-base md:text-lg text-neutral-300 font-light max-w-sm leading-relaxed mx-auto">
                    Thank you. All documents have been unlocked. Click on any document card to start downloading.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-xs uppercase tracking-[0.2em] font-bold text-[#0F52BA] hover:text-white transition-colors"
                  >
                    Register another fleet vehicle
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2" style={{ fontFamily: '"Outfit", "Inter", sans-serif' }}>
                      Unlock Document Access
                    </h3>
                    <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed mb-6">
                      Fill out this quick form to instantly unlock all vehicle engineering specs and guides.
                    </p>

                    {status === 'error' && (
                      <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center gap-3 text-sm font-medium mb-6">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>Please complete all fields correctly.</span>
                      </div>
                    )}

                    <div className="space-y-5">
                      {/* Name input */}
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-2 font-mono">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. John Doe"
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-4 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors"
                          required
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-2 font-mono">
                          Corporate Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. jdoe@airport.com"
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-4 text-base text-white placeholder-neutral-600 focus:outline-none transition-colors"
                          required
                        />
                      </div>

                      {/* Vehicle selection */}
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-2 font-mono">
                          Primary Vehicle Type
                        </label>
                        <select
                          name="vehicleType"
                          value={formData.vehicleType}
                          onChange={handleInputChange}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-[#0F52BA] rounded-xl px-5 py-4 text-base text-white focus:outline-none transition-colors"
                        >
                          <option value="Baggage Tug">GSE Baggage Tractor</option>
                          <option value="Belt Loader">Tarmac Belt Loader</option>
                          <option value="Cargo Tractor">Cargo Tractor</option>
                          <option value="Utility Vehicle">Industrial Utility Vehicle</option>
                          <option value="Other">Other Ground Support</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-[#0F52BA] hover:bg-[#264D87] disabled:bg-neutral-800 text-white text-xs md:text-sm uppercase tracking-[0.25em] font-black py-5 rounded-xl border border-transparent transition-all duration-300 shadow-[0_0_15px_rgba(15,82,186,0.2)] hover:shadow-[0_0_20px_rgba(15,82,186,0.4)] mt-8 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>UNLOCKING SYSTEM...</span>
                      </>
                    ) : (
                      <span>UNLOCK DOCUMENTS</span>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
