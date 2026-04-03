import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { portfolioProjects } from '@/lib/data';

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = portfolioProjects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} – Case Study`,
    description: project.problem,
  };
}

export default function CaseStudyPage({ params }) {
  const project = portfolioProjects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <div className="pt-20 min-h-screen">
      {/* Back link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-muted hover:text-main transition-colors text-sm mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>

        {/* Category & Title */}
        <div className="section-label mb-4">{project.category}</div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mb-6 leading-tight">
          {project.title}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-chip">{tag}</span>
          ))}
        </div>

        {/* Metrics highlight */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {project.metrics.map((m) => (
            <div key={m.label} className="glass rounded-2xl p-5 text-center">
              <div className="font-display text-2xl md:text-3xl font-bold gradient-text mb-1">{m.value}</div>
              <div className="text-muted text-sm">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Problem / Solution / Result */}
        <div className="space-y-8 mb-12">
          {[
            { label: '🔴 The Problem', content: project.problem, border: 'border-red-500/20', bg: 'from-red-500/5 to-orange-500/5' },
            { label: '🟡 Our Solution', content: project.solution, border: 'border-amber-500/20', bg: 'from-amber-500/5 to-yellow-500/5' },
            { label: '🟢 The Result', content: project.result, border: 'border-emerald-500/20', bg: 'from-emerald-500/5 to-green-500/5' },
          ].map((section) => (
            <div key={section.label} className={`rounded-2xl p-7 border ${section.border} bg-gradient-to-br ${section.bg}`}>
              <h2 className="font-display font-bold text-main text-xl mb-3">{section.label}</h2>
              <p className="text-muted text-base md:text-lg leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="glass rounded-2xl p-8 text-center mb-12">
          <TrendingUp className="w-10 h-10 text-brand-400 mx-auto mb-4" />
          <h3 className="font-display font-bold text-main text-2xl mb-3">Want similar results?</h3>
          <p className="text-muted mb-6">Let&apos;s discuss how we can apply the same approach to your business.</p>
          <Link href="/contact" className="btn-primary">
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
