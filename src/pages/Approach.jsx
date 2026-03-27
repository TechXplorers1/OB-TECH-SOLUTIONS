import React from 'react';
import { motion } from 'framer-motion';
import { Search, BarChart3, Wrench, ShieldCheck, Repeat } from 'lucide-react';

const ApproachStep = ({ num, title, subtitle, desc, icon: Icon }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white border border-slate-200 rounded-[2rem] md:rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-8 items-start"
  >
    {/* Large muted number background */}
    <span className="absolute -top-2 -right-2 md:-top-4 md:-right-4 text-7xl md:text-[8rem] font-black text-slate-50 select-none z-0">
      {num}
    </span>

    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 z-10 relative">
      <Icon className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
    </div>

    <div className="z-10 flex-1 space-y-3 md:space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
        <h3 className="text-2xl md:text-3xl font-black text-brand-text">{title}</h3>
        <span className="text-blue-600 font-bold hidden sm:block">•</span>
        <h4 className="text-base md:text-lg font-bold text-blue-600 mt-1 sm:mt-0">{subtitle}</h4>
      </div>
      
      <p className="text-brand-muted leading-relaxed text-base md:text-lg whitespace-pre-line">{desc}</p>
    </div>
  </motion.div>
);

const Approach = () => {
  return (
    <div className="pt-32 pb-32 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-brand-text tracking-tight">
            Our Execution <span className="text-blue-600">Methodology</span>
          </h1>
          <p className="text-xl text-brand-muted leading-relaxed max-w-3xl mx-auto">
            We utilize a highly structured, five-phase process designed specifically to transition complex organizations from reactive firefighting to proactive, automated governance.
          </p>
        </div>

        <div className="space-y-8">
          <ApproachStep 
            num="1"
            title="Assess"
            subtitle="Absolute visibility into data flows and regulatory scope."
            desc={`We map your entire operational environment. We identify where critical data resides, trace its complex flow through your internal systems and vendors, and determine which global regulatory frameworks apply.\n\nDeliverables: Enterprise Data Inventory, Flow Maps, Compliance Scope Document`}
            icon={Search}
          />
          
          <ApproachStep 
            num="2"
            title="Analyze"
            subtitle="Diagnostic gap analysis vs. target frameworks."
            desc={`By comparing your current architectural posture against stringent target standards like NIST SP 800-53 and SOC 2, we identify critical misconfigurations. We prioritize findings based on actual business risk.\n\nDeliverables: Capability Maturity Assessment, Annotated Control Gap Matrix`}
            icon={BarChart3}
          />
          
          <ApproachStep 
            num="3"
            title="Implement"
            subtitle="Engineering execution: Deploy technical controls."
            desc={`We work directly with your DevSecOps and operations teams to architect and deploy practical solutions. We configure data loss prevention rules, refine access controls, and actively drive execution.\n\nDeliverables: Technical Architecture Blueprints, System Security Plan (SSP)`}
            icon={Wrench}
          />
          
          <ApproachStep 
            num="4"
            title="Validate"
            subtitle="Rigorous stress-testing and audit readiness."
            desc={`Before formal auditors arrive, we aggressively stress-test implemented controls through simulated assessments and thorough evidentiary artifact reviews, ensuring complete certification readiness.\n\nDeliverables: Tabletop Exercise Reports, Pre-Audit Readiness Sign-off`}
            icon={ShieldCheck}
          />
          
          <ApproachStep 
            num="5"
            title="Sustain"
            subtitle="Continuous monitoring and architectural adaptation."
            desc={`We build continuous monitoring dashboards to ensure your security posture adapts securely to new feature launches, infrastructure changes, and rapidly evolving global threat landscapes.\n\nDeliverables: Continuous Monitoring Strategy, Vendor Risk Management Automation`}
            icon={Repeat}
          />
        </div>
      </div>
    </div>
  );
};

export default Approach;
