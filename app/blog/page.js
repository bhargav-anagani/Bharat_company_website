import Link from 'next/link';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { blogPosts } from '@/lib/data';

export const metadata = {
  title: 'Blog – Insights on Tech, AI & Product Development',
  description: 'Engineering insights, AI trends, cloud architecture guides, and product development strategies from the Bharat Perpetual team.',
};

const categoryColors = {
  Engineering: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
  'AI & ML': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Cloud: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-0 left-1/3 w-[400px] h-[300px] bg-brand-600/12 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="section-label">Blog & Insights</div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6">
            Ideas, Insights &<br />
            <span className="gradient-text">Engineering Deep Dives</span>
          </h1>
          <p className="text-muted text-xl max-w-2xl mx-auto">
            Practical engineering insights, tech trends, and product lessons from the team that builds production-grade software every day.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogPosts.map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block glass rounded-2xl overflow-hidden card-hover group">
                {/* Color band */}
                <div className={`h-3 w-full bg-gradient-to-r ${
                  i === 0 ? 'from-brand-500 to-violet-500' : i === 1 ? 'from-violet-500 to-pink-500' : 'from-cyan-500 to-teal-500'
                }`} />

                <div className="p-7">
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`tech-chip border text-xs ${categoryColors[post.category] || 'bg-muted/10 text-muted border-slate-500/20'}`}>
                      {post.category}
                    </span>
                    <span className="text-muted text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-main text-xl mb-3 leading-snug group-hover:text-brand-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-border-color">
                    <div>
                      <div className="text-main text-sm font-medium">{post.author}</div>
                      <div className="text-muted text-xs">{post.date}</div>
                    </div>
                    <span className="text-brand-400 flex items-center gap-1 text-sm group-hover:gap-2 transition-all">
                      Read <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-16 glass rounded-3xl p-8 md:p-12 text-center border border-brand-500/15">
            <BookOpen className="w-10 h-10 text-brand-400 mx-auto mb-4" />
            <h3 className="font-display font-bold text-main text-2xl mb-3">Stay in the Loop</h3>
            <p className="text-muted mb-6 max-w-md mx-auto">
              Get our latest articles on engineering, AI, and product development delivered to your inbox.
            </p>
            <form className="max-w-md mx-auto flex gap-3">
              <input type="email" placeholder="Your email address" className="input-field flex-1" />
              <button type="submit" className="btn-primary whitespace-nowrap px-6">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
