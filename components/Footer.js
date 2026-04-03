import Link from 'next/link';
import { Zap, Mail, Phone, MapPin, Twitter, Linkedin, Github, ArrowRight } from 'lucide-react';

const footerLinks = {
  Services: [
    { label: 'Web Development', href: '/services#web-development' },
    { label: 'Mobile App Development', href: '/services#mobile-development' },
    { label: 'Cloud Solutions', href: '/services#cloud-solutions' },
    { label: 'AI / ML Solutions', href: '/services#ai-ml-solutions' },
    { label: 'UI/UX Design', href: '/services#ui-ux-design' },
    { label: 'DevOps & Automation', href: '/services#devops' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-dark-900 border-t border-border-color overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-main" />
              </div>
              <div>
                <span className="font-display font-bold text-main text-base leading-tight block">
                  Bharat Perpetual
                </span>
                <span className="text-xs text-muted">IT Systems</span>
              </div>
            </Link>

            <p className="text-muted text-sm leading-relaxed max-w-xs mb-6">
              Transforming businesses with scalable IT solutions. From MVP to enterprise — we build digital products that make a difference.
            </p>

            <div className="space-y-2.5 mb-6">
              <a href="mailto:hello@bharatperpetual.com" className="flex items-center gap-2 text-muted hover:text-brand-400 transition-colors text-sm">
                <Mail className="w-4 h-4" />hello@bharatperpetual.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-muted hover:text-brand-400 transition-colors text-sm">
                <Phone className="w-4 h-4" />+91 98765 43210
              </a>
              <div className="flex items-center gap-2 text-muted text-sm">
                <MapPin className="w-4 h-4 shrink-0" />Hyderabad, Telangana, India
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Github, href: '#', label: 'GitHub' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass-light flex items-center justify-center text-muted hover:text-brand-400 hover:border-brand-500/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-main font-semibold text-sm mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted hover:text-main text-sm transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-color py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Bharat Perpetual IT Systems Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Crafted with ❤️ in Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  );
}
