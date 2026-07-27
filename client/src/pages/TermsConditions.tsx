import { motion } from "framer-motion";

export default function TermsConditions() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Legal</p>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white">Terms & Conditions</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container max-w-4xl">
          <div className="space-y-8 text-white/70 leading-relaxed">
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">1. Acceptance of Terms</h2>
              <p>By accessing and using the Marcos Quay Sports Foundation website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">2. Services</h2>
              <p>Marcos Quay Sports Foundation provides sports education consulting and programme management services to schools. The information on this website is for informational purposes and does not constitute a binding offer or contract. All service engagements are subject to separate agreements between Marcos Quay and the partnering institution.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">3. Intellectual Property</h2>
              <p>All content on this website, including text, graphics, logos, images, and software, is the property of Marcos Quay Sports Foundation and is protected by applicable intellectual property laws. You may not reproduce, distribute, or modify any content without our prior written consent.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">4. Limitation of Liability</h2>
              <p>Marcos Quay Sports Foundation shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our website or services. Our liability is limited to the maximum extent permitted by applicable law.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">5. Governing Law</h2>
              <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from or relating to these terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-4">6. Modifications</h2>
              <p>We reserve the right to modify these Terms and Conditions at any time. Updated terms will be posted on this page, and continued use of our website constitutes acceptance of the modified terms.</p>
            </div>
            <p className="text-white/40 text-sm pt-4">Last updated: January 2026</p>
          </div>
        </div>
      </section>
    </div>
  );
}
