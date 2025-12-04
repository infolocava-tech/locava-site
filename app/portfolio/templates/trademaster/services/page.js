'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from '../trademaster.module.css';
import { useTradeMaster } from '../layout';

const SERVICES = [
    { id: 1, title: 'Smart Climate Control', desc: 'Next-gen HVAC systems with AI optimization for maximum efficiency and comfort.', type: 'HVAC', price: 3500 },
    { id: 2, title: 'Luxury Bath Remodel', desc: 'Spa-inspired designs with premium fixtures, heated floors, and custom tile work.', type: 'CONSTRUCTION', price: 12000 },
    { id: 3, title: 'Zen Garden Design', desc: 'Sustainable, drought-resistant landscapes that bring tranquility to your outdoor space.', type: 'LANDSCAPING', price: 5000 },
    { id: 4, title: 'Emergency Repair', desc: '24/7 rapid response for critical failures. We are there when you need us most.', type: 'HVAC', price: 200 },
    { id: 5, title: 'Custom Decking', desc: 'Composite and hardwood outdoor living spaces designed for entertainment and longevity.', type: 'CONSTRUCTION', price: 8000 },
    { id: 6, title: 'Hardscape Patios', desc: 'Stone and paver installations that define your yard and provide durable surfaces.', type: 'LANDSCAPING', price: 4500 },
    { id: 7, title: 'Air Quality Systems', desc: 'HEPA filtration and humidity control for a healthier home environment.', type: 'HVAC', price: 1200 },
    { id: 8, title: 'Kitchen Renovations', desc: 'Chef-grade kitchens with custom cabinetry and modern appliances.', type: 'CONSTRUCTION', price: 25000 },
    { id: 9, title: 'Irrigation Systems', desc: 'Smart water management systems to keep your lawn green and your bills low.', type: 'LANDSCAPING', price: 3000 },
];

const Icons = {
    Star: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
};

export default function ServicesPage() {
    const { activeTheme } = useTradeMaster();

    const filteredServices = SERVICES.filter(s => activeTheme === 'ALL' || s.type === activeTheme);

    return (
        <div className={styles.pageContainer}>
            <div className={styles.wrapper}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.headingDisplay}>Our Expertise</h1>
                    <p className={styles.textLarge}>Comprehensive solutions for every corner of your home. Professional, reliable, and world-class.</p>
                </div>

                <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                    {filteredServices.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`${styles.glass} ${styles.serviceCard}`}
                        >
                            <div style={{
                                width: 50, height: 50, borderRadius: 12, background: 'var(--tm-bg)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
                                color: 'var(--tm-primary)'
                            }}>
                                <Icons.Star />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{service.title}</h3>
                            <p className={styles.textLarge} style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>{service.desc}</p>
                            <div className={styles.flexBetween} style={{ borderTop: '1px solid var(--tm-border)', paddingTop: '1rem' }}>
                                <span style={{ fontWeight: 600, color: 'var(--tm-text-muted)' }}>Starting at</span>
                                <span style={{ fontWeight: 700, color: 'var(--tm-primary)', fontSize: '1.25rem' }}>${service.price.toLocaleString()}</span>
                            </div>
                            <Link href="/portfolio/templates/trademaster/contact" className={styles.btnGlass} style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center', background: 'rgba(var(--tm-primary-rgb), 0.1)', color: 'var(--tm-primary)', border: 'none' }}>
                                Book Now
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
