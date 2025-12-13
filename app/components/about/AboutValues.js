"use client";

import { motion } from 'framer-motion';

export default function AboutValues() {
    return (
        <section id="about-values" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">A-02</p>
                    <h2 className="section__heading">Operating principles we protect</h2>
                    <p className="section__subheading">
                        Architecture-first planning, maintainable delivery, and predictable communication keep every engagement steady.
                    </p>
                </header>
                <div className="card-grid">
                    <motion.article
                        className="card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3 className="card__title">Architecture before code</h3>
                        <p className="card__text">Requirements, data flows, and risks are captured up front with clear decisions and ownership.</p>
                    </motion.article>
                    <motion.article
                        className="card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="card__title">Maintainability matters</h3>
                        <p className="card__text">Reusable components, tested services, and documentation keep your platform easy to extend.</p>
                    </motion.article>
                    <motion.article
                        className="card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3 className="card__title">Transparent partnership</h3>
                        <p className="card__text">Weekly demos, clear backlogs, and support agreements you can audit.</p>
                    </motion.article>
                </div>
            </div>
        </section>
    );
}
