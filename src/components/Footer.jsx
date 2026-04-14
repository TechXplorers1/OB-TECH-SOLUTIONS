import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import BrandLogo from './BrandLogo';

const Footer = () => {
  return (
    <footer className="bg-brand-secondary border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="inline-flex mb-6 group">
              <BrandLogo 
                className="h-12 md:h-16" 
                isFooter={true} 
                isScrolled={true} 
              />
            </Link>
            <p className="text-brand-muted leading-relaxed max-w-md">
              We provide highly specialized Governance, Risk, and Compliance (GRC) advisory services. From embedding privacy into enterprise design systems to ensuring your technical controls exceed regulatory requirements securely, efficiently, and at scale.
            </p>
          </div>
          
          <div>
            <h4 className="text-brand-text font-bold mb-6">Explore Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-brand-muted hover:text-blue-600 font-medium transition-colors text-sm">Privacy Engineering</Link></li>
              <li><Link to="/services" className="text-brand-muted hover:text-blue-600 font-medium transition-colors text-sm">Cybersecurity Compliance</Link></li>
              <li><Link to="/services" className="text-brand-muted hover:text-blue-600 font-medium transition-colors text-sm">AI Governance & Risk</Link></li>
              <li><Link to="/services" className="text-brand-muted hover:text-blue-600 font-medium transition-colors text-sm">Vendor Risk Management</Link></li>
              <li><Link to="/capability-statement" className="text-brand-muted hover:text-blue-600 font-medium transition-colors text-sm mt-2 block pt-2 border-t border-slate-200">View Capability Statement</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-text font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-brand-muted text-sm group">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <a href="mailto:Info@obtech-solutions.com" className="hover:text-blue-600 font-medium transition-colors break-all">Info@obtech-solutions.com</a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted text-sm group">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <a href="tel:+14692646625" className="hover:text-blue-600 font-medium transition-colors">+1 (469) 264-6625</a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted text-sm group">
                <FaWhatsapp className="w-5 h-5 text-green-500 shrink-0" />
                <a href="https://wa.me/14692646625" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 font-medium transition-colors">WhatsApp: +1 (469) 264-6625</a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted text-sm group">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="font-medium">Texas, USA</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-sm font-medium">
            &copy; {new Date().getFullYear()} OB Tech Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-brand-muted hover:text-blue-600 text-sm font-medium transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-brand-muted hover:text-blue-600 text-sm font-medium transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
