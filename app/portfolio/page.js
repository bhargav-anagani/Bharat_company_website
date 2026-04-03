'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { portfolioProjects } from '@/lib/data';

const categories = ['All', 'SaaS / Web', 'Mobile / Healthcare', 'Web / E-Commerce', 'AI / ML', 'DevOps'];

const tagColors = [
  'bg-brand-500/10 text-brand-400 border-brand-500/20',
  'bg-violet-500/10 text-violet-400 border-violet-500/20',
  'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'bg-pink-500/10 text-pink-400 border-pink-500/20',
];

const gradients = [
  'from-brand-600/30 to-violet-600/30 text-brand-400',
  'from-cyan-600/30 to-teal-600/30 text-cyan-400',
  'from-pink-600/30 to-rose-600/30 text-pink-400',
  'from-amber-600/30 to-orange-600/30 text-amber-400',
  'from-emerald-600/30 to-green-600/30 text-emerald-400',
  'from-indigo-600/30 to-purple-600/30 text-indigo-400',
];

export default function PortfolioPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === active);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">Portfolio</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6">
              Work That Speaks
              <br />
              <span className="gradient-text">For Itself</span>
            </h1>
            <p className="text-muted text-xl max-w-2xl mx-auto">
              Real-world results for real clients — explore our case studies with metrics that matter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                active === cat
                  ? 'bg-brand-500 border-brand-500 text-main'
                  : 'glass-light border-border-color text-muted hover:text-main hover:border-border-color/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => {
              const grad = gradients[i % gradients.length];
              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                >
                  <Link href={`/portfolio/${project.slug}`} className="block glass rounded-2xl overflow-hidden card-hover group h-full">
                    {/* Header */}
                    <div className={`h-44 flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${grad.split(' ').slice(0, 2).join(' ')}`}>
                      <div className="absolute inset-0 grid-bg opacity-30" />
                      <TrendingUp className={`w-16 h-16 opacity-30 ${grad.split(' ')[2]}`} />
                      <div className="absolute top-3 left-3">
                        <span className="tech-chip text-xs">{project.category}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-display font-bold text-main text-lg mb-2 group-hover:text-brand-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted text-sm mb-4 line-clamp-2">{project.problem}</p>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-2 mb-5">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="text-center bg-dark-700/60 rounded-xl py-2.5 px-1">
                            <div className="font-bold text-main text-xs leading-tight">{m.value}</div>
                            <div className="text-muted text-xs mt-0.5 leading-tight">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.map((tag, ti) => (
                          <span key={tag} className={`text-xs px-2 py-0.5 rounded-full border ${tagColors[ti % tagColors.length]}`}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="text-brand-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all font-medium">
                        View Case Study <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
