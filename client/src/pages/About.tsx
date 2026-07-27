/*
 * Design: Arena Noir — Cinematic Sports Editorial
 * About page with sports imagery, diagonal section cuts, and asymmetric layouts
 */
import { motion } from "framer-motion";
import { Users, Target, Sparkles, Award } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero — Cinematic with image */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=1600&q=80"
            alt="Children running on sports field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/50 to-charcoal/90" />
          <div className="absolute inset-0 hero-overlay-left" />
        </div>
        {/* Diagonal bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-charcoal clip-diagonal-hero"
          style={{ clipPath: "polygon(0 40%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 container pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-3xl"
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">About Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-tight mb-6">
              Transforming Schools Through <span className="text-gradient-gold">Sport</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-2xl">
              Marcos Quay Sports Foundation is an educational and social impact organisation dedicated to helping schools across India transform their sports programs through structured, measurable, and scalable sports education.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story — Asymmetric 2-column */}
      <section className="py-24 md:py-32 bg-charcoal field-texture">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-[3px] bg-gold" />
                <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">Our Story</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6 leading-tight">
                From a <span className="text-gradient-gold">Vision</span> to a Movement
              </h2>
              <p className="text-white/60 leading-relaxed mb-6 text-base">
                Founded with a singular vision — to make world-class sports education accessible to every school in India — Marcos Quay Sports Foundation has grown from a small initiative into one of India's most impactful sports education organisations.
              </p>
              <p className="text-white/60 leading-relaxed mb-6 text-base">
                Over 10 years, we have worked with 150+ schools across 20+ cities, impacting 50,000+ students through structured sports programs, certified coaching, and comprehensive school sports management.
              </p>
              <p className="text-white/60 leading-relaxed text-base">
                Our approach is simple yet transformative: we don't just teach sport — we use sport to build better schools, better students, and a better India.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: "50,000+", desc: "Students Impacted", big: true },
                  { icon: Target, label: "150+", desc: "Schools Partnered", big: false },
                  { icon: Sparkles, label: "18+", desc: "Sports Offered", big: false },
                  { icon: Award, label: "10+", desc: "Years of Impact", big: true },
                ].map((item, i) => (
                  <div key={i} className={`glass-card p-6 text-center glow-hover ${item.big ? "row-span-1" : ""}`}>
                    <item.icon className="text-gold mx-auto mb-3" size={item.big ? 32 : 24} />
                    <div className={`stat-number text-gradient-gold ${item.big ? "text-4xl" : "text-3xl"} mb-1`}>{item.label}</div>
                    <div className="text-xs text-white/50 font-body uppercase tracking-wider">{item.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values — Large editorial cards */}
      <section className="py-24 md:py-32 bg-graphite stadium-lights">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-gold" />
              <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">Our Foundation</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white">
              Built on <span className="text-gradient-gold">Purpose</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Mission", text: "To transform Indian schools into centres of sporting excellence through structured, measurable, and scalable sports education programs." },
              { title: "Vision", text: "A future where every child in India has access to world-class sports education, regardless of their school's resources or location." },
              { title: "Values", text: "Excellence, Integrity, Innovation, and Inclusion. We believe sport is the greatest teacher of life skills." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="glass-card-gold p-8 md:p-10 glow-hover relative overflow-hidden"
              >
                {/* Diagonal accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gold/5" style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />
                <h3 className="font-heading font-bold text-gold text-lg uppercase tracking-wider mb-6 relative">{item.title}</h3>
                <p className="text-white/70 leading-relaxed text-base relative">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
