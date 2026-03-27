import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield, Target } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 md:p-14 lg:p-20 relative overflow-hidden shadow-2xl border border-slate-700">
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden sm:block">
            <Shield className="w-48 h-48 md:w-64 md:h-64 text-blue-400" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6 md:space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/10 border border-white/20 text-xs md:text-sm font-semibold text-blue-300">
                <Target className="w-3 h-3 md:w-4 md:h-4" />
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-8 text-white tracking-tight">
                Engineered for <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Absolute Resilience</span>
              </h2>
              <div className="space-y-4 md:space-y-6 text-slate-300 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                <p>
                  OB TECH SOLUTIONS is a premier advisory firm providing highly specialized Governance, Risk, and Compliance (GRC), Data Privacy, and Cybersecurity methodologies. We partner with organizations operating in complex, heavily regulated environments to ensure that compliance enables growth rather than stalling it.
                </p>
                <p>
                  Unlike traditional consultancies that deliver static spreadsheets and theoretical policies, we translate intricate compliance mandates into actionable, scalable technical controls. Our engineering-focused approach empowers your business to build secure products, enter new markets, and innovate with absolute confidence.
                </p>
              </div>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-100 font-medium text-sm md:text-base">Bespoke Enterprise Framework Alignment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-100 font-medium text-sm md:text-base">Continuous Compliance Monitoring Strategies</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-100 font-medium text-sm md:text-base">Dedicated Team of Industry Veterans</span>
                </li>
              </ul>

              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-blue-500 transition-all border border-blue-500 hover:-translate-y-1 shadow-[0_0_20px_rgba(37,99,235,0.3)] w-full sm:w-auto"
              >
                Learn more about us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="aspect-[4/3] sm:aspect-video lg:aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative group border border-slate-600">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80" 
                  alt="Cybersecurity Consulting" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-100" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
