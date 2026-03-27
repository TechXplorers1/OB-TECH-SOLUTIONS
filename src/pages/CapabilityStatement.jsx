import React from 'react';
import { motion } from 'framer-motion';
import { Check, FileText, Shield } from 'lucide-react';

const CapabilitySection = ({ title, items, description, image }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    className="bg-white border border-slate-200 rounded-3xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden flex flex-col h-full"
  >
    <div className="h-48 w-full relative">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
      <div className="absolute bottom-4 left-6 right-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>
    </div>
    
    <div className="p-8 md:p-10 flex-grow flex flex-col">
      <p className="text-brand-muted mb-8 text-base leading-relaxed">{description}</p>
      <div className="h-px w-full bg-slate-100 mb-8 mt-auto" />
      <ul className="space-y-5">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mt-0.5 border border-blue-100">
              <Check className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <span className="text-brand-text font-semibold text-sm leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const CapabilityStatement = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-blue-700 mb-6 shadow-sm">
            <FileText className="w-4 h-4" />
            Capabilities & Qualifications
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-brand-text tracking-tight">
            Capability <span className="text-gradient">Statement</span>
          </h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            Highly specialized engineering expertise driving global security maturity, deep compliance framework alignment, and comprehensive enterprise risk mitigation.
          </p>
        </div>

        {/* Core Competencies Box */}
        <div className="mb-16 md:mb-24 bg-white p-6 sm:p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 pb-4 md:pb-6 border-b border-slate-100">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100 shrink-0">
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-brand-text">Core Competencies</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {[
              "Privacy Engineering",
              "Data Protection",
              "Cybersecurity Risk & Compliance (GRC)",
              "AI Governance & Compliance",
              "Vendor Risk Management",
              "Cloud Security Architecture"
            ].map((competency) => (
              <div key={competency} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span className="text-brand-text text-lg font-medium">{competency}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Framework Tags */}
        <div className="mb-24 bg-white p-6 sm:p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-200">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Demonstrated Expertise Across Target Frameworks</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            {['NIST RMF', 'NIST SP 800-53', 'NIST CSF 2.0', 'GDPR', 'FedRAMP (High/Moderate)', 'ISO 27001', 'ISO 27701 (Privacy)', 'CCPA/CPRA', 'SOC 2 Type II', 'HIPAA / HITECH', 'EU AI Act', 'CMMC 2.0'].map((tag) => (
              <span key={tag} className="px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold tracking-wide text-brand-text shadow-sm hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          <CapabilitySection 
            title="Privacy Engineering & Data Protection" 
            description="Operationalizing complex global privacy mandates (GDPR, CCPA) right into technical workflows. We go beyond legal drafting to guarantee structural data protection standard alignment via engineering."
            image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80"
            items={[
              "Comprehensive Data Flow Mapping & Enterprise Data Inventory construction via automated discovery tools",
              "Data Protection Impact Assessments (DPIAs / PIAs) on high-risk processing operations",
              "Privacy by Design (PbD) Engineering Implementation into CI/CD pipelines",
              "Cross-Border Data Transfer Mechanisms (SCCs, Binding Corporate Rules) operationalization",
              "Subject Access Request (DSAR) Architecture & Automation for massive scale consumer platforms"
            ]}
          />
          <CapabilitySection 
            title="Cybersecurity Risk & Compliance (GRC)" 
            description="Achieving and sustaining absolute enterprise-grade security baselines required by the Federal Government (FedRAMP/CMMC) and Fortune 500 (SOC 2/ISO)."
            image="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80"
            items={[
              "NIST Risk Management Framework (RMF) full lifecycle execution for Federal Information Systems",
              "NIST SP 800-53 / 800-171 Control Selection, Tailoring, and Technical Implementation",
              "FedRAMP Readiness & Continuous Authorization (ConMon) Support program generation",
              "Security Architecture Reviews & Threat Modeling via STRIDE methodologies",
              "Enterprise Continuous Monitoring Strategy & Execution for persistent threat environments"
            ]}
          />
          <CapabilitySection 
            title="AI Governance & Compliance" 
            description="Securing the rapid deployment of Artificial Intelligence against emerging global regulatory frameworks without stifling corporate innovation."
            image="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80"
            items={[
              "AI Model Risk, Fairness & Algorithmic Bias Assessments utilizing open-source validation frameworks",
              "AI Regulatory Compliance Strategy mapped directly to the EU AI Act and NIST AI RMF",
              "Strict Data Provenance tracking & Training Data Validation Audits for LLMs",
              "Ethical AI Framework Integration & Generative AI Corporate Usage Policy Drafting"
            ]}
          />
          <CapabilitySection 
            title="Vendor Risk Management" 
            description="Securing your digital supply chain by aggressively identifying and mitigating deeply nested third-party and sub-processor risks."
            image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80"
            items={[
              "Third-Party Security Architecture & Infrastructure thorough reviews and scoring",
              "Subprocessor Agreement & Data Processing Agreement (DPA) Technical Validation",
              "Supply Chain Cybersecurity Dependency Assessments to prevent cascading compromise",
              "Creation of Continuous Vendor Automated Monitoring Programs via standardized API integrations"
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default CapabilityStatement;
