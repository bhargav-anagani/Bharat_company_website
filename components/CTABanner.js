'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600 via-violet-600 to-brand-800" />
          <div className="absolute inset-0 grid-bg opacity-20" />
          {/* Orbs */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 py-16 px-8 md:py-20 md:px-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-border-color/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-main text-sm font-medium">Currently accepting new projects</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mb-5 leading-tight">
              Ready to Build Something
              <br />
              <span className="text-main/80">Extraordinary?</span>
            </h2>

            <p className="text-main/70 text-lg max-w-xl mx-auto mb-10">
              Let&apos;s talk about your project. Get a free consultation and a detailed proposal within 48 hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-600 font-bold rounded-xl hover:bg-slate-100 transition-all hover:-translate-y-1 hover:shadow-xl text-base"
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-main font-semibold rounded-xl border border-border-color/20 hover:bg-white/20 transition-all text-base"
              >
                <Calendar className="w-4 h-4" /> Book a Free Call
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
