import React from 'react';
import { motion } from 'framer-motion';
import { Target, Shield, Zap, TrendingUp, Users, Building, ChevronRight } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24 relative bg-brand-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-blue-700 mb-6 shadow-sm">
            <Building className="w-4 h-4" />
            Corporate Identity
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8 text-brand-text tracking-tight">
            About <span className="text-gradient">OB Tech Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-muted leading-relaxed">
            Bridging the massive gap between abstract regulatory requirements and modern enterprise engineering. We turn compliance into a competitive advantage.
          </p>
        </motion.div>

        {/* Hero Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden mb-16 md:mb-24 relative shadow-2xl border border-slate-200"
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" 
            alt="Corporate Office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6 sm:p-8 md:p-12">
            <div className="max-w-3xl">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 md:mb-4">Securing the Modern Enterprise</h3>
              <p className="text-slate-200 text-base md:text-lg">Founded on the principle that genuine security requires deep technical rigor, not just impressive paperwork.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-16 items-start mb-24 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 md:space-y-8 text-base md:text-lg text-brand-muted leading-relaxed"
          >
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
                <Target className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-text">Corporate Overview</h2>
            </div>
            
            <p>
              OB TECH SOLUTIONS is a premier advisory firm specializing in Governance, Risk, and Compliance (GRC), Data Privacy, and Cybersecurity architecture. We partner exclusively with organizations operating in highly regulated, complex environments—ranging from healthcare and decentralized finance to global SaaS and federal contracting.
            </p>
            <p>
              The traditional compliance consulting model is fundamentally broken. It relies on delivering massive spreadsheets, theoretical policies, and "check-the-box" audits that do little to actually secure an organization's cloud infrastructure or engineering pipelines. We aggressively disrupt this model by ensuring that <strong>compliance equals genuine, engineered security</strong>. We bridge the critical valley between abstract regulatory text (such as the GDPR or NIST SP 800-53) and concrete, scalable cloud controls.
            </p>
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm mt-8">
              <h4 className="text-lg md:text-xl font-bold text-brand-text mb-4">Our Track Record</h4>
              <ul className="space-y-3 md:space-y-4 text-sm md:text-base">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>15+ Years</strong> of combined executive experience in federal frameworks.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>100% Audit Pass Rate</strong> across all clients undergoing formal 3PAO assessments.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Global Reach</strong>, mapping overlapping international laws into singular common control architectures.</span>
                </li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div className="h-[250px] md:h-[300px] rounded-3xl overflow-hidden shadow-lg border border-slate-200 hidden sm:block mb-8">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80" alt="Team consulting" className="w-full h-full object-cover" />
            </div>

            <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-800 p-8 sm:p-10 md:p-14 rounded-3xl relative overflow-hidden text-white shadow-xl">
              <div className="absolute top-0 right-0 p-6 opacity-10 hidden sm:block">
                <Shield className="w-48 h-48 md:w-64 md:h-64 text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Our Mission</h3>
                <p className="text-lg md:text-xl lg:text-2xl font-medium leading-relaxed mb-8 md:mb-10 italic text-blue-50">
                  "To architect highly resilient enterprises by seamlessly integrating security, privacy, and compliance directly into the DNA of modern digital operations."
                </p>
                
                <div className="flex flex-wrap gap-3 md:gap-4">
                  <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/20 backdrop-blur-md text-xs md:text-sm font-semibold border border-white/20">Operational Excellence</span>
                  <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/20 backdrop-blur-md text-xs md:text-sm font-semibold border border-white/20">Engineering First</span>
                  <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/20 backdrop-blur-md text-xs md:text-sm font-semibold border border-white/20">Absolute Integrity</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text mb-4 md:mb-6">What Makes Us <br className="sm:hidden" /><span className="text-gradient">Fundamentally Different</span></h2>
            <p className="text-brand-muted text-lg md:text-xl">We differentiate ourselves by moving beyond theoretical advice and focusing relentlessly on practical, engineering-first execution.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 transition-all duration-300 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 md:mb-8 group-hover:bg-blue-600 transition-colors">
                <Zap className="w-7 h-7 md:w-8 md:h-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-brand-text mb-3 md:mb-4">Engineering-led Analysts</h4>
              <p className="text-brand-muted leading-relaxed text-base md:text-lg">We don't just hand over static spreadsheets. We deeply understand modern cloud architecture (AWS, Azure, GCP) and work directly with your DevSecOps teams to implement actual technical controls, secure container configurations, and CI/CD pipelines.</p>
            </div>
            
            <div className="bg-white border border-slate-200 p-6 sm:p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-indigo-300 transition-all duration-300 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 md:mb-8 group-hover:bg-indigo-600 transition-colors">
                <Users className="w-7 h-7 md:w-8 md:h-8 text-indigo-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-brand-text mb-3 md:mb-4">Unified Strategic Vision</h4>
              <p className="text-brand-muted leading-relaxed text-base md:text-lg">Instead of treating privacy, cybersecurity, and AI governance as isolated silos requiring duplicate work, we provide a unified operational methodology that solves for multiple overlapping frameworks (e.g. SOC 2 + ISO 27001 + GDPR) simultaneously via a common control framework.</p>
            </div>
            
            <div className="bg-white border border-slate-200 p-6 sm:p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-cyan-300 transition-all duration-300 group">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-cyan-50 flex items-center justify-center mb-6 md:mb-8 group-hover:bg-cyan-600 transition-colors">
                <TrendingUp className="w-7 h-7 md:w-8 md:h-8 text-cyan-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-brand-text mb-3 md:mb-4">Built for Enterprise Delivery</h4>
              <p className="text-brand-muted leading-relaxed text-base md:text-lg">We respect the extremely aggressive cadence of the modern enterprise. Our methodologies are specifically designed to accelerate your time-to-compliance, severely minimizing operational friction to unblock massive enterprise sales cycles without slowing product delivery.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
