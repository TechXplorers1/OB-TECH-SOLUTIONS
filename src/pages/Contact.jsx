import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send, ArrowRight, Lock } from 'lucide-react';

const ContactInfo = ({ icon: Icon, title, details, link }) => (
  <div className="flex gap-5 items-start">
    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
      <Icon className="w-6 h-6 text-blue-600" />
    </div>
    <div className="mt-1">
      <h4 className="text-brand-text font-bold mb-1.5">{title}</h4>
      {link ? (
        <a href={link} className="text-brand-muted hover:text-blue-600 transition-colors font-medium text-lg">{details}</a>
      ) : (
        <p className="text-brand-muted font-medium text-lg">{details}</p>
      )}
    </div>
  </div>
);

const Contact = () => {
  return (
    <div className="pt-32 pb-32 relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-sm font-semibold text-slate-700 mb-6">
            <Send className="w-4 h-4" />
            Let's Talk
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black mb-6 text-brand-text tracking-tight">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            Partner with us to architect a highly resilient compliance and security posture for your enterprise, built to scale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-brand-text mb-6">Contact Information</h2>
              <p className="text-brand-muted mb-8 leading-relaxed text-lg">
                Reach out immediately to schedule an executive consultation or learn precisely how our elite governance and compliance advisory services can protect your operations.
              </p>
            </div>
            
            <div className="space-y-10 bg-brand-secondary p-10 rounded-3xl border border-slate-100 shadow-sm">
              <ContactInfo 
                icon={Mail}
                title="Email Us directly"
                details="Info@obtech-solutions.com"
                link="mailto:Info@obtech-solutions.com"
              />
              <ContactInfo 
                icon={Phone}
                title="Call our headquarters"
                details="+1 (646) 623-5460"
                link="tel:+16466235460"
              />
              <ContactInfo 
                icon={Mail} 
                title="Executive Inquiries" 
                details="advisory@obtech-solutions.com" 
              />
            </div>
            <div className="p-8 border border-slate-200 rounded-[2rem] bg-slate-50">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Securing the world's most critical data</p>
              <div className="flex flex-wrap gap-4 opacity-50">
                {/* Simplified logos */}
                <span className="font-bold text-brand-text text-xl">ACME Corp</span>
                <span className="font-bold text-brand-text text-xl">GlobalTech</span>
                <span className="font-bold text-brand-text text-xl">Nexus</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7"
          >
            <form className="bg-white border border-slate-200 shadow-xl p-6 sm:p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] space-y-6 md:space-y-8 relative overflow-hidden">
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-text mb-4 md:mb-8 tracking-tight">Send a Confidential Message</h2>
              
              <div className="space-y-5 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700">Corporate Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                    placeholder="john@enterprise.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700">Security Requirement / Scope</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none appearance-none">
                    <option>Select an advisory area...</option>
                    <option>SOC 2 / ISO 27001 Readiness</option>
                    <option>FedRAMP Architecture</option>
                    <option>Privacy Engineering (GDPR/CCPA)</option>
                    <option>AI Governance</option>
                    <option>Other Consultation</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700">Confidential Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none"
                    placeholder="Briefly describe your current architecture and compliance goals..."
                  />
                </div>
              </div>
              
              <button 
                type="button"
                className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
              >
                Request Consultation
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <p className="text-xs text-slate-400 text-center flex items-center justify-center gap-2 mt-4">
                <Lock className="w-3 h-3" />
                Your information is highly secured and never shared.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
