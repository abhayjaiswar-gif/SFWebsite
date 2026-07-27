/*
 * Design: Arena Noir — Cinematic Sports Editorial
 * Why Sport page with dramatic hero and editorial-style content layout
 */
import { motion } from "framer-motion";
import { Heart, Brain, Users, Shield, Star, Target } from "lucide-react";

const reasons = [
  { icon: Heart, title: "Physical Health", desc: "Regular sport reduces obesity by 40%, improves cardiovascular health, and builds lifelong fitness habits in children.", stat: "40%", statLabel: "Obesity Reduction" },
  { icon: Brain, title: "Cognitive Development", desc: "Students who participate in sports show 15% higher academic scores, better concentration, and improved memory retention.", stat: "15%", statLabel: "Higher Scores" },
  { icon: Users, title: "Social Skills", desc: "Team sports teach cooperation, communication, conflict resolution, and empathy — skills that textbooks cannot.", stat: null },
  { icon: Shield, title: "Mental Resilience", desc: "Sports teach children to handle failure, overcome challenges, and build mental toughness that serves them throughout life.", stat: null },
  { icon: Star, title: "Self-Confidence", desc: "85% of students show measurable improvement in self-confidence and public speaking through structured sports participation.", stat: "85%", statLabel: "Confidence Boost" },
  { icon: Target, title: "Goal Setting", desc: "Athletes learn to set targets, measure progress, and celebrate achievements — a framework for success in every domain.", stat: null },
];

export default function WhySport() {
  return (
    <div className="pt-20">
      {/* Hero — Cinematic with sports imagery */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=1600&q=80"
            alt="Stadium lights"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/60 to-charcoal/95" />
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-charcoal"
          style={{ clipPath: "polygon(0 35%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 container pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Why Sport Matters</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-tight mb-6">
              Sport Builds <span className="text-gradient-gold">Better Humans</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Grassroots sport is not just about creating athletes. It's about creating resilient, confident, and capable human beings who lead in every field.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reasons — Featured + Regular grid */}
      <section className="py-24 bg-charcoal field-texture">
        <div className="container">
          {/* Featured stat — full width */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card-gold p-8 md:p-12 glow-hover overflow-hidden relative mb-8"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5" style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative">
              <div className="md:col-span-1 text-center md:text-left">
                <div className="stat-number text-7xl md:text-8xl text-gradient-gold">85%</div>
                <div className="text-gold font-body text-sm uppercase tracking-wider mt-2">Confidence Improvement</div>
              </div>
              <div className="md:col-span-2">
                <h3 className="font-heading font-bold text-white text-2xl mb-3">
                  Sport is the Greatest Teacher
                </h3>
                <p className="text-white/60 leading-relaxed text-base">
                  Students who participate in structured sports programs show 85% improvement in self-confidence and public speaking abilities. The skills they learn on the field — leadership, resilience, teamwork — become the foundation for success in every domain of life.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Regular cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass-card p-8 glow-hover group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <reason.icon className="text-gold" size={24} />
                  </div>
                  {reason.stat && (
                    <div className="text-right">
                      <div className="text-3xl font-heading font-bold text-gradient-gold">{reason.stat}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-wider">{reason.statLabel}</div>
                    </div>
                  )}
                </div>
                <h3 className="font-heading font-bold text-white text-xl mb-3">{reason.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Science section */}
      <section className="py-24 bg-graphite stadium-lights">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-gold" />
              <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">The Evidence</span>
              <div className="w-10 h-[3px] bg-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              The Science <span className="text-gradient-gold">Backs It</span>
            </h2>
            <p className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
              Decades of research from Harvard, WHO, and Indian educational institutions confirm what we've always known: structured sports education transforms children's physical, mental, and social development. Our programs are built on this evidence.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
