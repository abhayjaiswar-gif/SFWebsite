import { motion } from "framer-motion";
import { FileText, Download, Calendar, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const reports = [
  { year: "2025-26", schools: "150+", students: "50,000+", cities: "20+", status: "In Progress" },
  { year: "2024-25", schools: "132", students: "44,000+", cities: "18+", status: "Published" },
  { year: "2023-24", schools: "110", students: "36,000+", cities: "15+", status: "Published" },
  { year: "2022-23", schools: "85", students: "28,000+", cities: "12+", status: "Published" },
  { year: "2021-22", schools: "62", students: "20,000+", cities: "10+", status: "Published" },
  { year: "2020-21", schools: "45", students: "15,000+", cities: "8+", status: "Published" },
];

export default function AnnualReports() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/20 to-charcoal/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4">Annual Reports</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6">
              Our Impact <span className="text-gradient-gold">Over Time</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Transparent, data-driven annual reports documenting our growth and impact across Indian schools.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container">
          <div className="space-y-6">
            {reports.map((report, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glow-hover"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="text-gold" size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-lg">{report.year}</h3>
                    <div className="flex flex-wrap gap-4 mt-1">
                      <span className="text-white/50 text-sm">{report.schools} Schools</span>
                      <span className="text-white/50 text-sm">{report.students} Students</span>
                      <span className="text-white/50 text-sm">{report.cities} Cities</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => toast(report.status === "Published" ? "Report download coming soon!" : "Report is currently in progress.")}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    report.status === "Published"
                      ? "bg-gold/10 text-gold hover:bg-gold/20"
                      : "bg-white/5 text-white/40"
                  }`}
                >
                  <FileText size={16} />
                  {report.status}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
