/*
 * Design: Arena Noir — Cinematic Sports Editorial
 * Contact page with dramatic stadium imagery and editorial form layout
 */
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", school: "", role: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Thank you! We'll be in touch soon.");
    setFormData({ name: "", email: "", phone: "", school: "", role: "", message: "" });
  };

  return (
    <div className="pt-20">
      {/* Hero — Cinematic with stadium imagery */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/manus-storage/contact-hero_c1450d52.jpg"
            alt="Stadium floodlights"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal/95" />
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-charcoal"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 container pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Contact Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-tight mb-6">
              Let's <span className="text-gradient-gold">Start the Conversation</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Ready to transform your school's sports program? Our team is standing by to design your championship strategy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-charcoal field-texture">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-[3px] bg-gold" />
                <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">Book a Consultation</span>
              </div>
              <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8 leading-tight">
                Tell Us About Your <span className="text-gradient-gold">School</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Full Name *</label>
                    <input
                      type="text" required value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors text-sm"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Email *</label>
                    <input
                      type="email" required value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors text-sm"
                      placeholder="email@school.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Phone</label>
                    <input
                      type="tel" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors text-sm"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">School Name *</label>
                    <input
                      type="text" required value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors text-sm"
                      placeholder="School name"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Your Role *</label>
                  <select
                    required value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-gold/50 focus:outline-none transition-colors text-sm"
                  >
                    <option value="" className="bg-charcoal">Select your role</option>
                    <option value="owner" className="bg-charcoal">School Owner</option>
                    <option value="principal" className="bg-charcoal">Principal</option>
                    <option value="director" className="bg-charcoal">School Director</option>
                    <option value="trustee" className="bg-charcoal">Trustee</option>
                    <option value="csr" className="bg-charcoal">CSR Manager</option>
                    <option value="government" className="bg-charcoal">Government Official</option>
                    <option value="other" className="bg-charcoal">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Message</label>
                  <textarea
                    rows={4} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors text-sm resize-none"
                    placeholder="Tell us about your school's sports needs..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gold text-charcoal font-bold py-4 rounded-xl hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20"
                >
                  Book Consultation
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-[3px] bg-gold" />
                <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">Get in Touch</span>
              </div>

              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Office Address", value: "Mumbai, Maharashtra, India" },
                  { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX" },
                  { icon: Mail, label: "Email", value: "hello@marcosquay.com" },
                  { icon: Clock, label: "Working Hours", value: "Mon - Fri: 9:00 AM - 6:00 PM" },
                ].map((item, i) => (
                  <div key={i} className="glass-card p-5 flex items-center gap-4 glow-hover">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-gold" size={18} />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs uppercase tracking-wider">{item.label}</div>
                      <div className="text-white text-sm font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick stats */}
              <div className="glass-card-gold p-8 text-center glow-hover">
                <div className="text-gold font-body text-sm uppercase tracking-wider mb-4">The Marcos Quay Difference</div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="stat-number text-3xl text-gradient-gold">24h</div>
                    <div className="text-xs text-white/50 mt-1">Response Time</div>
                  </div>
                  <div>
                    <div className="stat-number text-3xl text-gradient-gold">Free</div>
                    <div className="text-xs text-white/50 mt-1">Consultation</div>
                  </div>
                  <div>
                    <div className="stat-number text-3xl text-gradient-gold">150+</div>
                    <div className="text-xs text-white/50 mt-1">Schools Trust Us</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
