'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Loader2, Send, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export default function ContactPage() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const { user } = useAuth();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
  });

  const openAuthModal = () => {
    window.dispatchEvent(new Event('open-auth-modal'));
  };

  const onSubmit = async (data) => {
    if (!user) {
      openAuthModal();
      return;
    }
    setStatus('loading');
    try {
      const submission = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        company: data.company?.trim() || '',
        phone: data.phone?.trim() || '',
        service: data.service || '',
        message: data.message.trim(),
        submittedAt: new Date().toISOString(),
        source: 'website-contact-form',
        userId: user.uid,
        userEmail: user.email,
      };

      // 1. Write directly to Firestore using authenticated client SDK
      await addDoc(collection(db, 'contacts'), submission);

      // 2. Trigger API to send email
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative section-padding overflow-hidden grid-bg">
        <div className="absolute top-0 right-1/3 w-[400px] h-[300px] bg-brand-600/12 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">Contact Us</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-main mt-3 mb-6">
              Let&apos;s Build Something
              <br />
              <span className="gradient-text">Great Together</span>
            </h1>
            <p className="text-muted text-xl max-w-xl mx-auto">
              Tell us about your project. We&apos;ll get back to you with a tailored proposal within 48 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="glass rounded-3xl p-8 md:p-10">
                <h2 className="font-display font-bold text-main text-2xl mb-2">Send Us a Message</h2>
                <p className="text-muted text-sm mb-6">Fill out the form below and we&apos;ll be in touch shortly.</p>

                {/* Auth gate banner */}
                {!user && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between gap-4 bg-brand-500/10 border border-brand-500/25 rounded-2xl px-5 py-4 mb-6"
                  >
                    <div>
                      <p className="text-main text-sm font-semibold">Login required to send a message</p>
                      <p className="text-muted text-xs mt-0.5">Your submission will be linked to your account.</p>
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

                {status === 'success' ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-display font-bold text-main text-xl mb-2">Message Sent!</h3>
                    <p className="text-muted">We&apos;ll get back to you within 24–48 hours.</p>
                    <button onClick={() => setStatus('idle')} className="btn-secondary mt-6">Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-muted mb-2">Full Name *</label>
                        <input {...register('name')} placeholder="Rahul Sharma" className="input-field" />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted mb-2">Email Address *</label>
                        <input {...register('email')} type="email" placeholder="rahul@company.com" className="input-field" />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-muted mb-2">Company (optional)</label>
                        <input {...register('company')} placeholder="Acme Corp" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted mb-2">Phone (optional)</label>
                        <input {...register('phone')} type="tel" placeholder="+91 98765 43210" className="input-field" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-muted mb-2">Service Interested In</label>
                      <select {...register('service')} className="input-field">
                        <option value="">Select a service...</option>
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>Cloud Solutions</option>
                        <option>AI / ML Solutions</option>
                        <option>UI/UX Design</option>
                        <option>SaaS Development</option>
                        <option>DevOps &amp; Automation</option>
                        <option>Other / Not sure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-muted mb-2">Your Message *</label>
                      <textarea
                        {...register('message')}
                        rows={5}
                        placeholder="Tell us about your project — what you're building, your timeline, and any specific requirements..."
                        className="input-field resize-none"
                      />
                      {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        Something went wrong. Please try again or email us directly.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center text-base py-3.5"
                    >
                      {status === 'loading' ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                      ) : !user ? (
                        <><LogIn className="w-4 h-4" /> Login to Send Message</>
                      ) : (
                        <><Send className="w-4 h-4" /> Send Message</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Contact info */}
              <div className="glass rounded-3xl p-7">
                <h3 className="font-display font-bold text-main text-lg mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@bharatperpetual.com" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-brand-400" />
                    </div>
                    <div>
                      <div className="text-muted text-xs uppercase tracking-wider mb-0.5">Email</div>
                      <div className="text-main text-sm group-hover:text-brand-400 transition-colors">hello@bharatperpetual.com</div>
                    </div>
                  </a>
                  <a href="tel:+919876543210" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <div className="text-muted text-xs uppercase tracking-wider mb-0.5">Phone</div>
                      <div className="text-main text-sm group-hover:text-violet-400 transition-colors">+91 98765 43210</div>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-muted text-xs uppercase tracking-wider mb-0.5">Office</div>
                      <div className="text-main text-sm leading-relaxed">HITEC City, Hyderabad<br />Telangana 500 081, India</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response promise */}
              <div className="glass rounded-3xl p-7">
                <h3 className="font-display font-bold text-main text-lg mb-4">What Happens Next?</h3>
                <div className="space-y-4">
                  {[
                    { step: '01', text: 'We review your message within 4 business hours' },
                    { step: '02', text: 'A senior engineer schedules a discovery call' },
                    { step: '03', text: 'You receive a detailed proposal within 48 hours' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <div className="font-display font-bold text-brand-400 text-sm shrink-0 w-6">{item.step}</div>
                      <p className="text-muted text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="glass rounded-3xl p-7">
                <h3 className="font-display font-bold text-main text-base mb-3">Business Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted">Monday – Friday</span><span className="text-main">9:00 AM – 7:00 PM IST</span></div>
                  <div className="flex justify-between"><span className="text-muted">Saturday</span><span className="text-main">10:00 AM – 4:00 PM IST</span></div>
                  <div className="flex justify-between"><span className="text-muted">Sunday</span><span className="text-muted">Closed</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
