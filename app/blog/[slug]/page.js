import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/data';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Post Not Found' };
  return { title: post.title, description: post.excerpt };
}

// Placeholder article body per post
const articleBodies = {
  'why-nextjs-for-saas': `
Next.js has evolved far beyond a simple React meta-framework. With the introduction of the App Router in version 13 and the continued maturation of React Server Components, it has become the definitive choice for teams building production-grade SaaS applications.

## The App Router Changes Everything

The App Router brings a file-system based routing model that maps directly to how users think about your product. Layouts, loading states, and error boundaries are first-class primitives — not afterthoughts bolted on with third-party libraries.

Most critically for SaaS: nested layouts mean you can maintain a persistent sidebar, navigation, and user context across complex product interfaces without prop-drilling or global state hacks.

## Server Components Slash Your Bundle Size

For SaaS applications, the page payload is everything. A heavy JavaScript bundle adds latency to every page transition and increases your Time to Interactive (TTI). React Server Components let you move the heavy lifting to the server — database queries, authentication checks, data transformation — and send only the rendered output to the client.

We've seen bundle sizes drop by 40–60% in real client projects after migrating to RSC architecture.

## Static Generation + ISR for Marketing Pages

Your landing page, pricing page, and blog don't need to be server-rendered on every request. Next.js's Incremental Static Regeneration (ISR) gives you the best of both worlds: fast static responses with on-demand revalidation when content changes.

This is how you achieve Lighthouse scores in the 95–100 range without complex CDN configurations.

## The Verdict

If you're building a SaaS in 2025, Next.js is not just a good choice — it's the obvious choice. The ecosystem, the performance primitives, and the Vercel deployment story create a flywheel that's genuinely hard to replicate.
  `,
  'ai-in-logistics': `
Last-mile delivery is one of the most data-rich, operationally complex domains in modern commerce. For every delivery attempt, there are dozens of signals: traffic patterns, driver performance, weather, customer availability, package size, and more. Traditional routing software ignores most of them.

## The Problem with Static Routing

Most logistics companies still use rule-based routing: geographic zones, fixed stop sequences, and human dispatcher intuition. This works at small scale. At 500+ deliveries per day, it breaks down fast.

The inefficiency is staggering. In a recent client engagement, we found that 23% of fuel costs were attributable to suboptimal routing decisions that a well-trained model could have caught.

## How ML Changes the Equation

The key insight is that routing optimization is not just a math problem — it's a prediction problem. You need to predict:

1. **Where will traffic be bad?** (not where is it bad now)
2. **Which customers are likely to be home?**
3. **Which drivers perform best on which routes?**

Modern ML approaches — specifically graph neural networks combined with reinforcement learning — can model all of these simultaneously. The result is a routing policy that improves with every delivery.

## Real Implementation Patterns

At Bharat Perpetual, we've implemented three production routing systems for logistics clients. The architecture that works best combines:

- A GNN trained on historical delivery graphs
- A real-time API layer consuming live traffic and weather data
- A re-routing trigger that fires when ETAs drift more than 15 minutes

The business results speak for themselves: 25–35% fuel reduction, 15–20 percentage point improvement in on-time rates.

## What This Means for Your Business

If you're moving more than 200 packages a day and still routing manually or with legacy software, you are leaving significant money on the table. The technology is production-ready and the ROI is measurable within 90 days.
  `,
  'cloud-cost-optimization': `
Cloud bills have a gravitational pull toward infinity. Without deliberate architectural choices and regular hygiene practices, AWS costs compound faster than your growth. Here are the 12 strategies our team has deployed across dozens of client engagements to reliably cut bills by 30–40%.

## 1. Right-Size Your EC2 Instances

The single biggest source of waste we find in cloud audits is over-provisioned compute. Teams spin up large instances during development and never revisit them. Use AWS Compute Optimizer and CloudWatch metrics to identify instances running below 20% CPU utilization.

## 2. Leverage Reserved Instances and Savings Plans

On-demand pricing is for experiments. For workloads with predictable usage patterns, 1-year Reserved Instances offer 30–40% savings. Compute Savings Plans are even more flexible.

## 3. Implement Auto-Scaling Aggressively

Most teams add auto-scaling but configure it too conservatively. Scale down fast and scale up proactively. We typically configure scale-down events to trigger after 10 minutes of low utilization, not the default 5–10 hours.

## 4. Move to Graviton Processors

AWS Graviton3 instances offer up to 40% better price-performance than equivalent x86 instances. Most modern workloads (Node.js, Python, Go) are Graviton-compatible with zero code changes.

## 5. Audit Your Data Transfer Costs

Data egress costs are invisible but significant. Ensure your services are in the same AZ when possible. Use VPC endpoints for S3 and DynamoDB access. Consider CloudFront for high-egress public content.

## 6–12. (Storage, Spot Instances, Lambda Optimization, Database Rightsizing, Orphaned Resources, Multi-AZ Rationalization, Cost Anomaly Alerts)

Each of these deserves its own deep dive — reach out to our team for a free cloud cost audit.
  `,
};

export default function BlogDetailPage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const body = articleBodies[params.slug] || post.excerpt;
  const related = blogPosts.filter((p) => p.slug !== params.slug).slice(0, 2);

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-muted hover:text-main transition-colors text-sm mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="tech-chip">{post.category}</span>
          <span className="text-muted text-sm flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.date}</span>
          <span className="text-muted text-sm flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-main mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 mb-10 pb-8 border-b border-border-color">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-sm font-bold text-main">
            {post.author.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <div className="text-main font-medium text-sm">{post.author}</div>
            <div className="text-muted text-xs">{post.authorRole}, Bharat Perpetual</div>
          </div>
        </div>

        {/* Article body */}
        <article className="prose prose-invert prose-lg max-w-none">
          {body.split('\n\n').map((para, i) => {
            if (para.startsWith('## ')) {
              return <h2 key={i} className="font-display text-2xl font-bold text-main mt-10 mb-4">{para.replace('## ', '')}</h2>;
            }
            if (para.startsWith('1. ') || para.startsWith('- ')) {
              return (
                <ul key={i} className="space-y-2 my-4">
                  {para.split('\n').map((item, j) => (
                    <li key={j} className="text-muted flex items-start gap-2 text-base leading-relaxed">
                      <span className="text-brand-400 mt-1">▸</span>
                      <span dangerouslySetInnerHTML={{ __html: item.replace(/^[\d\-\.\s]+/, '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-main">$1</strong>') }} />
                    </li>
                  ))}
                </ul>
              );
            }
            return para.trim() ? (
              <p key={i} className="text-muted text-base md:text-lg leading-relaxed mb-6">
                {para.trim()}
              </p>
            ) : null;
          })}
        </article>

        {/* CTA */}
        <div className="mt-14 glass rounded-2xl p-8 text-center">
          <h3 className="font-display font-bold text-main text-xl mb-2">Ready to put this into practice?</h3>
          <p className="text-muted mb-6 text-sm">Talk to our team — we&apos;ll show you exactly how to apply these ideas to your product.</p>
          <Link href="/contact" className="btn-primary">
            Talk to an Expert <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="font-display font-bold text-main text-xl mb-6">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="glass rounded-xl p-5 card-hover group block">
                  <span className="tech-chip text-xs mb-3 block w-fit">{r.category}</span>
                  <h4 className="font-semibold text-main text-base mb-2 group-hover:text-brand-400 transition-colors leading-snug">{r.title}</h4>
                  <span className="text-muted text-xs">{r.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
