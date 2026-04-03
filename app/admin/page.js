'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query, deleteDoc, doc } from 'firebase/firestore';
import {
    Shield, Loader2, Trash2, Mail, Phone, Calendar, MessageSquare,
    Briefcase, ExternalLink, Users, FileText, AlertTriangle,
} from 'lucide-react';

const TABS = ['Contact Inquiries', 'Job Applications'];

function formatDate(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
}

function StatusBadge({ status }) {
    const map = {
        new: { label: 'New', cls: 'bg-blue-500/15 text-blue-400 border-blue-500/25' },
        screening: { label: 'Screening', cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25' },
        interview: { label: 'Interview', cls: 'bg-violet-500/15 text-violet-400 border-violet-500/25' },
        offer: { label: 'Offer Extended', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' },
        rejected: { label: 'Rejected', cls: 'bg-red-500/15 text-red-400 border-red-500/25' },
    };
    const s = map[status] || map.new;
    return <span className={`text-xs font-medium px-2 py-0.5 rounded-lg border ${s.cls}`}>{s.label}</span>;
}

function DeleteButton({ onDelete }) {
    const [confirming, setConfirming] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleClick = () => {
        if (!confirming) { setConfirming(true); return; }
        setDeleting(true);
        onDelete().finally(() => setDeleting(false));
    };

    return (
        <button
            onClick={handleClick}
            onBlur={() => setTimeout(() => setConfirming(false), 200)}
            disabled={deleting}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-200 ${confirming
                ? 'bg-red-500/20 border-red-500/40 text-red-300 hover:bg-red-500/30'
                : 'bg-white/5 border-border-color text-muted hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10'
                }`}
        >
            {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />}
            {confirming ? 'Confirm Delete' : 'Delete'}
        </button>
    );
}

export default function AdminPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const [contacts, setContacts] = useState([]);
    const [applications, setApplications] = useState([]);
    const [fetching, setFetching] = useState(true);

    // Guard: must be admin
    useEffect(() => {
        if (!loading && (!user || !user.isAdmin)) {
            router.push('/');
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (!user?.isAdmin) return;
        setFetching(true);
        (async () => {
            try {
                const [cSnap, aSnap] = await Promise.all([
                    getDocs(query(collection(db, 'contacts'))),
                    getDocs(query(collection(db, 'jobApplications'))),
                ]);
                const sortDesc = (a, b) =>
                    new Date(b.submittedAt || b.appliedAt || 0) - new Date(a.submittedAt || a.appliedAt || 0);

                setContacts(cSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc));
                setApplications(aSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc));
            } catch (err) {
                console.error('Failed to fetch admin data', err);
            } finally {
                setFetching(false);
            }
        })();
    }, [user]);

    const deleteContact = async (id) => {
        await deleteDoc(doc(db, 'contacts', id));
        setContacts((prev) => prev.filter((c) => c.id !== id));
    };

    const deleteApplication = async (id) => {
        await deleteDoc(doc(db, 'jobApplications', id));
        setApplications((prev) => prev.filter((a) => a.id !== id));
    };

    if (loading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
            </div>
        );
    }

    if (!user.isAdmin) return null;

    return (
        <div className="pt-24 pb-20 min-h-screen">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-500/30 border border-amber-500/30 flex items-center justify-center">
                            <Shield className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <h1 className="font-display font-bold text-main text-2xl">Admin Dashboard</h1>
                            <p className="text-muted text-sm">All user submissions — view and manage</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                        <StatCard
                            icon={<MessageSquare className="w-5 h-5 text-brand-400" />}
                            label="Total Inquiries"
                            value={contacts.length}
                            color="brand"
                        />
                        <StatCard
                            icon={<Briefcase className="w-5 h-5 text-violet-400" />}
                            label="Total Applications"
                            value={applications.length}
                            color="violet"
                        />
                        <StatCard
                            icon={<Users className="w-5 h-5 text-cyan-400" />}
                            label="Total Submissions"
                            value={contacts.length + applications.length}
                            color="cyan"
                        />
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
                            <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-md ${activeTab === i ? 'bg-white/20' : 'bg-white/5'
                                }`}>
                                {i === 0 ? contacts.length : applications.length}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Table area */}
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
                                    <EmptyAdmin label="No contact inquiries yet." />
                                ) : (
                                    <div className="space-y-4">
                                        {contacts.map((c, i) => (
                                            <motion.div
                                                key={c.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.02 }}
                                                className="glass rounded-2xl p-6"
                                            >
                                                <div className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between mb-4">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <h3 className="font-semibold text-main text-base truncate">{c.name}</h3>
                                                            {c.company && <span className="tech-chip text-xs">{c.company}</span>}
                                                        </div>
                                                        <div className="flex flex-wrap gap-3 mt-1.5">
                                                            <a href={`mailto:${c.email}`} className="flex items-center gap-1 text-muted text-xs hover:text-brand-400 transition-colors">
                                                                <Mail className="w-3 h-3" />{c.email}
                                                            </a>
                                                            {c.phone && (
                                                                <span className="flex items-center gap-1 text-muted text-xs">
                                                                    <Phone className="w-3 h-3" />{c.phone}
                                                                </span>
                                                            )}
                                                            <span className="flex items-center gap-1 text-muted text-xs">
                                                                <Calendar className="w-3 h-3" />{formatDate(c.submittedAt)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <DeleteButton onDelete={() => deleteContact(c.id)} />
                                                </div>

                                                {c.service && (
                                                    <div className="mb-2">
                                                        <span className="text-xs text-brand-400 font-medium">{c.service}</span>
                                                    </div>
                                                )}
                                                <p className="text-muted text-sm leading-relaxed">{c.message}</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                )
                            )}

                            {/* Job Applications */}
                            {activeTab === 1 && (
                                applications.length === 0 ? (
                                    <EmptyAdmin label="No job applications yet." />
                                ) : (
                                    <div className="space-y-4">
                                        {applications.map((a, i) => (
                                            <motion.div
                                                key={a.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.02 }}
                                                className="glass rounded-2xl p-6"
                                            >
                                                <div className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between mb-4">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <h3 className="font-semibold text-main text-base truncate">{a.name}</h3>
                                                            <StatusBadge status={a.status} />
                                                        </div>
                                                        <div className="flex flex-wrap gap-3 mt-1.5">
                                                            <a href={`mailto:${a.email}`} className="flex items-center gap-1 text-muted text-xs hover:text-brand-400 transition-colors">
                                                                <Mail className="w-3 h-3" />{a.email}
                                                            </a>
                                                            <span className="flex items-center gap-1 text-muted text-xs">
                                                                <Phone className="w-3 h-3" />{a.phone}
                                                            </span>
                                                            <span className="flex items-center gap-1 text-muted text-xs">
                                                                <Calendar className="w-3 h-3" />{formatDate(a.appliedAt)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <DeleteButton onDelete={() => deleteApplication(a.id)} />
                                                </div>

                                                <div className="flex items-center gap-3 mb-3 flex-wrap">
                                                    <span className="tech-chip text-xs">{a.role}</span>
                                                    <span className="text-muted text-xs">{a.experience}</span>
                                                    {a.linkedin && (
                                                        <a href={a.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-brand-400 text-xs hover:underline">
                                                            <ExternalLink className="w-3 h-3" /> LinkedIn
                                                        </a>
                                                    )}
                                                    {a.portfolio && (
                                                        <a href={a.portfolio} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-brand-400 text-xs hover:underline">
                                                            <ExternalLink className="w-3 h-3" /> Portfolio
                                                        </a>
                                                    )}
                                                </div>
                                                <p className="text-muted text-sm leading-relaxed">{a.coverLetter}</p>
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

function StatCard({ icon, label, value, color }) {
    const colors = {
        brand: 'from-brand-500/10 to-violet-500/10 border-brand-500/20',
        violet: 'from-violet-500/10 to-purple-500/10 border-violet-500/20',
        cyan: 'from-cyan-500/10 to-blue-500/10 border-cyan-500/20',
    };
    return (
        <div className={`glass rounded-2xl p-5 bg-gradient-to-br border ${colors[color]}`}>
            <div className="flex items-center gap-2 mb-2">
                {icon}
                <span className="text-muted text-xs font-medium">{label}</span>
            </div>
            <div className="font-display font-bold text-main text-3xl">{value}</div>
        </div>
    );
}

function EmptyAdmin({ label }) {
    return (
        <div className="glass rounded-3xl p-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-border-color flex items-center justify-center mx-auto mb-4">
                <FileText className="w-7 h-7 text-muted" />
            </div>
            <p className="text-muted">{label}</p>
        </div>
    );
}
