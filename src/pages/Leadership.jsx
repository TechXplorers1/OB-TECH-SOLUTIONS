import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 md:hidden" />
            <img 
              src="/Baron Boateng.jpeg" 
              alt="Baron Boateng" 
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-6 left-6 z-20 md:hidden">
              <h2 className="text-3xl font-bold text-white mb-1">Baron Boateng</h2>
              <h3 className="text-blue-300 font-bold uppercase tracking-wider text-sm">Founder</h3>
            </div>
          </div>
          
          <div className="w-full md:w-3/5 p-10 md:p-16 relative z-10 flex flex-col justify-center bg-white">
            <div className="hidden md:block mb-8">
              <h2 className="text-4xl font-black text-brand-text mb-2 tracking-tight">Baron Boateng</h2>
              <h3 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Founder</h3>
            </div>
            
            <div className="space-y-6 text-brand-muted text-lg leading-relaxed mb-10">
              <p>
                Baron Boateng is the Founder of OB Tech Solutions and a trusted advisor in data privacy, AI governance, and cybersecurity. He specializes in architecting privacy-by-design frameworks and guiding organizations through complex regulatory and emerging technology landscapes with precision and efficiency.
              </p>
              <p>
                With deep expertise across cloud ecosystems, AI-driven platforms, and enterprise risk management, Baron partners with organizations to operationalize privacy, strengthen governance, and safeguard sensitive data at scale.
              </p>
              <p>
                As a proud U.S. Army veteran, he brings a disciplined, mission-driven approach to every engagement—delivering strategic clarity, resilience, and trust in an increasingly complex digital world.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Naresh PN — Offshore Manager */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-5xl mx-auto mt-16 bg-white border border-slate-200 shadow-2xl rounded-[3rem] overflow-hidden flex flex-col md:flex-row-reverse relative"
        >
          {/* Accent bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 via-indigo-600 to-blue-600 z-20" />

          <div className="w-full md:w-2/5 aspect-[4/5] md:aspect-auto relative bg-slate-100">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 md:hidden" />
            <img
              src="/Naresh PN.jpeg"
              alt="Naresh PN"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-6 left-6 z-20 md:hidden">
              <h2 className="text-3xl font-bold text-white mb-1">Naresh PN</h2>
              <h3 className="text-cyan-300 font-bold uppercase tracking-wider text-sm">Offshore Manager</h3>
            </div>
          </div>

          <div className="w-full md:w-3/5 p-10 md:p-16 relative z-10 flex flex-col justify-center bg-white">
            <div className="hidden md:block mb-8">
              <h2 className="text-4xl font-black text-brand-text mb-2 tracking-tight">Naresh PN</h2>
              <h3 className="text-cyan-600 font-bold tracking-widest uppercase text-sm">Offshore Manager</h3>
            </div>

            <div className="space-y-6 text-brand-muted text-lg leading-relaxed mb-10">
              <p>
                Naresh PN serves as the Offshore Manager at OB Tech Solutions, overseeing all offshore operations from end to end. He is the central force that ensures seamless coordination between global teams, maintaining the highest standards of quality, efficiency, and delivery across every offshore engagement.
              </p>
              <p>
                With a strong foundation in project management and cross-functional team leadership, Naresh drives operational excellence by aligning offshore workflows with the company's strategic objectives. His hands-on approach bridges communication gaps, accelerates timelines, and keeps complex multi-region projects on track.
              </p>
              <p>
                Naresh's ability to manage people, processes, and priorities in dynamic offshore environments makes him an indispensable pillar of OB Tech Solutions—ensuring that every offshore function runs with precision, accountability, and a relentless focus on results.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leadership;
