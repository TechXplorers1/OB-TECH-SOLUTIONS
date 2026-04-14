import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-36 pb-12 overflow-hidden bg-slate-900">
      {/* Absolute Full-Width Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
          alt="Corporate Enterprise Background" 
          className="w-full h-full object-cover object-center"
        />
        {/* Deep gradient overlay for text legibility and premium feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold text-blue-300 mb-8 border-l-4 border-l-blue-500 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Trusted Enterprise GRC & Cybersecurity
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-8 text-white leading-[1.1]">
              Engineered Security.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Absolute Compliance.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed border-l-2 border-slate-600 pl-6">
              We help Fortune 500 organizations and hyper-growth enterprises embed comprehensive privacy, cybersecurity, and AI governance standards directly into their operational DNA—securely, efficiently, and at scale.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-500 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-500 hover:border-blue-400 hover:-translate-y-1"
              >
                Schedule Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center hover:-translate-y-1"
              >
                Partner Capabilities
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-semibold text-slate-400 uppercase tracking-widest">
              <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-500" /> Engineering-led Audits</div>
              <div className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-500" /> Global Framework Alignment</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
