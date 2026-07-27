import { motion } from "framer-motion";
import { toast } from "sonner";
import { useInView, useCounter } from "@/hooks/useInView";
import {
  Trophy, Users, MapPin, Dumbbell, GraduationCap, Heart,
  BookOpen, Target, BarChart3, Shield, Clock, Star,
  ChevronDown, ArrowRight, CheckCircle2, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─── Hero Section ─── */
function HeroSection() {
  const stats = [
    { value: 150, suffix: "+", label: "Schools" },
    { value: 50000, suffix: "+", label: "Students" },
    { value: 20, suffix: "+", label: "Cities" },
    { value: 18, suffix: "+", label: "Sports" },
    { value: 300, suffix: "+", label: "Coaches" },
    { value: 10, suffix: "+", label: "Years" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80"
          alt="Children playing sports"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-6"
          >
            Marcos Quay Sports Foundation
          </motion.p>
          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6">
            Ab Sirf Dekhega Nahi,{" "}
            <span className="text-gradient-gold">Khelega India.</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl font-body leading-relaxed max-w-2xl mb-10">
            Transforming schools through structured sports education that improves health, participation, life skills and school culture.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-gold text-charcoal font-bold text-base px-8 py-6 rounded-xl hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
              onClick={() => toast("Consultation booking coming soon!")}
            >
              Book School Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white font-semibold text-base px-8 py-6 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              onClick={() => toast("Brochure download coming soon!")}
            >
              Download School Brochure
            </Button>
          </div>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mt-16 md:mt-24 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} delay={i * 0.1} />
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-white/30" size={28} />
      </motion.div>
    </section>
  );
}

function StatCard({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { ref, isInView } = useInView(0.3);
  const count = useCounter(value, 2000, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="glass-card p-4 text-center glow-hover"
    >
      <div className="text-2xl md:text-3xl font-heading font-bold text-gradient-gold">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs text-white/50 mt-1 font-body uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}

/* ─── Why Schools Choose ─── */
function WhySchoolsSection() {
  const cards = [
    { icon: BookOpen, title: "Structured PE Curriculum", desc: "Age-appropriate, NEP-aligned physical education curriculum designed by experts." },
    { icon: GraduationCap, title: "Certified Coaches", desc: "Trained and certified coaches deployed at your school with full accountability." },
    { icon: Dumbbell, title: "Multi-Sport Programs", desc: "Football, basketball, cricket, athletics, yoga, and more — a complete sports ecosystem." },
    { icon: Heart, title: "Student Fitness", desc: "Regular fitness assessments, BMI tracking, and personalised development plans." },
    { icon: Trophy, title: "Competitions", desc: "Inter-school tournaments, inter-house events, and championship pathways." },
    { icon: Users, title: "Parent Engagement", desc: "Regular reports, parent workshops, and family sports events to build community." },
    { icon: Target, title: "Teacher Development", desc: "Upskill your PE teachers with our continuous professional development programs." },
    { icon: Sparkles, title: "End-to-End Execution", desc: "From assessment to implementation to measurement — we handle everything." },
  ];

  return (
    <section className="py-24 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Why Schools Choose Us</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Why Schools Choose <span className="text-gradient-gold">Marcos Quay</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            A complete sports education ecosystem that transforms school culture from the ground up.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="glass-card glow-hover p-5 group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300 flex-shrink-0">
                <card.icon className="text-gold" size={22} />
              </div>
              <h3 className="font-heading font-bold text-white text-base mb-2 leading-tight">{card.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed flex-1">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Impact Section ─── */
function ImpactSection() {
  const impacts = [
    { value: 150, suffix: "+", label: "Schools Transformed" },
    { value: 50000, suffix: "+", label: "Students Impacted" },
    { value: 20, suffix: "+", label: "Cities Across India" },
    { value: 300, suffix: "+", label: "Certified Coaches" },
    { value: 18, suffix: "+", label: "Sports Offered" },
    { value: 10, suffix: "+", label: "Years Experience" },
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1540747913346-19212a4b219f?w=1600&q=80"
          alt="Stadium lights"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/40" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Our Impact</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Numbers That <span className="text-gradient-gold">Speak</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {impacts.map((item, i) => (
            <ImpactCounter key={i} {...item} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactCounter({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { ref, isInView } = useInView(0.3);
  const count = useCounter(value, 2000, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-heading font-black text-white mb-2">
        {count.toLocaleString()}<span className="text-gold">{suffix}</span>
      </div>
      <div className="text-white/60 text-sm font-body">{label}</div>
    </motion.div>
  );
}

/* ─── Problems Section ─── */
function ProblemsSection() {
  const problems = [
    { problem: "Low Student Participation", solution: "Engaging programs that get 90%+ students actively participating in sports." },
    { problem: "Childhood Obesity", solution: "Structured fitness programs with regular BMI monitoring and improvement tracking." },
    { problem: "Poor Student Fitness", solution: "Age-appropriate fitness assessments and personalised development pathways." },
    { problem: "No Structured Curriculum", solution: "NEP-aligned PE curriculum designed by sports education experts." },
    { problem: "NEP Implementation Gap", solution: "Complete NEP 2020 sports education framework ready for immediate deployment." },
    { problem: "Parent Expectations", solution: "Regular reports, workshops, and family events that keep parents engaged." },
    { problem: "Poor Facility Utilisation", solution: "Professional facility management and sports infrastructure optimisation." },
    { problem: "School Differentiation", solution: "A unique sports brand identity that sets your school apart in admissions." },
  ];

  return (
    <section className="py-24 md:py-32 bg-graphite relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">The Challenge</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Problems Schools <span className="text-gradient-gold">Face</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Every school deserves world-class sports education. Here's what stands in the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="group relative"
            >
              <div className="glass-card p-5 h-full glow-hover flex flex-col">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mb-3 flex-shrink-0">
                  <span className="text-red-400 font-bold text-sm">!</span>
                </div>
                <h3 className="font-heading font-bold text-white text-sm mb-2 leading-tight">{item.problem}</h3>
                <div className="h-px bg-white/10 my-3" />
                <div className="flex items-start gap-2 flex-1">
                  <CheckCircle2 className="text-lime flex-shrink-0 mt-0.5" size={14} />
                  <p className="text-white/60 text-xs leading-relaxed">{item.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process Section ─── */
function ProcessSection() {
  const steps = [
    { icon: Target, title: "Discovery", desc: "Understanding your school's unique needs, facilities, and goals." },
    { icon: BarChart3, title: "School Assessment", desc: "Comprehensive audit of current sports programs and infrastructure." },
    { icon: BookOpen, title: "Programme Design", desc: "Custom sports curriculum and implementation roadmap." },
    { icon: Star, title: "Implementation", desc: "Deploying coaches, curriculum, and sports infrastructure." },
    { icon: Clock, title: "Measurement", desc: "Regular KPIs, fitness assessments, and progress reports." },
    { icon: Sparkles, title: "Continuous Improvement", desc: "Ongoing optimisation based on data and feedback." },
  ];

  return (
    <section className="py-24 md:py-32 bg-charcoal relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Our Process</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Our <span className="text-gradient-gold">Solution</span> Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold/30 to-gold/0" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className={`flex gap-6 ${i % 2 === 1 ? "lg:flex-row-reverse lg:text-right" : ""}`}
              >
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <step.icon className="text-gold" size={24} />
                </div>
                <div className={`glass-card p-6 flex-1 glow-hover ${i % 2 === 1 ? "lg:order-0" : ""}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-gold font-body text-sm font-bold">Step {i + 1}</span>
                    <div className="h-px bg-gold/20 flex-1" />
                  </div>
                  <h3 className="font-heading font-bold text-white text-xl mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Benefits Tabs ─── */
function BenefitsSection() {
  const tabs = [
    { label: "Academic", desc: "Sports improve focus, memory, and cognitive performance. Students active in sports show 15% higher academic scores.", stat: "15%", statLabel: "Higher Academic Scores" },
    { label: "Health", desc: "Regular physical activity reduces obesity by 40% and improves cardiovascular health in children.", stat: "40%", statLabel: "Obesity Reduction" },
    { label: "Leadership", desc: "Team sports develop natural leaders. 70% of CEOs played competitive sports in school.", stat: "70%", statLabel: "CEOs Played Sports" },
    { label: "Attendance", desc: "Schools with structured sports programs see 20% improvement in daily attendance rates.", stat: "20%", statLabel: "Better Attendance" },
    { label: "Behaviour", desc: "Disciplined sports training reduces behavioural incidents by 60% across participating schools.", stat: "60%", statLabel: "Fewer Incidents" },
    { label: "Confidence", desc: "Students who participate in sports show 85% improvement in self-confidence and public speaking.", stat: "85%", statLabel: "Confidence Boost" },
  ];

  return (
    <section className="py-24 md:py-32 bg-graphite relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">The Benefits</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Transforming <span className="text-gradient-gold">Every Dimension</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {tabs.map((tab, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="glass-card p-5 text-center glow-hover group flex flex-col h-full"
            >
              <div className="text-3xl font-heading font-black text-gradient-gold mb-1">
                {tab.stat}
              </div>
              <div className="text-gold font-body text-[10px] uppercase tracking-wider mb-2">{tab.statLabel}</div>
              <h3 className="font-heading font-bold text-white text-sm mb-2">{tab.label}</h3>
              <p className="text-white/40 text-xs leading-relaxed flex-1">{tab.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why Grassroots Sport ─── */
function GrassrootsSection() {
  const values = [
    { title: "Character", desc: "Sports teach resilience, perseverance, and integrity." },
    { title: "Leadership", desc: "Team captains become future leaders in every field." },
    { title: "Confidence", desc: "Scoring goals builds confidence that lasts a lifetime." },
    { title: "Health", desc: "Active children become healthy, productive adults." },
    { title: "Teamwork", desc: "Learning to win together and lose together gracefully." },
    { title: "Life Skills", desc: "Discipline, time management, and goal-setting through sport." },
  ];

  return (
    <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-forest" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-lime font-body text-sm uppercase tracking-[0.3em] mb-4">The Why</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Why <span className="text-gradient-lime">Grassroots Sport</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Sport is not just about winning. It's about building the human beings India needs tomorrow.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass-card p-5 text-center glow-hover flex flex-col h-full"
            >
              <h3 className="font-heading font-bold text-white text-lg mb-2">{v.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed flex-1">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Philosophy Section ─── */
function PhilosophySection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1600&q=80"
          alt="Running track"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Our Philosophy</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Built on <span className="text-gradient-gold">Purpose</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Mission", text: "To transform Indian schools into centres of sporting excellence through structured, measurable, and scalable sports education programs." },
            { title: "Vision", text: "A future where every child in India has access to world-class sports education, regardless of their school's resources or location." },
            { title: "Values", text: "Excellence. Integrity. Innovation. Inclusion. We believe sport is the greatest teacher of life skills." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass-card-gold p-8 text-center glow-hover"
            >
              <h3 className="font-heading font-bold text-gold text-lg uppercase tracking-wider mb-4">{item.title}</h3>
              <p className="text-white/70 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Success Stories ─── */
function SuccessStoriesSection() {
  return (
    <section className="py-24 md:py-32 bg-charcoal relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Success Stories</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Schools We've <span className="text-gradient-gold">Transformed</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { school: "Delhi Public School", city: "New Delhi", participation: "92%", attendance: "+15%", fitness: "Excellent" },
            { school: "Greenwood High", city: "Bangalore", participation: "88%", attendance: "+22%", fitness: "Excellent" },
            { school: "Ryan International", city: "Mumbai", participation: "95%", attendance: "+18%", fitness: "Outstanding" },
          ].map((story, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="glass-card glow-hover overflow-hidden"
            >
              <div className="h-40 bg-forest/20 flex items-center justify-center">
                <GraduationCap className="text-gold/30" size={48} />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-bold text-white text-xl mb-1">{story.school}</h3>
                <p className="text-gold text-sm mb-4">{story.city}</p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-lg font-heading font-bold text-white">{story.participation}</div>
                    <div className="text-xs text-white/40">Participation</div>
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-lime">{story.attendance}</div>
                    <div className="text-xs text-white/40">Attendance</div>
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-gold">{story.fitness}</div>
                    <div className="text-xs text-white/40">Fitness</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ Section ─── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "What is Marcos Quay Sports Foundation?", a: "We are an educational and social impact organisation that helps schools transform their sports programs through structured, NEP-aligned physical education curriculum, certified coaches, and comprehensive sports management." },
    { q: "How does the consultation process work?", a: "We begin with a discovery call to understand your school's needs, followed by an on-site assessment. We then design a custom program and present a detailed proposal for your approval." },
    { q: "Is the program NEP 2020 compliant?", a: "Yes. Our entire curriculum framework is designed in alignment with the National Education Policy 2020, ensuring your school meets all regulatory requirements for physical education." },
    { q: "What sports do you offer?", a: "We offer 18+ sports including football, basketball, cricket, athletics, badminton, yoga, martial arts, swimming, and more. The exact mix is customised based on your school's facilities and student interest." },
    { q: "How much does it cost?", a: "Pricing is customised based on school size, number of students, sports offered, and duration. Book a consultation for a detailed, no-obligation quote tailored to your school." },
    { q: "Do you provide coaches or do we need to hire?", a: "We deploy fully trained and certified coaches at your school. All coaching staff are managed, trained, and supervised by Marcos Quay, so you don't need to handle recruitment or training." },
  ];

  return (
    <section className="py-24 md:py-32 bg-graphite">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
              >
                <span className="font-heading font-semibold text-white text-base">{faq.q}</span>
                <ArrowRight className={`text-gold flex-shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-90" : ""}`} size={18} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-white/60 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ─── */
function FinalCTASection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=1600&q=80"
          alt="Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/50" />
      </div>

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
            Let's <span className="text-gradient-gold">Transform</span> Your School
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Join 150+ schools across India that are building champions — on the field and in life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gold text-charcoal font-bold text-base px-8 py-6 rounded-xl hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
              onClick={() => toast("Consultation booking coming soon!")}
            >
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white font-semibold text-base px-8 py-6 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              onClick={() => toast("Brochure download coming soon!")}
            >
              Download Brochure
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhySchoolsSection />
      <ImpactSection />
      <ProblemsSection />
      <ProcessSection />
      <BenefitsSection />
      <SuccessStoriesSection />
      <GrassrootsSection />
      <PhilosophySection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
