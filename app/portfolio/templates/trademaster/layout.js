'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './trademaster.module.css';

// --- Icons ---
const Icons = {
    Menu: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>,
    X: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
    Phone: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    Mail: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
};

// --- Context ---
const TradeMasterContext = createContext();

export const useTradeMaster = () => useContext(TradeMasterContext);

export const THEMES = {
    ALL: { label: 'All Trades', color: '#2563eb' },
    HVAC: { label: 'HVAC', color: '#0ea5e9' },
    CONSTRUCTION: { label: 'Construction', color: '#f97316' },
    LANDSCAPING: { label: 'Landscaping', color: '#16a34a' },
};

export default function TradeMasterLayout({ children }) {
    const [activeTheme, setActiveTheme] = useState('ALL');
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Scroll listener
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    const isActive = (path) => {
        if (path === '/portfolio/templates/trademaster' && pathname === path) return true;
        if (path !== '/portfolio/templates/trademaster' && pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <TradeMasterContext.Provider value={{ activeTheme, setActiveTheme }}>
            <div className={styles.container} data-theme={activeTheme}>
                <div className={styles.grainOverlay}></div>
                {/* Header */}
                <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
                    <div className={`${styles.wrapper} ${styles.nav}`}>
                        <Link href="/portfolio/templates/trademaster" className={styles.logo}>
                            <span style={{ color: 'var(--tm-primary)' }}>Trade</span>Master
                            <span style={{ fontSize: '0.75rem', background: 'var(--tm-text)', color: 'white', padding: '2px 6px', borderRadius: 4, marginLeft: 8 }}>PRO</span>
                        </Link>

                        <nav className={styles.navLinks}>
                            <Link href="/portfolio/templates/trademaster" className={`${styles.navLink} ${isActive('/portfolio/templates/trademaster') ? styles.navLinkActive : ''}`}>Home</Link>
                            <Link href="/portfolio/templates/trademaster/services" className={`${styles.navLink} ${isActive('/portfolio/templates/trademaster/services') ? styles.navLinkActive : ''}`}>Services</Link>
                            <Link href="/portfolio/templates/trademaster/projects" className={`${styles.navLink} ${isActive('/portfolio/templates/trademaster/projects') ? styles.navLinkActive : ''}`}>Projects</Link>
                            <Link href="/portfolio/templates/trademaster/contact" className={`${styles.navLink} ${isActive('/portfolio/templates/trademaster/contact') ? styles.navLinkActive : ''}`}>Contact</Link>
                        </nav>

                        <div className={styles.flex} style={{ gap: '1rem', alignItems: 'center' }}>
                            <a href="tel:5551234567" className={styles.btnGlass} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', gap: '0.5rem' }}>
                                <Icons.Phone /> (555) 123-4567
                            </a>
                            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(true)}>
                                <Icons.Menu />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            className={styles.mobileMenuOverlay}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(false)} style={{ position: 'absolute', top: 20, right: 20 }}>
                                <Icons.X />
                            </button>
                            <Link href="/portfolio/templates/trademaster" className={styles.headingSection}>Home</Link>
                            <Link href="/portfolio/templates/trademaster/services" className={styles.headingSection}>Services</Link>
                            <Link href="/portfolio/templates/trademaster/projects" className={styles.headingSection}>Projects</Link>
                            <Link href="/portfolio/templates/trademaster/contact" className={styles.headingSection}>Contact</Link>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main Content */}
                <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                    {children}
                </main>

                {/* Professional Footer */}
                <footer className={styles.footerProfessional}>
                    <div className={styles.wrapper}>
                        <div className={styles.footerGrid}>
                            {/* Brand Col */}
                            <div className={styles.footerCol}>
                                <Link href="/portfolio/templates/trademaster" className={styles.logo} style={{ color: 'white', marginBottom: '1rem' }}>
                                    <span style={{ color: 'var(--tm-primary)' }}>Trade</span>Master
                                </Link>
                                <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
                                    Setting the standard in home services. Quality craftsmanship, reliable service, and transparent pricing.
                                </p>
                                <div style={{ marginTop: '1.5rem' }}>
                                    <a href="#" className={styles.socialIcon}><Icons.Phone /></a>
                                    <a href="#" className={styles.socialIcon}><Icons.Mail /></a>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className={styles.footerCol}>
                                <h4>Company</h4>
                                <ul>
                                    <li><Link href="/portfolio/templates/trademaster">Home</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/projects">Our Projects</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/contact">Get a Quote</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/contact">Careers</Link></li>
                                </ul>
                            </div>

                            {/* Services */}
                            <div className={styles.footerCol}>
                                <h4>Services</h4>
                                <ul>
                                    <li><Link href="/portfolio/templates/trademaster/services">HVAC & Cooling</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/services">Construction</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/services">Landscaping</Link></li>
                                    <li><Link href="/portfolio/templates/trademaster/services">Emergency Repair</Link></li>
                                </ul>
                            </div>

                            {/* Contact */}
                            <div className={styles.footerCol}>
                                <h4>Contact Us</h4>
                                <ul>
                                    <li style={{ color: '#94a3b8' }}>123 Builder Lane<br />Los Angeles, CA 90210</li>
                                    <li><a href="tel:5551234567">(555) 123-4567</a></li>
                                    <li><a href="mailto:hello@trademaster.com">hello@trademaster.com</a></li>
                                </ul>
                            </div>
                        </div>

                        <div className={styles.footerBottom}>
                            <div>© 2024 TradeMaster Pro. All rights reserved.</div>
                            <div className={styles.flex} style={{ gap: '1.5rem' }}>
                                <Link href="/portfolio/templates/trademaster/privacy">Privacy Policy</Link>
                                <Link href="/portfolio/templates/trademaster/terms">Terms of Service</Link>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </TradeMasterContext.Provider>
    );
}
