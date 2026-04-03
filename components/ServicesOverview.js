'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Globe, Smartphone, Cloud, Brain, Palette, Layers, GitBranch, Shield, ArrowRight,
} from 'lucide-react';
import { services } from '@/lib/data';

const iconMap = { Globe, Smartphone, Cloud, Brain, Palette, Layers, GitBranch, Shield };

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesOverview() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label">What We Do</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mb-4">
            Services Built for{' '}
            <span className="gradient-text">Modern Businesses</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            End-to-end digital solutions — from design to deployment — all under one roof.
          </p>
        </div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((svc) => {
            const Icon = iconMap[svc.icon] || Globe;
            return (
              <motion.div key={svc.id} variants={card}>
                <Link
                  href={`/services#${svc.id}`}
                  className="block h-full glass rounded-2xl p-6 card-hover group"
                  style={{ background: svc.bg, borderColor: svc.border }}
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center mb-5 shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-main" />
                  </div>
                  <h3 className="font-display font-bold text-main text-lg mb-2">{svc.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-4">{svc.shortDesc}</p>
                  <span className="text-brand-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
