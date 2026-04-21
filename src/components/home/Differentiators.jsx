import React from 'react';
import { motion } from 'framer-motion';
import { Target, Layers, Briefcase, Zap } from 'lucide-react';

const Differentiators = () => {
  const diffs = [
    { 
      title: "Privacy + Security Engineering", 
      desc: "Unlike siloed consultancies, we construct unified governance models. We solve for GDPR, SOC 2, CMMC, and NIST simultaneously, drastically reducing operational overhead and duplicate audit fatigue.", 
      icon: Layers 
    },
    { 
      title: "Deep Framework Mapping", 
      desc: "Our architects provide native framework mappings for the most complex enterprise regulatory environments. We translate massive compliance stacks into a single, executable common control framework.", 
      icon: Target 
    },
    { 
      title: "Implementation-Focused Delivery", 
      desc: "We don't just advise; we engineer actionable solutions. We write the configurations, build the data flow maps, and work with your DevSecOps teams to close structural gaps definitively.", 
      icon: Zap 
    },
    { 
      title: "Premium Enterprise Rigor", 
      desc: "Consultancy excellence tailored specifically for high-complexity, massive scale operations. We bring seasoned boardroom presence combined with deep technical precision.", 
      icon: Briefcase 
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-blue-100/50 border border-blue-200 text-xs md:text-sm font-semibold text-blue-800 mb-6">
              Our Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-8 text-brand-text tracking-tight">
              Why Fortune 500s <br className="sm:hidden" /><span className="text-gradient">Choose Us</span>
            </h2>
            <p className="text-brand-muted text-xl mb-10 leading-relaxed">
              In a crowded market of "check-the-box" auditors, we provide consulting that fundamentally works in the real world. Our deliverables are precise, engineered blueprints designed for immediate enterprise integration. We build resilient compliance engines that accelerate your business.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {diffs.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 transition-all duration-300 group"
              >
                <div className="text-blue-600 mb-6 bg-slate-50 border border-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <item.icon className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-brand-text mb-4 text-xl">{item.title}</h4>
                <p className="text-sm text-brand-muted leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentiators;
