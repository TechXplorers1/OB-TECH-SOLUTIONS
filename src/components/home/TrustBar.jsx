import React from 'react';

const TrustBar = () => {
  return (
    <section className="border-b border-slate-200 bg-white py-12 relative z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center">Engineered to comply with</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">NIST</span>
            </div>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">GDPR</span>
            </div>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">FedRAMP</span>
            </div>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">ISO 27001</span>
            </div>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">SOC 2</span>
            </div>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
              <span className="font-poppins font-black text-2xl text-slate-800 tracking-tight">CMMC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
