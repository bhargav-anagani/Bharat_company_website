'use client';

import { motion } from 'framer-motion';
import { technologies } from '@/lib/data';

// Duplicate list for seamless loop
const ticker = [...technologies, ...technologies];

export default function TechStack() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="section-label">Tech Stack</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mb-3">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            We stay on the cutting edge so your products are built on proven, future-proof technology.
          </p>
        </div>
      </div>

      {/* Ticker — full width */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-900 to-transparent z-10 pointer-events-none" />

        <div className="ticker-wrapper py-2">
          <div className="ticker-inner gap-4">
            {ticker.map((tech, i) => (
              <div
                key={`${tech.name}-${i}`}
                className="inline-flex items-center gap-3 glass-light rounded-xl px-5 py-3 mx-2 shrink-0 hover:border-brand-500/30 transition-colors"
              >
                <span className="text-2xl">{tech.logo}</span>
                <span className="text-muted font-medium text-sm whitespace-nowrap">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
