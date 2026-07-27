import { motion } from "framer-motion";
import { Linkedin, Award, Briefcase } from "lucide-react";
import { toast } from "sonner";

const team = [
  {
    name: "Marcos Quay",
    role: "Founder & CEO",
    bio: "Visionary leader with 15+ years in sports education and school transformation. Founded Marcos Quay Sports Foundation to make world-class sports education accessible to every Indian school.",
    expertise: ["Sports Education", "School Transformation", "Programme Design", "Impact Measurement"],
  },
  {
    name: "Dr. Rajesh Kumar",
    role: "Chief Academic Officer",
    bio: "Former PE director at leading international schools. PhD in Sports Science. Leads curriculum design and teacher development programs.",
    expertise: ["Curriculum Design", "NEP Implementation", "Teacher Training", "Sports Science"],
  },
  {
    name: "Priya Sharma",
    role: "Head of Operations",
    bio: "10+ years managing large-scale education operations. Oversees coach deployment, school partnerships, and programme delivery across 20+ cities.",
    expertise: ["Operations Management", "School Partnerships", "Coach Deployment", "Quality Assurance"],
  },
  {
    name: "Amit Patel",
    role: "Head of Coaching",
    bio: "Former national-level athlete with expertise in multi-sport coaching. Leads coach recruitment, training, and performance management.",
    expertise: ["Multi-Sport Coaching", "Athlete Development", "Coach Training", "Sports Psychology"],
  },
];

const advisors = [
  "Former Director of Sports, Ministry of Education",
  "Chairperson, Indian School Sports Association",
  "Professor of Sports Psychology, IIT Delhi",
  "CEO, Leading Education Technology Company",
];

export default function Leadership() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Leadership</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              The Team <span className="text-gradient-gold">Behind</span> the Vision
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Our leadership team combines decades of experience in sports education, school management, and social impact.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-8 glow-hover"
              >
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-forest/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold font-heading font-bold text-2xl">{member.name[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-xl mb-1">{member.name}</h3>
                    <p className="text-gold text-sm font-body mb-4">{member.role}</p>
                    <p className="text-white/60 text-sm leading-relaxed mb-4">{member.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((exp, j) => (
                        <span key={j} className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-body">{exp}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-graphite">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Advisory <span className="text-gradient-gold">Board</span>
            </h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {advisors.map((advisor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="glass-card px-6 py-4 flex items-center gap-4 glow-hover"
              >
                <Award className="text-gold flex-shrink-0" size={20} />
                <span className="text-white/70 font-body">{advisor}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
