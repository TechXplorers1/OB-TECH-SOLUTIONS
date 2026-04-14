import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ShieldCheck, BrainCircuit, FileSearch, CheckCircle2 } from 'lucide-react';

const ServiceSection = ({ title, problem, solution, outcome, details, image, icon: Icon, reversed }) => (
  <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-stretch py-24 border-b border-slate-200 last:border-0`}>
    <motion.div 
      initial={{ opacity: 0, x: reversed ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex-1 space-y-8 flex flex-col justify-center"
    >
      <div className="flex items-center gap-4">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 shadow-sm">
          <Icon className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold text-brand-text">{title}</h2>
      </div>
      
      <div className="space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-l-red-500 shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10 opacity-50" />
          <h4 className="text-sm font-bold text-red-600 uppercase tracking-wider mb-3">The Enterprise Problem</h4>
          <p className="text-brand-muted leading-relaxed text-lg">{problem}</p>
        </div>
        
        <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-l-blue-500 shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 opacity-50" />
          <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Our Engineered Solution</h4>
          <p className="text-brand-text font-medium leading-relaxed mb-6 text-lg">{solution}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map((detail, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm text-brand-muted font-medium">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex-1 w-full flex flex-col h-full gap-6"
    >
      <div className="flex-1 rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden group min-h-[300px] md:min-h-[400px] lg:min-h-[500px] relative">
        <img 
          src={image} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 z-10">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3">
            <div className="w-2 h-6 md:h-8 bg-blue-500 rounded-full" />
            Execution Deliverables
          </h3>
          <ul className="space-y-3 md:space-y-4">
            {[
              "Executive summary & board-level reporting",
              "Technical gap analysis documented against controls",
              "Architectural blueprints for active remediation",
              "Continuous monitoring strategy definition"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm md:text-base text-slate-200 font-medium bg-white/10 p-3 md:p-3.5 rounded-xl backdrop-blur-md border border-white/10">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-emerald-50 p-6 md:p-8 rounded-2xl border-l-4 border-l-emerald-500 shadow-sm border border-emerald-100 shrink-0">
        <h4 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-3">Measurable Business Outcome</h4>
        <p className="text-emerald-950 font-bold leading-relaxed text-lg">{outcome}</p>
      </div>
    </motion.div>
  </div>
);

const Services = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-xs md:text-sm font-semibold text-blue-700 mb-6">
            Core Competencies
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8 text-brand-text tracking-tight"
          >
            Specialized <br className="sm:hidden" /><span className="text-gradient">Advisory Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-brand-muted leading-relaxed max-w-3xl mx-auto"
          >
            We deliver robust, engineering-focused governance strategies mapped to global standards like NIST, FedRAMP, and ISO 27001. We protect your critical assets without slowing down your deployment pipelines.
          </motion.p>
        </div>

        <ServiceSection 
          title="Privacy Engineering"
          problem="Modern organizations struggle to map exponentially growing data flows. Traditional consultancies draft privacy policies, but fail to bake those requirements natively into fast-paced software engineering lifecycles. This disconnect creates massive technical debt, shadow IT, and risks severe regulatory penalties under GDPR, CCPA, and emerging global privacy laws."
          solution="We conduct rigorous Data Protection Impact Assessments (DPIAs) and operationalize Privacy-by-Design directly within your CI/CD infrastructure. We bridge the gap between legal mandates and technical execution."
          details={[
            "Data flow mapping & automated asset inventories",
            "Cross-border data transfer mechanisms (SCCs)",
            "Subject Access Request (DSAR) architecture",
            "Consent management platform engineering"
          ]}
          outcome="Accelerated global product launches with definitively proven, built-in regulatory compliance, dramatically reduced legal liability, and enhanced consumer trust."
          image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
          icon={Lock}
          reversed={false}
        />

        <ServiceSection 
          title="Cybersecurity Compliance"
          problem="Meeting enterprise-scale regulatory baselines—such as the NIST Risk Management Framework (RMF), FedRAMP, and ISO 27001—requires immense documentation, strict technical control validation, and architectural shifts that rapidly overwhelm internal security teams."
          solution="We drive formal framework execution from readiness assessment through continuous authorization. We act as an integrated extension of your security team, shouldering the heavy lifting of mapping thousands of controls to your cloud infrastructure."
          details={[
            "Pre-audit capability maturity modeling",
            "System Security Plan (SSP) generation",
            "NIST SP 800-53 implementation & tailoring",
            "Zero-trust network architecture alignment"
          ]}
          outcome="Achieve and maintain target maturity levels with zero friction, successfully passing intense 3PAO audits and unlocking extremely lucrative federal and enterprise B2B revenue channels."
          image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80"
          icon={ShieldCheck}
          reversed={true}
        />

        <ServiceSection 
          title="AI Governance & Risk"
          problem="Rapid enterprise AI adoption introduces entirely novel risks around data poisoning, model bias, algorithmic hallucinations, and intellectual property leakage. Simultaneously, organizations must navigate sweeping, rapidly changing regulations like the EU AI Act without a clear roadmap."
          solution="We execute specialized AI risk assessments and deploy responsible AI usage frameworks. We audit model provenance, validate training data pipelines, and establish guardrails for safe generative AI deployment."
          details={[
            "Algorithmic bias testing & fairness metrics",
            "EU AI Act & NIST AI RMF strategy mapping",
            "LLM deployment security architecture reviews",
            "Generative AI Acceptable Use Policy drafting"
          ]}
          outcome="Safe, ethical, and fully governed AI operationalization that protects proprietary intellectual property while seamlessly anticipating and complying with sweeping global AI regulations."
          image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80"
          icon={BrainCircuit}
          reversed={false}
        />

        <ServiceSection 
          title="Vendor Risk Management"
          problem="Third-party vulnerabilities are the leading cause of massive enterprise data breaches. Yet, manually assessing hundreds or thousands of external vendors takes too much time, stalls critical procurement processes, and drains internal security resources."
          solution="We design and automate comprehensive Third-Party Risk Management (TPRM) programs. We streamline risk tiering, execute deep contract reviews, and establish continuous, scalable vendor lifecycle monitoring methodologies."
          details={[
            "Automated vendor risk tiering frameworks",
            "Sub-processor & DPA tactical agreement reviews",
            "Third-party penetration test validation",
            "Continuous supply chain risk monitoring"
          ]}
          outcome="A highly fortified digital supply chain featuring measurable risk reduction, accelerated procurement cycles, and complete, real-time visibility into your extended third-party attack surface."
          image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80"
          icon={FileSearch}
          reversed={true}
        />
      </div>
    </div>
  );
};

export default Services;
