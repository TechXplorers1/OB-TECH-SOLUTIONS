import React from 'react';

const BrandLogo = ({ 
  className = "h-12", 
  isScrolled = true, 
  pathname = '/',
  isFooter = false
}) => {
  // Invert the text to perfectly white when on the transparent home header
  const shouldInvertText = !isScrolled && pathname === '/' && !isFooter;
  
  // Explicitly swap colors for perfect contrast
  const colorPrimary = shouldInvertText ? '#FFFFFF' : '#1C2B42'; // OB, Solutions
  const colorSecondary = shouldInvertText ? '#E2E8F0' : '#8F9AA8'; // TECH
  const colorTertiary = shouldInvertText ? '#CBD5E1' : '#6B7280'; // Bottom text
  const lineGradients = shouldInvertText 
    ? 'from-transparent via-white to-transparent opacity-60' 
    : 'from-transparent via-[#1C2B42] to-[#D97706] opacity-80';

  // Explicitly swap the Navy color in the SVG logo mark to White when on dark backgrounds
  const iconPrimary = shouldInvertText ? '#FFFFFF' : '#1C2B42';

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      
      {/* 1. LOGO MARK (Hexagon Keyhole) */}
      <img 
        src="/logo.jpeg" 
        alt="OB Tech Logo" 
        className={`h-[120%] sm:h-[130%] w-auto object-contain shrink-0 transition-all duration-300 ${shouldInvertText ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'drop-shadow-sm'}`} 
      />

      {/* 2. LOGO TEXT */}
      <div className={`flex flex-col justify-center transition-colors duration-300 ${shouldInvertText ? 'drop-shadow-md' : ''}`}>
        
        {/* Top Row: OB TECH */}
        <div className="flex items-center justify-center w-full gap-2 font-bold tracking-[0.05em] leading-none text-lg sm:text-xl lg:text-2xl mt-0.5">
          <span style={{ color: colorPrimary, transition: 'color 300ms' }}>OB</span>
          <span style={{ color: colorSecondary, transition: 'color 300ms' }}>TECH</span>
        </div>

        {/* Middle Row: - SOLUTIONS - */}
        <div className="flex items-center justify-between gap-2 mt-1 sm:mt-1.5 w-full">
          {/* Left Decorative Line */}
          <div className={`h-[2px] grow bg-gradient-to-r rounded-full transition-all duration-300 ${lineGradients}`}></div>
          
          <span style={{ color: colorPrimary, transition: 'color 300ms' }} className="text-[7.5px] sm:text-[9px] lg:text-[10px] font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase leading-none">
            Solutions
          </span>
          
          {/* Right Decorative Line */}
          <div className={`h-[2px] grow bg-gradient-to-l rounded-full transition-all duration-300 ${lineGradients}`}></div>
        </div>

        {/* Bottom Row: CYBERSECURITY | COMPLIANCE | CONSULTING */}
        <div style={{ color: colorTertiary, transition: 'color 300ms' }} className="mt-1.5 sm:mt-2 text-[5px] sm:text-[6px] lg:text-[7px] font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase text-center w-full pb-0.5 whitespace-nowrap">
          Cybersecurity &nbsp;|&nbsp; Compliance &nbsp;|&nbsp; Consulting
        </div>
      </div>

    </div>
  );
};

export default BrandLogo;
