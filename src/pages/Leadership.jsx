import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Mail, Users } from 'lucide-react';

const Leadership = () => {
  return (
    <div className="pt-32 pb-32 relative overflow-hidden bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-blue-700 mb-6 shadow-sm">
            <Users className="w-4 h-4" />
            Executive Team
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 text-brand-text tracking-tight">
            Our <span className="text-gradient">Leadership</span>
          </h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            Guided by enterprise industry veterans committed to elevating corporate security, privacy, and compliance standards globally.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto bg-white border border-slate-200 shadow-2xl rounded-[3rem] overflow-hidden flex flex-col md:flex-row relative"
        >
          {/* Subtle gradient accent bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 z-20" />
          
          <div className="w-full md:w-2/5 aspect-[4/5] md:aspect-auto relative bg-slate-100">
            {/* Image placeholder overlay for mobile readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 md:hidden" />
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80" 
              alt="Baron Boateng" 
              className="w-full h-full object-cover object-top"
            />
            {/* Mobile name overlay */}
            <div className="absolute bottom-6 left-6 z-20 md:hidden">
              <h2 className="text-3xl font-bold text-white mb-1">Baron Boateng</h2>
              <h3 className="text-blue-300 font-bold uppercase tracking-wider text-sm">Founder & Managing Partner</h3>
            </div>
          </div>
          
          <div className="w-full md:w-3/5 p-10 md:p-16 relative z-10 flex flex-col justify-center bg-white">
            <div className="hidden md:block mb-8">
              <h2 className="text-4xl font-black text-brand-text mb-2 tracking-tight">Baron Boateng</h2>
              <h3 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Founder & Managing Partner</h3>
            </div>
            
            <div className="space-y-6 text-brand-muted text-lg leading-relaxed mb-10">
              <p>
                Baron brings over 15 years of highly specialized experience in enterprise cybersecurity architecture, complex regulatory compliance, and global data privacy operations. Prior to founding OB Tech Solutions, he spearheaded international compliance initiatives for Fortune 500 organizations, successfully navigating and implementing complex regulatory landscapes including the NIST Risk Management Framework, FedRAMP, and the European Union's GDPR.
              </p>
              <p>
                His professional philosophy centers heavily on <strong>"Compliance as Code"</strong>—the deep-rooted belief that true enterprise security is not found in static documentation, but in hardened, engineering-led technical controls that scale securely alongside rapid business innovation. 
              </p>
              <p>
                Under his leadership, OB Tech Solutions has achieved a 100% audit success rate for its clients, transforming bureaucratic compliance hurdles into streamlined, competitive business advantages.
              </p>
            </div>
            
            <div className="flex gap-4 border-t border-slate-100 pt-8 mt-auto">
              <a href="#" className="flexItems-center justify-center w-12 h-12 rounded-full bg-slate-50 border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-500 transition-all shadow-sm flex items-center">
                <Globe className="w-5 h-5 mx-auto" />
              </a>
              <a href="mailto:Baron@obtech-solutions.com" className="flexItems-center justify-center w-12 h-12 rounded-full bg-slate-50 border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-500 transition-all shadow-sm flex items-center">
                <Mail className="w-5 h-5 mx-auto" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leadership;
