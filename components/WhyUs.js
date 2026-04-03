'use client';

import { motion } from 'framer-motion';
import { Rocket, Users, BarChart2, Lock } from 'lucide-react';
import { whyUs } from '@/lib/data';

const iconMap = { Rocket, Users, BarChart2, Lock };

export default function WhyUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/50 to-transparent pointer-events-none" />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">Why Choose Us</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mb-6 leading-tight">
              We Don&apos;t Just Build —{' '}
              <span className="gradient-text">We Deliver Results</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8">
              Hundreds of companies trust us to build their most important digital products. Here&apos;s what makes us different from every other IT vendor.
            </p>
            <div className="flex flex-wrap gap-3">
              {['ISO Certified', 'NDA Protected', '24/7 Support', 'Agile Delivery'].map((tag) => (
                <span key={tag} className="tech-chip">{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* Right grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyUs.map((item, i) => {
              const Icon = iconMap[item.icon] || Rocket;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 card-hover"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500/20 to-violet-500/20 border border-brand-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <h3 className="font-semibold text-main text-base mb-2">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
