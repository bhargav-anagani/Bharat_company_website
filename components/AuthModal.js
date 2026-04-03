'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Phone, Chrome, Loader2, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AuthModal({ isOpen, onClose, defaultTab = 'signin' }) {
    const [tab, setTab] = useState(defaultTab);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState('');

    // Sign-in fields
    const [signinEmail, setSigninEmail] = useState('');
    const [signinPassword, setSigninPassword] = useState('');

    // Sign-up fields
    const [signupName, setSignupName] = useState('');
    const [signupPhone, setSignupPhone] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');

    const { login, signup, loginWithGoogle } = useAuth();

    const resetFields = () => {
        setError('');
        setSigninEmail(''); setSigninPassword('');
        setSignupName(''); setSignupPhone(''); setSignupEmail(''); setSignupPassword('');
        setShowPassword(false);
    };

    const switchTab = (t) => { setTab(t); resetFields(); };

    const handleClose = () => { resetFields(); onClose(); };

    const friendlyError = (code) => {
        const map = {
            'auth/invalid-credential': 'Email or password is incorrect.',
            'auth/user-not-found': 'No account found with this email.',
            'auth/wrong-password': 'Incorrect password.',
            'auth/email-already-in-use': 'An account with this email already exists.',
            'auth/weak-password': 'Password must be at least 6 characters.',
            'auth/invalid-email': 'Please enter a valid email address.',
            'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
            'auth/too-many-requests': 'Too many attempts. Please try again later.',
        };
        return map[code] || 'Something went wrong. Please try again.';
    };

    const handleSignin = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        try {
            await login(signinEmail, signinPassword);
            handleClose();
        } catch (err) {
            setError(friendlyError(err.code));
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        if (!signupName.trim()) { setError('Please enter your full name.'); return; }
        if (!signupPhone.trim()) { setError('Please enter your phone number.'); return; }
        setLoading(true); setError('');
        try {
            await signup(signupName.trim(), signupEmail, signupPhone.trim(), signupPassword);
            handleClose();
        } catch (err) {
            setError(friendlyError(err.code));
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setGoogleLoading(true); setError('');
        try {
            await loginWithGoogle();
            handleClose();
        } catch (err) {
            setError(friendlyError(err.code));
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        key="modal"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="glass rounded-3xl w-full max-w-md p-8 shadow-2xl relative">
                            {/* Close Button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-5 right-5 p-1.5 rounded-lg text-muted hover:text-main hover:bg-white/5 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Header */}
                            <div className="mb-7">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center mb-4">
                                    <User className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="font-display font-bold text-main text-2xl">
                                    {tab === 'signin' ? 'Welcome back' : 'Create account'}
                                </h2>
                                <p className="text-muted text-sm mt-1">
                                    {tab === 'signin'
                                        ? 'Sign in to send queries and track your submissions.'
                                        : 'Join to send queries and track your submissions.'}
                                </p>
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-1 p-1 rounded-xl bg-white/5 mb-6">
                                {[
                                    { id: 'signin', label: 'Sign In' },
                                    { id: 'signup', label: 'Create Account' },
                                ].map((t) => (
                                    <button
                                        key={t.id}
                                        onClick={() => switchTab(t.id)}
                                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${tab === t.id
                                            ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                                            : 'text-muted hover:text-main'
                                            }`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>

                            {/* Google Button */}
                            <button
                                onClick={handleGoogle}
                                disabled={googleLoading || loading}
                                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-border-color bg-white/3 hover:bg-white/8 text-main text-sm font-medium transition-all duration-200 mb-5 disabled:opacity-60"
                            >
                                {googleLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                )}
                                Continue with Google
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-3 mb-5">
                                <div className="flex-1 h-px bg-border-color" />
                                <span className="text-muted text-xs">or</span>
                                <div className="flex-1 h-px bg-border-color" />
                            </div>

                            {/* Error Alert */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-4"
                                    >
                                        <AlertCircle className="w-4 h-4 shrink-0" />
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Sign In Form */}
                            {tab === 'signin' && (
                                <form onSubmit={handleSignin} className="space-y-4">
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type="email"
                                            placeholder="Email address"
                                            value={signinEmail}
                                            onChange={(e) => setSigninEmail(e.target.value)}
                                            required
                                            className="input-field !pl-12"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Password"
                                            value={signinPassword}
                                            onChange={(e) => setSigninPassword(e.target.value)}
                                            required
                                            className="input-field !pl-12 pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-main transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary w-full justify-center py-3 disabled:opacity-60"
                                    >
                                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
                                    </button>
                                </form>
                            )}

                            {/* Sign Up Form */}
                            {tab === 'signup' && (
                                <form onSubmit={handleSignup} className="space-y-4">
                                    <div className="relative">
                                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            value={signupName}
                                            onChange={(e) => setSignupName(e.target.value)}
                                            required
                                            className="input-field !pl-12"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={signupPhone}
                                            onChange={(e) => setSignupPhone(e.target.value)}
                                            required
                                            className="input-field !pl-12"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={signupEmail}
                                            onChange={(e) => setSignupEmail(e.target.value)}
                                            required
                                            className="input-field !pl-12"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Password (min. 6 characters)"
                                            value={signupPassword}
                                            onChange={(e) => setSignupPassword(e.target.value)}
                                            required
                                            className="input-field !pl-12 pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-main transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary w-full justify-center py-3 disabled:opacity-60"
                                    >
                                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                                    </button>
                                </form>
                            )}

                            {/* Switch link */}
                            <p className="text-center text-muted text-xs mt-5">
                                {tab === 'signin' ? (
                                    <>Don&apos;t have an account?{' '}
                                        <button onClick={() => switchTab('signup')} className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                                            Create one
                                        </button>
                                    </>
                                ) : (
                                    <>Already have an account?{' '}
                                        <button onClick={() => switchTab('signin')} className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                                            Sign in
                                        </button>
                                    </>
                                )}
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
