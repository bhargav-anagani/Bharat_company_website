'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { User, Mail, Phone, FileText, Briefcase, Calendar, LogIn, Loader2, MessageSquare } from 'lucide-react';

const TABS = ['Contact Inquiries', 'Job Applications'];

function formatDate(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
}

export default function ProfilePage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const [contacts, setContacts] = useState([]);
    const [applications, setApplications] = useState([]);
    const [fetching, setFetching] = useState(true);

    // Redirect if not logged in once auth resolves
    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
            window.dispatchEvent(new Event('open-auth-modal'));
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (!user) return;
        setFetching(true);
        (async () => {
            try {
                const sortDesc = (a, b) =>
                    new Date(b.submittedAt || b.appliedAt || 0) - new Date(a.submittedAt || a.appliedAt || 0);
                const [cSnap, aSnap] = await Promise.all([
                    getDocs(query(collection(db, 'contacts'), where('userId', '==', user.uid))),
                    getDocs(query(collection(db, 'jobApplications'), where('userId', '==', user.uid))),
                ]);
                setContacts(cSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc));
                setApplications(aSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc));
            } catch (err) {
                console.error('Failed to fetch submissions', err);
            } finally {
                setFetching(false);
            }
        })();
    }, [user]);

    if (loading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
            </div>
        );
    }

    const displayName = user.name || user.displayName || user.email?.split('@')[0] || 'User';
    const initials = displayName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <div className="pt-24 pb-20 min-h-screen">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Profile header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass rounded-3xl p-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold shadow-xl shadow-brand-500/25">
                        {initials}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                            <h1 className="font-display font-bold text-main text-2xl">{displayName}</h1>
                            {user.isAdmin && (
                                <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                                    ADMIN
                                </span>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <span className="flex items-center gap-1.5 text-muted text-sm"><Mail className="w-3.5 h-3.5" />{user.email}</span>
                            {user.phone && <span className="flex items-center gap-1.5 text-muted text-sm"><Phone className="w-3.5 h-3.5" />{user.phone}</span>}
                        </div>
                    </div>
                    <div className="flex gap-3 text-center">
                        <div className="glass rounded-2xl px-5 py-3">
                            <div className="font-display font-bold text-main text-xl">{contacts.length}</div>
                            <div className="text-muted text-xs mt-0.5">Inquiries</div>
                        </div>
                        <div className="glass rounded-2xl px-5 py-3">
                            <div className="font-display font-bold text-main text-xl">{applications.length}</div>
                            <div className="text-muted text-xs mt-0.5">Applications</div>
                        </div>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-1 p-1 rounded-xl bg-white/5 mb-6 w-full max-w-xs">
                    {TABS.map((tab, i) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(i)}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${activeTab === i
                                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                                : 'text-muted hover:text-main'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {fetching ? (
                    <div className="flex items-center justify-center py-24">
                        <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Contact Inquiries */}
                            {activeTab === 0 && (
                                contacts.length === 0 ? (
                                    <EmptyState
                                        icon={<MessageSquare className="w-8 h-8 text-muted" />}
                                        title="No inquiries yet"
                                        desc="Your contact form submissions will appear here."
                                        href="/contact"
                                        cta="Send a Message"
                                    />
                                ) : (
                                    <div className="space-y-4">
                                        {contacts.map((c) => (
                                            <motion.div
                                                key={c.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="glass rounded-2xl p-6"
                                            >
                                                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                                                    <div>
                                                        <h3 className="font-semibold text-main text-base">{c.service || 'General Inquiry'}</h3>
                                                        {c.company && <p className="text-muted text-xs mt-0.5">{c.company}</p>}
                                                    </div>
                                                    <span className="flex items-center gap-1.5 text-muted text-xs shrink-0">
                                                        <Calendar className="w-3 h-3" />
                                                        {formatDate(c.submittedAt)}
                                                    </span>
                                                </div>
                                                <p className="text-muted text-sm leading-relaxed line-clamp-3">{c.message}</p>
                                                {c.phone && (
                                                    <div className="flex items-center gap-1.5 text-muted text-xs mt-3">
                                                        <Phone className="w-3 h-3" /> {c.phone}
                                                    </div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                )
                            )}

                            {/* Job Applications */}
                            {activeTab === 1 && (
                                applications.length === 0 ? (
                                    <EmptyState
                                        icon={<Briefcase className="w-8 h-8 text-muted" />}
                                        title="No applications yet"
                                        desc="Your job applications will appear here."
                                        href="/careers#apply"
                                        cta="Apply Now"
                                    />
                                ) : (
                                    <div className="space-y-4">
                                        {applications.map((a) => (
                                            <motion.div
                                                key={a.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="glass rounded-2xl p-6"
                                            >
                                                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                                                    <div>
                                                        <h3 className="font-semibold text-main text-base">{a.role}</h3>
                                                        <p className="text-muted text-xs mt-0.5">{a.experience} experience</p>
                                                    </div>
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <StatusBadge status={a.status} />
                                                        <span className="flex items-center gap-1.5 text-muted text-xs">
                                                            <Calendar className="w-3 h-3" />
                                                            {formatDate(a.appliedAt)}
                                                        </span>
                                                    </div>
                                                </div>
                                                <p className="text-muted text-sm leading-relaxed line-clamp-3">{a.coverLetter}</p>
                                                <div className="flex gap-4 mt-3 flex-wrap">
                                                    {a.linkedin && (
                                                        <a href={a.linkedin} target="_blank" rel="noreferrer" className="text-brand-400 text-xs hover:underline">LinkedIn ↗</a>
                                                    )}
                                                    {a.portfolio && (
                                                        <a href={a.portfolio} target="_blank" rel="noreferrer" className="text-brand-400 text-xs hover:underline">Portfolio ↗</a>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )
                            )}
                        </motion.div>
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const map = {
        new: { label: 'Under Review', cls: 'bg-blue-500/15 text-blue-400 border-blue-500/25' },
        screening: { label: 'Screening', cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25' },
        interview: { label: 'Interview', cls: 'bg-violet-500/15 text-violet-400 border-violet-500/25' },
        offer: { label: 'Offer Extended', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' },
        rejected: { label: 'Not Selected', cls: 'bg-red-500/15 text-red-400 border-red-500/25' },
    };
    const s = map[status] || map.new;
    return (
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-lg border ${s.cls}`}>
            {s.label}
        </span>
    );
}

function EmptyState({ icon, title, desc, href, cta }) {
    return (
        <div className="glass rounded-3xl p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-border-color flex items-center justify-center mx-auto mb-4">
                {icon}
            </div>
            <h3 className="font-display font-semibold text-main text-lg mb-2">{title}</h3>
            <p className="text-muted text-sm mb-6">{desc}</p>
            <a href={href} className="btn-primary text-sm py-2.5 px-5">{cta}</a>
        </div>
    );
}
