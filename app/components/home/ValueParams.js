"use client";

import { motion } from 'framer-motion';

export default function ValueParams() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <section id="home-value" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">Why Locava</p>
                    <h2 className="section__heading">Systems built for stability, clarity, and growth</h2>
                </header>

                <motion.div
                    className="arqos-grid"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {/* Top Left: Dark card with visual */}
                    <motion.div
                        className="arqos-card arqos-card--dark arqos-card--top-left"
                        variants={item}
                        style={{
                            background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, rgba(26,26,26,0.95) 70%, rgba(26,26,26,1) 100%), url('/images/whyus.avif')",
                            backgroundSize: "cover",
                            backgroundPosition: "center 120%"
                        }}
                    >
                        <div className="arqos-card__header">
                            <span className="arqos-card__icon">+</span>
                            <span className="arqos-card__title">Architecture-first planning</span>
                        </div>
                        <p className="arqos-card__description">
                            We clarify objectives, data flows, and integrations before we build so the platform aligns with your operations and compliance needs.
                        </p>
                    </motion.div>

                    {/* Top Right: Large light card with stat (spans 2 rows) */}
                    <motion.div className="arqos-card arqos-card--light arqos-card--top-right" variants={item}>
                        <div className="arqos-card__content">
                            <div className="arqos-card__header">
                                <span className="arqos-card__icon">+</span>
                                <span className="arqos-card__title">Transparent collaboration</span>
                            </div>
                            <div className="arqos-card__stat">Weekly checkpoints</div>
                            <p className="arqos-card__description">
                                You work directly with us — architecture docs, sprint recaps, and clear punchlists keep stakeholders aligned without handoffs or surprises.
                            </p>
                        </div>
                    </motion.div>

                    {/* Bottom Left: Light card with stat */}
                    <motion.div className="arqos-card arqos-card--light arqos-card--bottom-left" variants={item}>
                        <div className="arqos-card__content">
                            <div className="arqos-card__header">
                                <span className="arqos-card__icon">+</span>
                                <span className="arqos-card__title">Maintainable delivery</span>
                            </div>
                            <div className="arqos-card__stat">Built for reliability</div>
                            <p className="arqos-card__description">
                                Componentized UI, tested services, and documented APIs keep your platform predictable to operate and extend.
                            </p>
                        </div>
                    </motion.div>

                    {/* Bottom Right: Dark card with stat */}
                    <motion.div className="arqos-card arqos-card--dark arqos-card--bottom-right" variants={item}>
                        <div className="arqos-card__content">
                            <div className="arqos-card__header">
                                <span className="arqos-card__icon">+</span>
                                <span className="arqos-card__title">Integration-ready</span>
                            </div>
                            <div className="arqos-card__stat arqos-card__stat--light">Secure, monitored releases</div>
                            <p className="arqos-card__description">
                                We design for the full ecosystem — CRMs, payments, and internal tools — with CI/CD, access controls, and observability for smooth rollouts.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
