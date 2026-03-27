import React from 'react';
import { motion } from 'framer-motion';
import { Search, BarChart3, Wrench, ShieldCheck, Repeat } from 'lucide-react';

const ApproachFlow = () => {
  const steps = [
    { 
      title: "Assess", 
      description: "Map data flows & regulatory scope precisely.", 
      icon: <Search className="w-7 h-7" /> 
    },
    { 
      title: "Analyze", 
      description: "Identify severe vulnerabilities & compliance gaps.", 
      icon: <BarChart3 className="w-7 h-7" /> 
    },
    { 
      title: "Implement", 
      description: "Deploy scalable technical & administrative controls.", 
      icon: <Wrench className="w-7 h-7" /> 
    },
    { 
      title: "Validate", 
      description: "Rigorous stress-testing for absolute audit readiness.", 
      icon: <ShieldCheck className="w-7 h-7" /> 
    },
    { 
      title: "Sustain", 
      description: "Continuous monitoring for evolving threat landscapes.", 
      icon: <Repeat className="w-7 h-7" /> 
    }
  ];

  return (
    <section className="py-24 relative bg-white border-y border-slate-100">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-text">Our Proven <span className="text-gradient">Approach</span></h2>
          <p className="text-brand-muted text-lg max-w-3xl mx-auto leading-relaxed">
            We follow a systematic, battle-tested methodology to move organizations from reactive firefighting to building a proactive, sustainable compliance architecture that scales.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-4 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex flex-col items-center flex-1 w-full relative"
            >
              <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-lg flex items-center justify-center text-blue-600 mb-6 relative z-10 group cursor-default hover:border-blue-300 hover:shadow-blue-100/50 transition-all duration-300">
                {step.icon}
                {/* Connector line for mobile */}
                {index !== steps.length - 1 && (
                  <div className="h-full w-px absolute top-20 bg-gradient-to-b from-blue-200 to-transparent lg:hidden" />
                )}
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-3 text-center">{step.title}</h3>
              <p className="text-brand-muted text-sm text-center max-w-[200px] leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachFlow;
