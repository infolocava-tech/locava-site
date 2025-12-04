'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../trademaster.module.css';

const PROJECTS = [
    { id: 1, title: 'Modern Villa HVAC', category: 'HVAC', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Downtown Loft Renovation', category: 'Construction', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Zen Garden Oasis', category: 'Landscaping', img: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Industrial Office Fitout', category: 'Construction', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
    { id: 5, title: 'Smart Home Integration', category: 'HVAC', img: 'https://images.unsplash.com/photo-1558002038-1091a166111c?auto=format&fit=crop&q=80&w=800' },
    { id: 6, title: 'Luxury Poolside', category: 'Landscaping', img: 'https://images.unsplash.com/photo-1572331165267-854da2b00ca1?auto=format&fit=crop&q=80&w=800' },
];

export default function ProjectsPage() {
    const [filter, setFilter] = React.useState('All');
    const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.category === filter);

    return (
        <div className={styles.pageContainer}>
            <div className={styles.wrapper}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.headingDisplay}>Selected Works</h1>
                    <p className={styles.textLarge}>A showcase of our finest craftsmanship and engineering excellence.</p>

                    <div className={styles.flexCenter} style={{ gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
                        {['All', 'HVAC', 'Construction', 'Landscaping'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={styles.btnGlass}
                                style={{
                                    background: filter === cat ? 'var(--tm-primary)' : 'rgba(255,255,255,0.1)',
                                    color: filter === cat ? 'white' : 'var(--tm-text)',
                                    borderColor: filter === cat ? 'var(--tm-primary)' : 'var(--tm-border)',
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div layout className={styles.bentoGrid}>
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                className={`${styles.projectCard} ${styles.bentoSpan4}`}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className={styles.projectImage}
                                />
                                <div className={styles.projectOverlay}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{project.title}</h3>
                                    <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>{project.category} • 2024</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
