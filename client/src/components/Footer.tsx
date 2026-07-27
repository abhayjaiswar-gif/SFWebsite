import { Link } from "wouter";
import { toast } from "sonner";
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/manus-storage/mq-logo_c2ce4b4c.png"
                alt="MQ"
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="text-lg font-heading font-bold text-white block leading-tight">
                  Marcos Quay
                </span>
                <span className="text-[10px] font-body text-gold tracking-widest uppercase">
                  Sports Foundation
                </span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              Transforming Indian schools through structured sports education that builds health, participation, life skills, and school culture.
            </p>
            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Twitter, Youtube, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => toast("Coming soon!")}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:text-gold hover:bg-gold/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Schools", href: "/schools" },
                { label: "Why Sport Matters", href: "/why-sport" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Leadership", href: "/leadership" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School Resources */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-sm uppercase tracking-wider">School Resources</h4>
            <ul className="space-y-3">
              {[
                { label: "School Brochure", href: "/downloads" },
                { label: "Annual Reports", href: "/annual-reports" },
                { label: "Our Process", href: "/process" },
                { label: "Partners", href: "/partners" },
                { label: "Benefits", href: "/benefits" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm text-white/50 mb-4">
              Stay updated with our impact stories and school transformation news.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:border-gold/50 focus:outline-none transition-colors"
              />
              <button
                onClick={() => toast("Newsletter subscription coming soon!")}
                className="px-4 py-2.5 rounded-lg bg-gold text-charcoal font-semibold text-sm hover:bg-gold-light transition-colors"
              >
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Marcos Quay Sports Foundation. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
