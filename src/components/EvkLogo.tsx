import React from 'react';
import uploadedLogo from '../assets/images/logo.png';

interface EvkLogoProps {
  className?: string;
  light?: boolean;
  align?: 'left' | 'center' | 'right';
  hideSubtitle?: boolean;
}

export default function EvkLogo({ 
  className = 'h-10', 
  light = false, 
  align = 'center',
  hideSubtitle = false 
}: EvkLogoProps) {
  const alignmentClass = align === 'left' ? 'items-start' : align === 'right' ? 'items-end' : 'items-center justify-center';
  const textAlignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center';

  return (
    <div className={`flex flex-col select-none ${alignmentClass} ${className}`}>
      {/* Real uploaded logo image */}
      <img 
        src={uploadedLogo} 
        alt="EVK Logo" 
        className="w-auto h-full max-h-full object-contain"
        referrerPolicy="no-referrer"
      />
      
      {/* Subtitle Text with elegant font size and tracking (only shown if not hidden) */}
      {!hideSubtitle && (
        <span 
          className={`text-[11px] md:text-sm font-black uppercase tracking-[0.4em] mt-3 transition-colors ${textAlignClass}`}
          style={{ color: light ? '#E5E5E5' : '#1d1d1b', fontFamily: '"Outfit", "Inter", sans-serif' }}
        >
          ELECTRIC CONVERSION KITS
        </span>
      )}
    </div>
  );
}

