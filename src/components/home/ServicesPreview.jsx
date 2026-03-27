import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, BrainCircuit, FileSearch, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPreview = () => {
  const services = [
    {
      title: "Privacy Engineering",
      description: "We map exponentially growing data flows and bake robust privacy requirements natively into your software engineering lifecycles. Go beyond theoretical compliance.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80",
      icon: Lock,
      link: "/services"
    },
    {
      title: "Cybersecurity Compliance",
      description: "Architecting zero-trust networks and guiding infrastructure through the rigorous demands of NIST RMF, FedRAMP, and ISO 27001 via engineering-led implementations.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80",
      icon: ShieldCheck,
      link: "/services"
    },
    {
      title: "AI Governance & Risk",
      description: "Safely innovate with AI. We assess LLM vulnerabilities, deploy responsible usage frameworks, validate data provenance, and ensure compliance with the EU AI Act.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80",
      icon: BrainCircuit,
      link: "/services"
    },
    {
      title: "Vendor Risk Management",
      description: "Automate third-party risk assessments, execute sub-processor contract alignment reviews, and establish continuous, scalable vendor lifecycle monitoring programs.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
      icon: FileSearch,
      link: "/services"
    }
  ];

  return (
    <section className="py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-brand-text tracking-tight"
          >
            Specialized <span className="text-gradient">Advisory Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-muted text-xl max-w-3xl mx-auto leading-relaxed"
          >
            We translate impossibly complex compliance mandates into actionable, scalable technical controls. Our suite of advisory services delivers robust governance mapped to your exact operational infrastructure.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden min-h-[300px] sm:min-h-[350px] md:min-h-[450px] border border-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              
              <div className="absolute inset-0 p-6 sm:p-8 md:p-10 flex flex-col justify-end z-10">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 md:mb-6 border border-white/20 transform tracking-tight transition-transform duration-300 group-hover:-translate-y-2">
                  <service.icon className="w-6 h-6 md:w-7 md:h-7 text-blue-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 transform transition-transform duration-300 group-hover:-translate-y-2">{service.title}</h3>
                <p className="text-slate-300 leading-relaxed mb-4 md:mb-6 transform transition-all duration-300 group-hover:-translate-y-2 text-sm md:text-base">{service.description}
                </p>
                <Link to={service.link} className="inline-flex items-center gap-2 font-bold text-blue-400 group-hover:text-blue-300 transition-colors w-fit">
                  Explore complete capabilities
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
