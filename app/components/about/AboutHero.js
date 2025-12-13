"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutHero() {
    return (
        <section id="about-story" className="section section--light about-hero section--page-hero">
            <div className="container">
                <div className="about-hero__content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="section__eyebrow">A-01</p>
                        <h1 className="section__heading" style={{ marginBottom: "16px" }}>Full-stack builders focused on dependable systems</h1>
                        <p className="about-hero__text">
                            Locava is a BC-born team that plans, designs, and ships full-stack web apps, APIs, and data workflows for teams that need maintainable platforms. You work directly with us — no handoffs, no confusion.
                        </p>
                        <ul className="feature-list">
                            <li>Architecture briefs and decisions shared with stakeholders before development</li>
                            <li>Documented services, integrations, and design systems built to extend</li>
                            <li>Runbooks, training, and support options so your team can operate confidently</li>
                        </ul>
                    </motion.div>
                    <div className="about-hero__actions">
                        <Link className="button button--primary" href="/contact">Schedule a consultation</Link>
                        <Link className="button button--secondary" href="/portfolio">View our work</Link>
                    </div>
                    <div className="about-hero__flag">
                        <img src="/images/canada-flag.webp" alt="Canadian flag representing our BC roots" loading="eager" fetchPriority="high" decoding="async" />
                    </div>
                </div>
            </div>
        </section>
    );
}
