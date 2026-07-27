/*
 * Design: Arena Noir — Cinematic Sports Editorial
 * Case Studies page with celebration imagery and editorial layout
 */
import { motion } from "framer-motion";
import { MapPin, GraduationCap, TrendingUp, Users, Trophy } from "lucide-react";

const cases = [
  {
    school: "Delhi Public School, R.K. Puram",
    city: "New Delhi",
    challenge: "Low student participation in sports (25%), no structured PE curriculum, poor facility utilisation.",
    solution: "Implemented full multi-sport program with 12 sports, deployed 8 certified coaches, established inter-house competitions.",
    results: { participation: "92%", attendance: "+15%", fitness: "Excellent", satisfaction: "4.8/5" },
  },
  {
    school: "Greenwood High International",
    city: "Bangalore",
    challenge: "Growing obesity rates, lack of competitive sports pathways, parent concerns about academic balance.",
    solution: "Launched structured fitness program with BMI tracking, created sports-academic balance framework, engaged parents through workshops.",
    results: { participation: "88%", attendance: "+22%", fitness: "Excellent", satisfaction: "4.9/5" },
  },
  {
    school: "Ryan International, Kandivali",
    city: "Mumbai",
    challenge: "No dedicated sports department, untrained PE teachers, zero inter-school participation.",
    solution: "Built complete sports department from scratch, trained existing staff, established inter-school tournament pathway.",
    results: { participation: "95%", attendance: "+18%", fitness: "Outstanding", satisfaction: "5.0/5" },
  },
];

export default function CaseStudies() {
  return (
    <div className="pt-20">
      {/* Hero — Cinematic with celebration imagery */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/manus-storage/casestudies-hero_ad587e41.jpg"
            alt="Students celebrating sports victory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/50 to-charcoal/95" />
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-charcoal"
          style={{ clipPath: "polygon(0 45%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 container pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Case Studies</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-tight mb-6">
              Real Schools, <span className="text-gradient-gold">Real Results</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              The proof is in the transformation. Here's how our programs have changed schools across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case study cards */}
      <section className="py-24 bg-charcoal field-texture">
        <div className="container">
          <div className="space-y-12">
            {cases.map((cs, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card glow-hover overflow-hidden relative"
              >
                {/* Diagonal gold accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gold/5" style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />

                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-forest/30 flex items-center justify-center">
                        <GraduationCap className="text-gold" size={20} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-white text-xl">{cs.school}</h3>
                        <div className="flex items-center gap-1 text-gold text-sm">
                          <MapPin size={12} />
                          {cs.city}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 mt-6">
                      <div>
                        <h4 className="text-red-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
                          <div className="w-6 h-[2px] bg-red-400/50" />
                          The Challenge
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-lime text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
                          <div className="w-6 h-[2px] bg-lime/50" />
                          Our Solution
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-forest/10 p-8 lg:p-12 border-l border-white/5">
                    <h4 className="text-gold text-xs font-semibold uppercase tracking-wider mb-6 flex items-center gap-2">
                      <div className="w-6 h-[2px] bg-gold/50" />
                      The Results
                    </h4>
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="text-lime" size={16} />
                          <span className="text-white/40 text-xs uppercase">Participation</span>
                        </div>
                        <div className="text-3xl font-heading font-bold text-white">{cs.results.participation}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="text-lime" size={16} />
                          <span className="text-white/40 text-xs uppercase">Attendance</span>
                        </div>
                        <div className="text-3xl font-heading font-bold text-lime">{cs.results.attendance}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Trophy className="text-gold" size={16} />
                          <span className="text-white/40 text-xs uppercase">Fitness</span>
                        </div>
                        <div className="text-3xl font-heading font-bold text-gold">{cs.results.fitness}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="text-gold" size={16} />
                          <span className="text-white/40 text-xs uppercase">Satisfaction</span>
                        </div>
                        <div className="text-3xl font-heading font-bold text-white">{cs.results.satisfaction}</div>
                      </div>
                    </div>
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
