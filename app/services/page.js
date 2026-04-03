'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Globe, Smartphone, Cloud, Brain, Palette, Layers, GitBranch, Shield, ArrowRight, CheckCircle,
} from 'lucide-react';
import { services } from '@/lib/data';

const iconMap = { Globe, Smartphone, Cloud, Brain, Palette, Layers, GitBranch, Shield };

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">Our Services</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6">
              Everything Your Business
              <br />
              <span className="gradient-text">Needs to Scale</span>
            </h1>
            <p className="text-muted text-xl max-w-2xl mx-auto">
              From a single-feature MVP to a full enterprise platform — we have the expertise to build it right.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((svc, i) => {
            const Icon = iconMap[svc.icon] || Globe;
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={svc.id}
                id={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass rounded-3xl p-8 md:p-12 scroll-mt-24"
              >
                <div className={`grid lg:grid-cols-2 gap-10 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  {/* Text side */}
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className={`inline-flex items-center gap-3 w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} shadow-lg mb-5`}>
                      <Icon className="w-7 h-7 text-main m-auto" />
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-main mb-3">{svc.title}</h2>
                    <p className="text-muted text-base md:text-lg leading-relaxed mb-6">{svc.description}</p>

                    {/* Use cases */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-main/60 uppercase tracking-widest mb-3">Use Cases</h4>
                      <ul className="space-y-2">
                        {svc.useCases.map((uc) => (
                          <li key={uc} className="flex items-start gap-2 text-muted text-sm">
                            <CheckCircle className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                            {uc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/contact" className="btn-primary">
                      Get a Free Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Tech stack side */}
                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div
                      className="rounded-2xl p-8 border"
                      style={{ background: svc.bg, borderColor: svc.border }}
                    >
                      <h4 className="text-sm font-semibold text-main/60 uppercase tracking-widest mb-5">Tech Stack</h4>
                      <div className="flex flex-wrap gap-3">
                        {svc.techStack.map((tech) => (
                          <span key={tech} className="tech-chip text-sm px-4 py-2">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-8 pt-6 border-t border-border-color">
                        <div className="text-xs text-muted uppercase tracking-widest mb-3">Delivery Timeline</div>
                        <div className="flex items-center gap-3">
                          <div className={`h-2 rounded-full bg-gradient-to-r ${svc.color} flex-1`} />
                          <span className="text-muted text-sm font-medium">2–12 weeks</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-main mb-4">Not sure which service you need?</h2>
          <p className="text-muted mb-8">Book a free 30-minute discovery call — we&apos;ll help you figure out the right approach for your project.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Book Free Discovery Call <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
