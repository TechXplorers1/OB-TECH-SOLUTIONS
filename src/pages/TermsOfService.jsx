import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService = () => {
  return (
    <div className="pt-32 pb-24 relative bg-slate-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-10 md:p-16 shadow-xl border border-slate-200"
        >
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-brand-text mb-6 tracking-tight">
              Terms of <span className="text-gradient">Service</span>
            </h1>
            <p className="text-brand-muted text-lg">
              Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="space-y-10 text-brand-muted text-base md:text-lg leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the OB Tech Solutions website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">2. Description of Services</h2>
              <p>
                OB Tech Solutions provides highly specialized Governance, Risk, and Compliance (GRC) advisory services. These services are intended exclusively for organizational and enterprise use to architect compliance and security postures. All consultations and architectures discussed are advisory in nature.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">3. Professional Disclaimer</h2>
              <p>
                Our services, including but not limited to discussions regarding IT compliance (SOC 2, ISO 27001, FedRAMP, etc.) and privacy engineering (GDPR, CCPA), do not constitute legal advice. You should consult with your own legal counsel to ensure that your organization fully meets all applicable legal and regulatory requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">4. Intellectual Property</h2>
              <p>
                All content present on this site, including but not limited to text, graphics, logos, images, and software, is the property of OB Tech Solutions and is protected by copyright and intellectual property laws. Reproduction, redistribution, or unauthorized use without explicit written consent is strictly prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">5. Confidentiality</h2>
              <p>
                We operate with absolute integrity. Any proprietary information, data architectures, or business strategies disclosed to OB Tech Solutions during consultations or advisory engagements will be treated with strict confidentiality in accordance with mutual Non-Disclosure Agreements (NDAs).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">6. Limitation of Liability</h2>
              <p>
                In no event shall OB Tech Solutions, nor its directors, employees, partners, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">7. Governing Law</h2>
              <p>
                These Terms shall be governed and construed in accordance with the laws of the State of Texas, United States, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">8. Changes to Terms</h2>
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">9. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              <p className="font-bold text-brand-text mt-2">
                <a href="mailto:Info@obtech-solutions.com" className="hover:text-blue-600 transition-colors">Info@obtech-solutions.com</a>
              </p>
              <p className="font-bold text-brand-text mt-1">
                OB Tech Solutions<br/>
                Texas, USA
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;
