import { motion } from "framer-motion";
import { Handshake, Building2, Landmark, Star } from "lucide-react";

const partnerCategories = [
  {
    icon: Handshake,
    title: "School Partners",
    desc: "We partner with leading private schools, government schools, and education groups across India.",
    partners: ["Delhi Public School Society", "Ryan Education Group", "Podar Education Network", "Greenwood Education Group", "Oakridge International Schools"],
  },
  {
    icon: Building2,
    title: "CSR Partners",
    desc: "Corporate social responsibility partnerships that fund sports education in underprivileged schools.",
    partners: ["Tata Trusts", "Reliance Foundation", "Infosys Foundation", "HDFC Parivartan", "Adani Foundation"],
  },
  {
    icon: Landmark,
    title: "Government Collaborations",
    desc: "Working with state and central government bodies to implement sports education at scale.",
    partners: ["Ministry of Education (Govt. of India)", "National Sports University", "Khelo India Programme", "State Education Departments", "District Sports Authorities"],
  },
];

export default function Partners() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Partners</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              Building <span className="text-gradient-gold">Together</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              We collaborate with schools, corporations, and government bodies to create lasting impact through sports education.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="space-y-16">
            {partnerCategories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <cat.icon className="text-gold" size={24} />
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-white text-2xl">{cat.title}</h2>
                    <p className="text-white/50 text-sm">{cat.desc}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.partners.map((partner, j) => (
                    <div key={j} className="glass-card px-6 py-4 flex items-center gap-3 glow-hover">
                      <Star className="text-gold flex-shrink-0" size={14} />
                      <span className="text-white/70 text-sm font-body">{partner}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
