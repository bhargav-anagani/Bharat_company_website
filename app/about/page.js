'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Linkedin, Target, Zap, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { teamMembers, values } from '@/lib/data';

const iconMap = { Target, Zap, Shield, TrendingUp };

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">About Us</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6 leading-tight">
              We Build the Digital
              <br />
              <span className="gradient-text">Backbone of Tomorrow</span>
            </h1>
            <p className="text-muted text-xl max-w-3xl mx-auto leading-relaxed">
              Bharat Perpetual IT Systems is a technology partner for ambitious businesses. Founded in Hyderabad, we&apos;ve delivered 120+ digital products for startups and enterprises across India, Southeast Asia, and the Middle East.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                label: '🎯 Our Mission',
                color: 'from-brand-500 to-violet-500',
                bg: 'from-brand-500/10 to-violet-500/5',
                border: 'border-brand-500/20',
                text: 'To democratize access to world-class IT solutions for Indian businesses — enabling startups to compete globally and enterprises to innovate fearlessly.',
              },
              {
                label: '🔭 Our Vision',
                color: 'from-cyan-500 to-teal-500',
                bg: 'from-cyan-500/10 to-teal-500/5',
                border: 'border-cyan-500/20',
                text: 'To become the most trusted IT systems partner in South Asia — known for engineering excellence, radical transparency, and transformative client outcomes.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`rounded-3xl p-8 md:p-10 border ${item.border} bg-gradient-to-br ${item.bg}`}
              >
                <div className={`text-2xl font-display font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-4`}>
                  {item.label}
                </div>
                <p className="text-muted text-lg leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/40 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="section-label">Our Story</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mt-3 mb-8">
            Started Small, <span className="gradient-text">Thinking Big</span>
          </h2>
          <div className="glass rounded-3xl p-8 md:p-12 text-left space-y-5">
            <p className="text-muted text-base md:text-lg leading-relaxed">
              Bharat Perpetual was founded in 2017 by a team of engineers who saw a gap: Indian businesses deserved world-class technology partners — not just body-shoppers or offshore vendors.
            </p>
            <p className="text-muted text-base md:text-lg leading-relaxed">
              We started with a single client and a three-person team working out of a co-working space in Hyderabad. Today, we&apos;re a 70+ person organization that has worked with D2C brands, Series A startups, government agencies, and multinational corporations.
            </p>
            <p className="text-muted text-base md:text-lg leading-relaxed">
              Our bet has always been on deep engineering talent, a client-obsessed culture, and the courage to say no to projects that don&apos;t align with our values. That approach has earned us a 98% client retention rate and a shelf full of referrals.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label">Core Values</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mt-2">
              What We <span className="gradient-text">Stand For</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = iconMap[v.icon] || Target;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 card-hover text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-brand-500/20 to-violet-500/20 border border-brand-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-400" />
                  </div>
                  <h3 className="font-semibold text-main text-base mb-2">{v.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding relative">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <div className="section-label">Our Team</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mt-2">
              Meet the People <span className="gradient-text">Behind the Work</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover text-center group"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center font-display font-bold text-main text-xl mb-4 shadow-lg group-hover:shadow-brand-500/30 transition-shadow">
                  {member.avatar}
                </div>
                <h3 className="font-bold text-main text-base">{member.name}</h3>
                <p className="text-brand-400 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted text-xs leading-relaxed mb-4">{member.bio}</p>
                <a href={member.linkedin} className="inline-flex items-center gap-1.5 text-muted hover:text-brand-400 transition-colors text-xs">
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-main mb-4">Ready to work with us?</h2>
          <p className="text-muted mb-8">Tell us about your project and we&apos;ll get back to you within 24 hours.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Let&apos;s Talk <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
