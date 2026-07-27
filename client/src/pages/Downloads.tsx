import { motion } from "framer-motion";
import { FileText, Download, BookOpen, BarChart3 } from "lucide-react";
import { toast } from "sonner";

const downloads = [
  { title: "School Brochure", desc: "Complete overview of our sports education programs, methodology, and impact.", icon: BookOpen, type: "PDF" },
  { title: "Annual Report 2024-25", desc: "Detailed impact metrics, financial summary, and programme highlights.", icon: BarChart3, type: "PDF" },
  { title: "NEP Sports Framework", desc: "Our NEP 2020-aligned sports education framework for school leadership.", icon: FileText, type: "PDF" },
  { title: "Parent Handbook", desc: "Guide for parents on supporting their child's sports development journey.", icon: BookOpen, type: "PDF" },
  { title: "Coach Training Manual", desc: "Standards and methodology used in our certified coach training programme.", icon: FileText, type: "PDF" },
];

export default function Downloads() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Resources</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              Download <span className="text-gradient-gold">Resources</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Access our school brochures, annual reports, and educational resources.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {downloads.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-8 flex items-center gap-6 glow-hover group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <item.icon className="text-gold" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-white text-lg mb-1">{item.title}</h3>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
                <button
                  onClick={() => toast("Download coming soon!")}
                  className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
                >
                  <Download size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
