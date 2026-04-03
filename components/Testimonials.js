'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <div className="section-label">Testimonials</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mt-1">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <Quote className="absolute top-6 right-8 w-20 h-20 text-brand-500/10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-main text-xl md:text-2xl leading-relaxed font-light mb-8 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center font-bold text-main text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-main">{t.name}</div>
                    <div className="text-muted text-sm">{t.role}</div>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs text-brand-400 font-medium px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                      {t.company}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-muted hover:text-main hover:border-brand-500/40 transition-all" aria-label="Previous">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-brand-500' : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-muted hover:text-main hover:border-brand-500/40 transition-all" aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-12">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`glass rounded-xl p-4 text-left transition-all duration-300 ${i === current ? 'border-brand-500/40 bg-brand-500/5' : 'hover:border-border-color'}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-xs font-bold text-main">
                  {t2.avatar}
                </div>
                <span className="text-main text-xs font-medium truncate">{t2.name.split(' ')[0]}</span>
              </div>
              <p className="text-muted text-xs line-clamp-2">{t2.company}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
