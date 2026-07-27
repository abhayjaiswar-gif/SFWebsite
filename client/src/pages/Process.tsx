import { motion } from "framer-motion";
import { Target, BarChart3, BookOpen, Star, Clock, Sparkles, ArrowDown } from "lucide-react";

const steps = [
  { icon: Target, title: "Discovery", desc: "We begin with a comprehensive understanding of your school's unique needs, existing facilities, sports culture, and strategic goals. This phase includes stakeholder interviews, facility audits, and benchmarking against best practices.", color: "text-gold" },
  { icon: BarChart3, title: "School Assessment", desc: "Our expert team conducts a thorough assessment of your current sports programs, infrastructure, coaching quality, student participation rates, and fitness levels. We identify gaps and opportunities for transformation.", color: "text-lime" },
  { icon: BookOpen, title: "Programme Design", desc: "Based on the assessment, we design a custom sports education curriculum aligned with NEP 2020, tailored to your school's specific needs, facilities, and student demographics.", color: "text-gold" },
  { icon: Star, title: "Implementation", desc: "We deploy certified coaches, install necessary equipment, establish sports infrastructure, and begin the structured sports program. Our team manages the entire execution so your school staff can focus on academics.", color: "text-lime" },
  { icon: Clock, title: "Measurement", desc: "Regular KPIs, fitness assessments, participation tracking, and progress reports ensure transparency. We provide monthly dashboards to school leadership and parents.", color: "text-gold" },
  { icon: Sparkles, title: "Continuous Improvement", desc: "Our programs evolve based on data, feedback, and emerging best practices. We continuously optimise the sports curriculum to ensure maximum impact and student engagement.", color: "text-lime" },
];

export default function Process() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Our Process</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              A Proven <span className="text-gradient-gold">Journey</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Our 6-step transformation process ensures every school receives a world-class sports education program, customised to their unique context.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="absolute left-7 top-full w-px h-12 bg-gradient-to-b from-gold/30 to-transparent" />
                )}
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center">
                    <step.icon className={step.color} size={24} />
                  </div>
                  <div className="glass-card p-8 flex-1 glow-hover">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-gold font-body text-sm font-bold uppercase tracking-wider">Step {i + 1}</span>
                      <div className="h-px bg-gold/20 flex-1" />
                    </div>
                    <h3 className="font-heading font-bold text-white text-2xl mb-3">{step.title}</h3>
                    <p className="text-white/60 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
