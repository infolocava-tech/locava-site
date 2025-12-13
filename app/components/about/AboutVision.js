"use client";

import { motion } from 'framer-motion';

export default function AboutVision() {
    return (
        <section id="about-vision" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">A-04</p>
                    <h2 className="section__heading">Where we're headed</h2>
                    <p className="section__subheading">
                        We’re growing with clients that need dependable products, platforms, and integrations.
                    </p>
                </header>
                <div className="timeline timeline--light">
                    <motion.div
                        className="timeline__item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3>Now</h3>
                        <p>Delivering full-stack web apps, APIs, and integrations for SMBs, startups, and teams modernizing internal tools.</p>
                    </motion.div>
                    <motion.div
                        className="timeline__item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3>Next</h3>
                        <p>Expanding our reliability toolkit with observability templates, incident playbooks, and integration accelerators for faster delivery.</p>
                    </motion.div>
                    <motion.div
                        className="timeline__item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3>Future</h3>
                        <p>Offering managed support and platform components that keep deployments consistent across products.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
