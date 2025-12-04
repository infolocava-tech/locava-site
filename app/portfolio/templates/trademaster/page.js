'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import styles from './trademaster.module.css';
import { useTradeMaster, THEMES } from './layout';

// --- Icons ---
const Icons = {
    ArrowRight: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
};

// --- Sub-Components ---

const BeforeAfterSlider = ({ before, after }) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef(null);

    return (
        <div className={styles.comparisonContainer} ref={containerRef} onMouseMove={(e) => {
            const rect = containerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            setSliderPosition((x / rect.width) * 100);
        }}>
            <img src={after} alt="After" className={styles.comparisonImage} />
            <div className={styles.comparisonOverlay} style={{ width: `${sliderPosition}%` }}>
                <img src={before} alt="Before" className={styles.comparisonImage} style={{ width: '100vw', maxWidth: 'none' }} />
            </div>
            <div className={styles.comparisonHandle} style={{ left: `${sliderPosition}%` }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6" /></svg>
            </div>
            <div style={{ position: 'absolute', bottom: 20, left: 20, background: 'rgba(0,0,0,0.5)', color: 'white', padding: '4px 8px', borderRadius: 4, fontSize: 12, fontWeight: 'bold' }}>BEFORE</div>
            <div style={{ position: 'absolute', bottom: 20, right: 20, background: 'rgba(0,0,0,0.5)', color: 'white', padding: '4px 8px', borderRadius: 4, fontSize: 12, fontWeight: 'bold' }}>AFTER</div>
        </div>
    );
};

