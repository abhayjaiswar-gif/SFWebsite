import { motion } from "framer-motion";
import { GraduationCap, Heart, Users, BarChart3, Shield, Star } from "lucide-react";

const benefits = [
  { icon: GraduationCap, title: "Academic Improvement", stat: "15%", desc: "Students active in structured sports programs show 15% higher academic scores through improved focus, memory, and cognitive performance." },
  { icon: Heart, title: "Health & Fitness", stat: "40%", desc: "Regular physical activity through our programs reduces childhood obesity by 40% and significantly improves cardiovascular health." },
  { icon: Users, title: "Leadership Development", stat: "70%", desc: "Team sports develop natural leaders. Research shows 70% of Fortune 500 CEOs played competitive sports in school." },
  { icon: BarChart3, title: "Better Attendance", stat: "20%", desc: "Schools with structured sports programs see 20% improvement in daily attendance rates as students are motivated to come to school." },
  { icon: Shield, title: "Behaviour Improvement", stat: "60%", desc: "Disciplined sports training reduces behavioural incidents by 60% across participating schools, creating safer environments." },
  { icon: Star, title: "Confidence & Self-Esteem", stat: "85%", desc: "Students who participate in sports show 85% improvement in self-confidence and public speaking abilities." },
];

export default function Benefits() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Benefits</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              Transforming <span className="text-gradient-gold">Every Dimension</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Our sports education programs deliver measurable improvements across academic, health, behavioural, and social dimensions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-8 glow-hover group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <b.icon className="text-gold" size={28} />
                  </div>
                  <div className="text-3xl font-heading font-black text-gradient-gold">{b.stat}</div>
                </div>
                <h3 className="font-heading font-bold text-white text-xl mb-3">{b.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
