/*
 * Design: Arena Noir — Cinematic Sports Editorial
 * Schools page with aerial campus imagery and asymmetric card layout
 */
import { motion } from "framer-motion";
import { MapPin, Users, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const schoolCards = [
  { name: "Delhi Public School", city: "New Delhi", students: "3,200+", sports: "12", since: "2019" },
  { name: "Greenwood High", city: "Bangalore", students: "2,800+", sports: "14", since: "2020" },
  { name: "Ryan International", city: "Mumbai", students: "4,500+", sports: "16", since: "2018" },
  { name: "The Shriram Millennium", city: "Noida", students: "2,100+", sports: "10", since: "2021" },
  { name: "Oakridge International", city: "Hyderabad", students: "3,600+", sports: "13", since: "2019" },
  { name: "Podar International", city: "Pune", students: "2,400+", sports: "11", since: "2022" },
];

export default function Schools() {
  return (
    <div className="pt-20">
      {/* Hero — Cinematic with aerial campus image */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80"
            alt="School campus aerial view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/50 to-charcoal/90" />
          <div className="absolute inset-0 hero-overlay-left" />
        </div>
        {/* Diagonal bottom edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-charcoal"
          style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 container pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Our Schools</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-tight mb-6">
              Schools We've <span className="text-gradient-gold">Transformed</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              From premium private schools to affordable private institutions, we work with diverse schools across India — each one a chapter in our mission to build champions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* School Cards — Varied layout with featured first card */}
      <section className="py-24 bg-charcoal field-texture">
        <div className="container">
          {/* Featured school card — full width */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card glow-hover overflow-hidden mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-3 p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="text-gold" size={24} />
                  <span className="text-gold font-body text-sm uppercase tracking-wider font-bold">Featured School</span>
                </div>
                <h3 className="font-heading font-bold text-white text-3xl md:text-4xl mb-2">{schoolCards[2].name}</h3>
                <div className="flex items-center gap-2 text-gold mb-6">
                  <MapPin size={16} />
                  {schoolCards[2].city}
                </div>
                <p className="text-white/50 text-base leading-relaxed mb-6">
                  A flagship partnership showcasing our complete sports education transformation — from zero structured PE to 95% student participation and championship-level performance.
                </p>
                <div className="flex flex-wrap gap-6">
                  <div>
                    <div className="text-2xl font-heading font-bold text-gradient-gold">{schoolCards[2].students}</div>
                    <div className="text-xs text-white/40 uppercase tracking-wider mt-1">Students</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-lime">{schoolCards[2].sports} Sports</div>
                    <div className="text-xs text-white/40 uppercase tracking-wider mt-1">Programs</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-white">Since {schoolCards[2].since}</div>
                    <div className="text-xs text-white/40 uppercase tracking-wider mt-1">Partner</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2 bg-forest/10 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="text-7xl md:text-8xl font-heading font-black text-gradient-gold opacity-20">{schoolCards[2].sports}</div>
                  <div className="text-gold font-body text-sm uppercase tracking-wider mt-2">Sports Programs</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Regular school cards — asymmetric grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolCards.slice(0, 3).concat(schoolCards.slice(4)).map((school, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card glow-hover overflow-hidden group"
              >
                <div className="h-24 bg-forest/15 flex items-center justify-center relative overflow-hidden">
                  <Trophy className="text-gold/20 group-hover:text-gold/40 transition-colors duration-300" size={36} />
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold/30 to-gold/0" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-white text-lg mb-1">{school.name}</h3>
                  <div className="flex items-center gap-2 text-gold text-sm mb-4">
                    <MapPin size={14} />
                    {school.city}
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                    <div>
                      <div className="flex items-center gap-1 text-white font-semibold text-sm">
                        <Users size={12} className="text-lime" />
                        {school.students}
                      </div>
                      <div className="text-xs text-white/40 mt-1">Students</div>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{school.sports}</div>
                      <div className="text-xs text-white/40 mt-1">Sports</div>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Since {school.since}</div>
                      <div className="text-xs text-white/40 mt-1">Partner</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <Button
              className="bg-gold text-charcoal font-bold px-8 py-6 rounded-xl hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20"
              onClick={() => toast("Full school list coming soon!")}
            >
              View All Schools <ArrowRight className="ml-2" size={18} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
