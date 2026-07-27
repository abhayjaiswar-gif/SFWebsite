import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Legal</p>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white">Privacy Policy</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container max-w-4xl">
          <div className="space-y-8 text-white/70 leading-relaxed">
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">1. Information We Collect</h2>
              <p>We collect personal information that you voluntarily provide when you interact with our website, including your name, email address, phone number, school name, and your role within the school. This information is collected solely for the purpose of providing consultation services and communicating about our sports education programs.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">2. How We Use Your Information</h2>
              <p>We use the information collected to respond to your consultation requests, provide information about our programs, send relevant communications about our services, and improve our website and services. We will never sell or share your personal information with third parties for marketing purposes.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">3. Data Protection</h2>
              <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. All data is stored securely and accessed only by authorised personnel.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">4. Cookies</h2>
              <p>Our website may use cookies to improve your browsing experience and to analyse website traffic. You can control cookie settings through your browser preferences. We do not use cookies to collect personally identifiable information without your consent.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">5. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal information at any time. You may also opt out of receiving communications from us. To exercise these rights, please contact us at the email address provided on our Contact page.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">6. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.</p>
            </div>
            <p className="text-white/40 text-sm pt-4">Last updated: January 2026</p>
          </div>
        </div>
      </section>
    </div>
  );
}
