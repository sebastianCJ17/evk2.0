import { useScroll, useTransform, motion, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

interface ScrollLineProps {
  sections: { id: string; label: string }[];
}

export default function ScrollLine({ sections }: ScrollLineProps) {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [sections]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div 
      className="fixed left-6 md:left-12 lg:left-24 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center"
      style={{ height: '55vh' }}
      id="scroll-spine-container"
    >
      {/* Background track line */}
      <div className="absolute top-0 bottom-0 w-[2px] bg-neutral-800 rounded-full overflow-hidden">
        {/* Animated progressive line */}
        <motion.div 
          className="w-full bg-gradient-to-b from-[#0F52BA] via-[#264D87] to-[#666a66] origin-top rounded-full"
          style={{ 
            height: '100%',
            scaleY: scaleY,
            boxShadow: '0 0 10px rgba(15, 82, 186, 0.5)'
          }} 
        />
      </div>

      {/* Interactive nodes */}
      <div className="relative h-full flex flex-col justify-between items-center py-2">
        {sections.map((section, idx) => {
          const isActive = activeSection === section.id;
          return (
            <div 
              key={section.id} 
              className="group relative flex items-center justify-center cursor-pointer"
              onClick={() => scrollTo(section.id)}
            >
              {/* Glow aura */}
              {isActive && (
                <motion.div 
                  layoutId="activeGlow"
                  className="absolute w-7 h-7 bg-[#0F52BA]/25 rounded-full blur-sm"
                  transition={{ type: "spring", stiffness: 150, damping: 20 }}
                />
              )}

              {/* Node Dot */}
              <motion.div
                animate={{
                  scale: isActive ? 1.4 : 1,
                  backgroundColor: isActive ? '#0F52BA' : '#1d1d1b',
                  borderColor: isActive ? '#fff' : '#666a66',
                }}
                transition={{ duration: 0.3 }}
                className="w-3.5 h-3.5 rounded-full border-2 border-neutral-600 bg-neutral-900 z-10 transition-colors"
                style={{
                  boxShadow: isActive ? '0 0 12px #0F52BA' : 'none'
                }}
              />

              {/* Tooltip text (revealed on hover or when active) */}
              <div 
                className={`absolute left-7 pl-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap ${
                  isActive ? 'sm:opacity-100' : ''
                }`}
              >
                <div className="bg-[#1d1d1b]/95 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-neutral-300 border border-neutral-800 rounded shadow-2xl">
                  <span className={`mr-1.5 font-bold ${isActive ? 'text-[#0F52BA]' : 'text-neutral-500'}`}>
                    0{idx + 1}
                  </span>
                  <span className={isActive ? 'text-white font-medium' : 'text-neutral-400'}>
                    {section.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
