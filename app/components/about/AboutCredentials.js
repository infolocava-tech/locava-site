"use client";

import { motion } from 'framer-motion';

export default function AboutCredentials() {
    return (
        <section id="about-credentials" className="section section--dark">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">A-03</p>
                    <h2 className="section__heading">What we bring to the table</h2>
                    <p className="section__subheading">Tools, practices, and partnerships for full-stack platforms and integrations.</p>
                </header>
                <div className="card-grid card-grid--metrics">
                    <motion.article
                        className="card card--dark metric-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <span className="metric-card__value">Delivery stack</span>
                        <h3 className="metric-card__title">Design, build, deploy</h3>
                        <ul className="metric-card__list">
                            <li>Figma systems and interactive prototypes</li>
                            <li>Next.js/React, Node/TypeScript, Postgres/Prisma</li>
                            <li>CI/CD pipelines with preview environments</li>
                        </ul>
                    </motion.article>
                    <motion.article
                        className="card card--dark metric-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="metric-card__value">Reliability</span>
                        <h3 className="metric-card__title">Security &amp; operations</h3>
                        <ul className="metric-card__list">
                            <li>Role-based access, secrets management, and audit trails</li>
                            <li>Logging, monitoring, and alerting configured</li>
                            <li>Backups, rollbacks, and disaster recovery notes</li>
                        </ul>
                    </motion.article>
                    <motion.article
                        className="card card--dark metric-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <span className="metric-card__value">Partnership</span>
                        <h3 className="metric-card__title">Integration &amp; support</h3>
                        <ul className="metric-card__list">
                            <li>API, CRM/ERP, and payment integrations with contract testing</li>
                            <li>Training, runbooks, and admin tooling for your team</li>
                            <li>Ongoing optimization and roadmap support</li>
                        </ul>
                    </motion.article>
                </div>
            </div>
        </section>
    );
}
