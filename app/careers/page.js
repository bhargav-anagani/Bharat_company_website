'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, CheckCircle, Loader2, Send, Heart, Zap, Users, TrendingUp, LogIn } from 'lucide-react';
import { jobOpenings } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const applySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  role: z.string().min(1, 'Please select a role'),
  linkedin: z.string().url('Please enter a valid LinkedIn URL').or(z.literal('')).optional(),
  portfolio: z.string().url('Please enter a valid URL').or(z.literal('')).optional(),
  experience: z.string().min(1, 'Please select your experience level'),
  coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters'),
});

const perks = [
  { icon: Heart, title: 'Health Insurance', desc: 'Full family medical, dental & vision coverage' },
  { icon: Zap, title: 'Learning Budget', desc: '₹50,000/year for courses, books & conferences' },
  { icon: Users, title: 'Remote-First', desc: 'Work from anywhere in India with flexible hours' },
  { icon: TrendingUp, title: 'Stock Options', desc: 'ESOPs for early team members with real upside' },
];

function JobCard({ job }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/2 transition-colors"
      >
        <div className="flex-1 pr-4">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="tech-chip">{job.department}</span>
            <span className="text-muted text-xs flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
            <span className="text-muted text-xs flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
          </div>
          <h3 className="font-display font-bold text-main text-xl">{job.title}</h3>
          <p className="text-muted text-sm mt-1">Experience: {job.experience}</p>
        </div>
        <div className="shrink-0">
          {open ? <ChevronUp className="w-5 h-5 text-brand-400" /> : <ChevronDown className="w-5 h-5 text-muted" />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-border-color pt-5">
              <p className="text-muted text-sm leading-relaxed mb-5">{job.description}</p>
              <div>
                <h4 className="text-xs font-semibold text-main/50 uppercase tracking-wider mb-3">Requirements</h4>
                <ul className="space-y-2">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2 text-muted text-sm">
                      <CheckCircle className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CareersPage() {
  const [submitStatus, setSubmitStatus] = useState('idle');
  const { user } = useAuth();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(applySchema),
  });

  const openAuthModal = () => window.dispatchEvent(new Event('open-auth-modal'));

  const onSubmit = async (data) => {
    if (!user) { openAuthModal(); return; }
    setSubmitStatus('loading');
    try {
      const application = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        role: data.role,
        linkedin: data.linkedin?.trim() || '',
        portfolio: data.portfolio?.trim() || '',
        experience: data.experience,
        coverLetter: data.coverLetter.trim(),
        appliedAt: new Date().toISOString(),
        status: 'new',
        source: 'website-careers-form',
        userId: user.uid,
        userEmail: user.email,
      };

      await addDoc(collection(db, 'jobApplications'), application);

      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(application),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitStatus('success');
      reset();
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">Careers</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6">
              Build the Future with
              <br />
              <span className="gradient-text">People Who Care</span>
            </h1>
            <p className="text-muted text-xl max-w-2xl mx-auto">
              Join a team of engineers, designers, and product thinkers who ship production-grade software for businesses that matter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture / Perks */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Why Join Us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mt-2">
              We Take Care of <span className="gradient-text">Our People</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {perks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center card-hover"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-brand-500/20 to-violet-500/20 border border-brand-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-400" />
                  </div>
                  <h3 className="font-semibold text-main text-base mb-2">{perk.title}</h3>
                  <p className="text-muted text-sm">{perk.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Culture quote */}
          <div className="glass rounded-3xl p-8 md:p-12 border border-brand-500/15 text-center">
            <p className="text-main text-xl md:text-2xl leading-relaxed font-light italic max-w-3xl mx-auto mb-6">
              &ldquo;We don&apos;t hire for roles — we hire for impact. Everyone here owns a piece of the mission and has the autonomy to drive it.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center font-bold text-main text-sm">AB</div>
              <div className="text-left">
                <div className="text-main font-medium text-sm">Arjun Bharat</div>
                <div className="text-muted text-xs">Founder & CEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="section-label">Open Positions</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-main mt-2">
              Current <span className="gradient-text">Openings</span>
            </h2>
          </div>
          <div className="space-y-4">
            {jobOpenings.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Apply form */}
      <section className="section-padding" id="apply">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <Briefcase className="w-10 h-10 text-brand-400 mx-auto mb-3" />
              <h2 className="font-display font-bold text-main text-2xl mb-2">Apply Now</h2>
              <p className="text-muted">Don&apos;t see the right role? Apply anyway — we&apos;re always looking for great people.</p>
            </div>

            {/* Auth gate banner */}
            {!user && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between gap-4 bg-brand-500/10 border border-brand-500/25 rounded-2xl px-5 py-4 mb-6"
              >
                <div>
                  <p className="text-main text-sm font-semibold">Login required to submit an application</p>
                  <p className="text-muted text-xs mt-0.5">Your application will be linked to your account.</p>
                </div>
                <button
                  onClick={openAuthModal}
                  className="flex items-center gap-2 btn-primary text-sm py-2 px-4 shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Login
                </button>
              </motion.div>
            )}

            {submitStatus === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="font-display font-bold text-main text-xl mb-2">Application Submitted!</h3>
                <p className="text-muted">We&apos;ll review your application and get back to you within 5 business days.</p>
                <button onClick={() => setSubmitStatus('idle')} className="btn-secondary mt-6">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Full Name *</label>
                    <input {...register('name')} placeholder="Priya Sharma" className="input-field" />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Email Address *</label>
                    <input {...register('email')} type="email" placeholder="priya@example.com" className="input-field" />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Phone Number *</label>
                    <input {...register('phone')} type="tel" placeholder="+91 98765 43210" className="input-field" />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Role Applying For *</label>
                    <select {...register('role')} className="input-field">
                      <option value="">Select a role...</option>
                      {jobOpenings.map((j) => <option key={j.id}>{j.title}</option>)}
                      <option>Other / Open Application</option>
                    </select>
                    {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">LinkedIn Profile</label>
                    <input {...register('linkedin')} placeholder="https://linkedin.com/in/..." className="input-field" />
                    {errors.linkedin && <p className="text-red-400 text-xs mt-1">{errors.linkedin.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Portfolio / GitHub</label>
                    <input {...register('portfolio')} placeholder="https://github.com/..." className="input-field" />
                    {errors.portfolio && <p className="text-red-400 text-xs mt-1">{errors.portfolio.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Years of Experience *</label>
                  <select {...register('experience')} className="input-field">
                    <option value="">Select...</option>
                    <option>0–1 years (Fresher)</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                  {errors.experience && <p className="text-red-400 text-xs mt-1">{errors.experience.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Cover Letter / Why Us? *</label>
                  <textarea
                    {...register('coverLetter')}
                    rows={5}
                    placeholder="Tell us what excites you about Bharat Perpetual and why you'd be a great fit..."
                    className="input-field resize-none"
                  />
                  {errors.coverLetter && <p className="text-red-400 text-xs mt-1">{errors.coverLetter.message}</p>}
                </div>

                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                    Something went wrong. Please try again.
                  </div>
                )}

                <button type="submit" disabled={submitStatus === 'loading'} className="btn-primary w-full justify-center text-base py-3.5">
                  {submitStatus === 'loading' ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
                  ) : !user ? (
                    <><LogIn className="w-4 h-4" /> Login to Submit Application</>
                  ) : (
                    <><Send className="w-4 h-4" /> Submit Application</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
