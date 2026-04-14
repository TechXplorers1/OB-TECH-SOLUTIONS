import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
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
              Privacy <span className="text-gradient">Policy</span>
            </h1>
            <p className="text-brand-muted text-lg">
              Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="space-y-10 text-brand-muted text-base md:text-lg leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">1. Introduction</h2>
              <p>
                At OB Tech Solutions ("we", "our", or "us"), we are deeply committed to safeguarding the privacy and security of your personal data. As a premier Governance, Risk, and Compliance (GRC) advisory firm, we hold ourselves to the highest standards of data protection, ensuring alignment with global privacy frameworks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">2. Information We Collect</h2>
              <p className="mb-3">We collect information that you voluntarily provide to us when you express interest in obtaining information about our services, or otherwise contact us. This may include:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Contact Information:</strong> First name, last name, corporate email address, and phone number.</li>
                <li><strong>Professional Information:</strong> Job title, company name, security requirements, and scope of requested advisory services.</li>
                <li><strong>Communications:</strong> Any confidential messages or details you provide when using our contact forms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">3. How We Use Your Information</h2>
              <p className="mb-3">We process your information for purposes based on legitimate business interests, the fulfillment of our contract with you, compliance with our legal obligations, and/or your consent. Specifically, we use your data to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to your inquiries and schedule executive consultations.</li>
                <li>Deliver requested advisory services, such as SOC 2, ISO 27001 readiness, and FedRAMP architecture.</li>
                <li>Send administrative information strictly related to our business operations.</li>
                <li>Improve and secure our website infrastructure.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">4. Data Security & Retention</h2>
              <p>
                Security is embedded in our DNA. We implement robust, engineering-led technical and organizational security measures designed to protect the security of any personal information we process. Your data is never sold to third parties and is retained only for as long as it is necessary for the purposes set out in this privacy policy or to comply with legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">5. Third-Party Services</h2>
              <p>
                We may use carefully vetted third-party service providers (such as Web3Forms for securely transmitting contact requests). These providers are bound by strict confidentiality and data processing agreements that adhere to industry-leading standards.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">6. Your Privacy Rights</h2>
              <p>
                Depending on your geographic location (e.g., under GDPR or CCPA), you may have the right to request access to the personal information we collect from you, change that information, or delete it in some circumstances. To exercise these rights, please contact our data privacy office.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">7. Contact Us</h2>
              <p>
                If you have questions or comments about this policy or our privacy engineering practices, you may email us directly at:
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

export default PrivacyPolicy;
