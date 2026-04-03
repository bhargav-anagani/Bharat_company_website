'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { portfolioProjects } from '@/lib/data';

const tagColors = ['bg-brand-500/10 text-brand-400 border-brand-500/20', 'bg-violet-500/10 text-violet-400 border-violet-500/20', 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20', 'bg-pink-500/10 text-pink-400 border-pink-500/20'];

export default function CaseStudiesPreview() {
  const featured = portfolioProjects.slice(0, 3);
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-label">Case Studies</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mt-1">
              Real Work, <span className="gradient-text">Real Results</span>
            </h2>
          </div>
          <Link href="/portfolio" className="btn-secondary shrink-0">
            All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/portfolio/${project.slug}`} className="block glass rounded-2xl overflow-hidden card-hover group h-full">
                {/* Colored header */}
                <div className={`h-40 flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${
                  i === 0 ? 'from-brand-600/30 to-violet-600/30' : i === 1 ? 'from-cyan-600/30 to-teal-600/30' : 'from-pink-600/30 to-rose-600/30'
                }`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <TrendingUp className={`w-16 h-16 ${i === 0 ? 'text-brand-400' : i === 1 ? 'text-cyan-400' : 'text-pink-400'} opacity-40`} />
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
                      <div key={m.label} className="text-center bg-dark-700/50 rounded-xl py-2 px-1">
                        <div className="font-bold text-main text-xs sm:text-sm leading-tight">{m.value}</div>
                        <div className="text-muted text-xs mt-0.5 leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, ti) => (
                      <span key={tag} className={`text-xs px-2.5 py-1 rounded-full border ${tagColors[ti % tagColors.length]}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