const CostEstimator = () => {
    const [sqft, setSqft] = useState(500);
    const [quality, setQuality] = useState(1); // 1: Standard, 2: Premium, 3: Luxury

    const calculateCost = () => {
        const baseRate = 50;
        const multiplier = quality === 1 ? 1 : quality === 2 ? 1.5 : 2.2;
        return (sqft * baseRate * multiplier).toLocaleString();
    };

    return (
        <div className={`${styles.estimator} ${styles.glass}`}>
            <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Quick Estimator</h3>
            <div style={{ marginBottom: '1.5rem' }}>
                <label className={styles.textLarge} style={{ fontSize: '0.875rem', fontWeight: 600 }}>Project Size: {sqft} sq ft</label>
                <input
                    type="range"
                    min="100"
                    max="2000"
                    step="50"
                    value={sqft}
                    onChange={(e) => setSqft(Number(e.target.value))}
                    className={styles.rangeInput}
                />
            </div>
            <div style={{ marginBottom: '2rem' }}>
                <label className={styles.textLarge} style={{ fontSize: '0.875rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Finish Quality</label>
                <div className={styles.flex} style={{ gap: '0.5rem' }}>
                    {['Standard', 'Premium', 'Luxury'].map((l, i) => (
                        <button
                            key={l}
                            onClick={() => setQuality(i + 1)}
                            className={styles.btnGlass}
                            style={{
                                flex: 1,
                                background: quality === i + 1 ? 'var(--tm-primary)' : 'transparent',
                                color: quality === i + 1 ? 'white' : 'var(--tm-text)',
                                borderColor: quality === i + 1 ? 'var(--tm-primary)' : 'var(--tm-border)',
                                padding: '0.5rem'
                            }}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            </div>
            <div style={{ textAlign: 'center', padding: '1.5rem', background: 'var(--tm-bg)', borderRadius: 'var(--tm-radius)' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--tm-text-muted)', marginBottom: '0.25rem' }}>Estimated Range</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--tm-primary)' }}>${calculateCost()}</div>
            </div>
        </div>
    );
};



const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.glass} style={{ borderRadius: '1rem', overflow: 'hidden' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '1.5rem',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: 'var(--tm-text)',
                    fontWeight: 700,
                    fontSize: '1.125rem',
                }}
            >
                {question}
                <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    style={{ color: 'var(--tm-primary)', fontSize: '1.5rem', lineHeight: 1 }}
                >
                    +
                </motion.span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--tm-text-muted)', lineHeight: 1.6 }}>
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function HomePage() {
    const { activeTheme, setActiveTheme } = useTradeMaster();

    return (
        <>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroBg}>
                    <motion.img
                        key={activeTheme}
                        src={THEMES[activeTheme].img || 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000'}
                        alt="Hero Background"
                        className={styles.heroImage}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    />
                    <div className={styles.heroOverlay}></div>
                </div>

                <div className={styles.wrapper} style={{ position: 'relative', zIndex: 10, width: '100%' }}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.9)', borderRadius: '99px', marginBottom: '1.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--tm-text)' }}>
                            ★ #1 Rated Home Services in the Valley
                        </div>
                        <h1 className={styles.headingDisplay}>
                            Build.<br />Repair.<br /><span style={{ color: 'var(--tm-primary)' }}>Transform.</span>
                        </h1>
                        <p className={styles.textLarge} style={{ margin: '2rem 0', maxWidth: '500px' }}>
                            Experience the new standard in home services. From emergency HVAC repairs to luxury construction projects, we deliver perfection.
                        </p>
                        <div className={styles.flex} style={{ gap: '1rem' }}>
                            <Link href="/portfolio/templates/trademaster/contact" className={styles.btnPrimary}>
                                Get Started <Icons.ArrowRight />
                            </Link>
                            <Link href="/portfolio/templates/trademaster/projects" className={styles.btnGlass}>
                                View Portfolio
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Bento Grid */}
            <section className={styles.section}>
                <div className={styles.wrapper}>
                    <div className={styles.flexBetween} style={{ marginBottom: '3rem', alignItems: 'flex-end' }}>
                        <div>
                            <h2 className={styles.headingSection}>Why Choose Us</h2>
                            <p className={styles.textLarge}>Innovation meets craftsmanship.</p>
                        </div>
                        <div className={styles.flex} style={{ gap: '0.5rem' }}>
                            {Object.keys(THEMES).map(t => (
                                <button
                                    key={t}
                                    onClick={() => setActiveTheme(t)}
                                    style={{
                                        width: 12, height: 12, borderRadius: '50%', border: 'none', cursor: 'pointer',
                                        background: activeTheme === t ? THEMES[t].color : '#e2e8f0',
                                        transform: activeTheme === t ? 'scale(1.5)' : 'scale(1)',
                                        transition: 'all 0.3s'
                                    }}
                                    title={THEMES[t].label}
                                />
                            ))}
                        </div>
                    </div>

                    <div className={styles.bentoGrid}>
                        {/* Item 1: Before/After - Updated Images */}
                        <motion.div className={`${styles.bentoItem} ${styles.glass} ${styles.bentoSpan8}`} whileHover={{ y: -5 }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Transformations</h3>
                            <BeforeAfterSlider
                                before="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
                                after="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800"
                            />
                        </motion.div>

                        {/* Item 2: Cost Estimator */}
                        <motion.div className={`${styles.bentoItem} ${styles.bentoSpan4}`} whileHover={{ y: -5 }} style={{ padding: 0 }}>
                            <CostEstimator />
                        </motion.div>

                        {/* Item 3: Stats */}
                        <motion.div className={`${styles.bentoItem} ${styles.glassDark} ${styles.bentoSpan4}`} whileHover={{ y: -5 }}>
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--tm-primary)' }}>15+</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>Years of Excellence</div>
                                <p style={{ opacity: 0.7, marginTop: '1rem' }}>Serving over 5,000 happy clients across the state.</p>
                            </div>
                        </motion.div>

                        {/* Item 4: Services Link */}
                        <Link
                            href="/portfolio/templates/trademaster/services"
                            className={`${styles.bentoItem} ${styles.glass} ${styles.bentoSpan8}`}
                            style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                display: 'flex',
                                alignItems: 'flex-end',
                                textDecoration: 'none',
                                color: 'inherit'
                            }}
                        >
                            <div className={styles.glass} style={{ padding: '1.5rem', borderRadius: '1rem', width: '100%' }}>
                                <div className={styles.flexBetween}>
                                    <div>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Our Services</h3>
                                        <p>Explore our full range of solutions.</p>
                                    </div>
                                    <div style={{ background: 'white', padding: '0.5rem', borderRadius: '50%', color: 'black' }}>
                                        <Icons.ArrowRight />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className={styles.section} style={{ background: 'var(--tm-surface)' }}>
                <div className={styles.wrapper}>
                    <div className={styles.pageHeader}>
                        <h2 className={styles.headingSection}>How We Work</h2>
                        <p className={styles.textLarge}>A simple, transparent process designed for your peace of mind.</p>
                    </div>
                    <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                        {[
                            { step: '01', title: 'Consultation', desc: 'We meet to discuss your vision, budget, and timeline.' },
                            { step: '02', title: 'Design & Plan', desc: 'Our experts create a detailed roadmap and design for approval.' },
                            { step: '03', title: 'Execution', desc: 'Our skilled tradesmen bring the plan to life with precision.' },
                            { step: '04', title: 'Handover', desc: 'We walk you through the finished project to ensure satisfaction.' },
                        ].map((item, i) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{ textAlign: 'center' }}
                            >
                                <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--tm-border)', lineHeight: 1, marginBottom: '1rem' }}>{item.step}</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p className={styles.textLarge} style={{ fontSize: '1rem' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className={styles.section}>
                <div className={styles.wrapper}>
                    <h2 className={styles.headingSection} style={{ textAlign: 'center', marginBottom: '3rem' }}>Client Stories</h2>
                    <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        {[
                            { name: 'Sarah Jenkins', role: 'Homeowner', quote: 'TradeMaster transformed our outdated kitchen into a modern masterpiece. The team was professional, clean, and on time.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' },
                            { name: 'Michael Ross', role: 'Property Developer', quote: 'I rely on TradeMaster for all my construction projects. Their attention to detail and engineering standards are unmatched.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150' },
                            { name: 'Elena Rodriguez', role: 'Interior Designer', quote: 'The best partner for high-end renovations. They understand luxury and deliver perfection every single time.', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150' },
                        ].map((t, i) => (
                            <motion.div
                                key={i}
                                className={styles.glass}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{ padding: '2rem', borderRadius: '1rem' }}
                            >
                                <div className={styles.flex} style={{ gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
                                    <img src={t.img} alt={t.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} />
                                    <div>
                                        <div style={{ fontWeight: 700 }}>{t.name}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--tm-text-muted)' }}>{t.role}</div>
                                    </div>
                                </div>
                                <p style={{ fontStyle: 'italic', lineHeight: 1.6, opacity: 0.9 }}>"{t.quote}"</p>
                                <div style={{ color: 'var(--tm-accent)', marginTop: '1rem' }}>★★★★★</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className={styles.section}>
                <div className={styles.wrapper} style={{ maxWidth: '800px' }}>
                    <h2 className={styles.headingSection} style={{ textAlign: 'center' }}>Common Questions</h2>
                    <div className={styles.flexCol} style={{ gap: '1rem' }}>
                        {[
                            { q: 'Do you offer free estimates?', a: 'Yes, we provide complimentary on-site estimates for all major projects.' },
                            { q: 'Are you licensed and insured?', a: 'Absolutely. We carry full liability insurance and all necessary state licenses.' },
                            { q: 'What areas do you serve?', a: 'We serve the entire greater metropolitan area and surrounding suburbs.' },
                            { q: 'Do you offer financing?', a: 'Yes, we partner with top lenders to offer flexible payment plans.' },
                        ].map((faq, i) => (
                            <FAQItem key={i} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.section} style={{ padding: '6rem 0', textAlign: 'center' }}>
                <div className={styles.wrapper}>
                    <h2 className={styles.headingDisplay} style={{ fontSize: '3rem', marginBottom: '2rem' }}>Ready to start?</h2>
                    <Link href="/portfolio/templates/trademaster/booking" className={styles.btnPrimary} style={{ fontSize: '1.25rem', padding: '1.25rem 3rem' }}>
                        Book a Consultation
                    </Link>
                </div>
            </section>
        </>
    );
}
