import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FinalCta = () => {
  return (
    <section className="py-16 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-brand-secondary rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-16 lg:p-20 text-center relative overflow-hidden border border-slate-100 shadow-xl"
        >
          {/* subtle background accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 text-brand-text leading-tight tracking-tight">
              Ready to engineer your <br className="hidden sm:block" /><span className="text-blue-600">compliance posture?</span>
            </h2>
            <p className="text-lg md:text-xl text-brand-muted mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
              Partner with OB Tech Solutions to architect a world-class governance strategy that protects your data and enables business agility.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 md:px-10 md:py-5 rounded-2xl font-bold text-base md:text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/25 w-full sm:w-auto"
            >
              Book a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCta;
