'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, LogIn, LogOut, User, LayoutDashboard, FileText, ChevronDown, Shield } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import AuthModal from '@/components/AuthModal';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
];

function Avatar({ name, email }) {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : email?.[0]?.toUpperCase() ?? '?';
  return (
    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-brand-500/25 shrink-0">
      {initials}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, loading } = useAuth();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); setProfileOpen(false); }, [pathname]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Listen for global open-auth-modal event (from forms)
  useEffect(() => {
    const handler = () => setAuthModalOpen(true);
    window.addEventListener('open-auth-modal', handler);
    return () => window.removeEventListener('open-auth-modal', handler);
  }, []);

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    router.push('/');
  };

  const displayName = user?.name || user?.displayName || user?.email?.split('@')[0] || 'User';

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'glass border-b border-border-color shadow-2xl'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center shadow-lg group-hover:shadow-brand-500/40 transition-shadow duration-300">
                <Zap className="w-5 h-5 text-main" />
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-700 text-main text-base leading-tight block">
                  Bharat Perpetual
                </span>
                <span className="text-xs text-muted leading-none">IT Systems</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${pathname === link.href
                      ? 'text-brand-400 bg-brand-500/10'
                      : 'text-muted hover:text-main hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Right Area */}
            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />

              {!loading && (
                <>
                  {user ? (
                    /* Profile Dropdown */
                    <div className="relative" ref={dropdownRef}>
                      <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-white/5 transition-colors"
                      >
                        <Avatar name={user.name || user.displayName} email={user.email} />
                        <span className="text-sm font-medium text-main max-w-[100px] truncate">{displayName}</span>
                        {user.isAdmin && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30">
                            ADMIN
                          </span>
                        )}
                        <ChevronDown className={`w-4 h-4 text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {profileOpen && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-56 glass rounded-2xl border border-border-color shadow-2xl overflow-hidden"
                          >
                            {/* User info */}
                            <div className="px-4 py-3 border-b border-border-color">
                              <p className="text-main text-sm font-semibold truncate">{displayName}</p>
                              <p className="text-muted text-xs truncate">{user.email}</p>
                            </div>
                            {/* Menu items */}
                            <div className="py-1.5">
                              <Link
                                href="/profile"
                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-main hover:bg-white/5 transition-colors"
                              >
                                <FileText className="w-4 h-4" />
                                My Submissions
                              </Link>
                              {user.isAdmin && (
                                <Link
                                  href="/admin"
                                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-amber-400 hover:text-amber-300 hover:bg-amber-500/5 transition-colors"
                                >
                                  <Shield className="w-4 h-4" />
                                  Admin Dashboard
                                </Link>
                              )}
                            </div>
                            <div className="border-t border-border-color py-1.5">
                              <button
                                onClick={handleLogout}
                                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
                              >
                                <LogOut className="w-4 h-4" />
                                Sign Out
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    /* Login Button */
                    <button
                      onClick={() => setAuthModalOpen(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border-color bg-white/3 hover:bg-white/8 text-main text-sm font-medium transition-all duration-200"
                    >
                      <LogIn className="w-4 h-4" />
                      Login
                    </button>
                  )}

                  <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-muted hover:text-main hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden glass border-t border-border-color overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${pathname === link.href
                          ? 'text-brand-400 bg-brand-500/10'
                          : 'text-muted hover:text-main hover:bg-white/5'
                        }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Auth */}
                <div className="pt-2 space-y-2 border-t border-border-color mt-2">
                  {user ? (
                    <>
                      {/* User info */}
                      <div className="flex items-center gap-3 px-4 py-2">
                        <Avatar name={user.name || user.displayName} email={user.email} />
                        <div>
                          <p className="text-main text-sm font-semibold">{displayName}</p>
                          <p className="text-muted text-xs">{user.email}</p>
                        </div>
                      </div>
                      <Link href="/profile" className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-muted hover:text-main hover:bg-white/5 transition-colors">
                        <FileText className="w-4 h-4" /> My Submissions
                      </Link>
                      {user.isAdmin && (
                        <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-amber-400 hover:bg-amber-500/5 transition-colors">
                          <Shield className="w-4 h-4" /> Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/5 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => { setIsOpen(false); setAuthModalOpen(true); }}
                      className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium text-main border border-border-color hover:bg-white/5 transition-colors"
                    >
                      <LogIn className="w-4 h-4" /> Login / Create Account
                    </button>
                  )}
                  <Link href="/contact" className="btn-primary w-full text-sm justify-center">
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Auth Modal — rendered outside header to avoid z-index issues */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
