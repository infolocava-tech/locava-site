"use client";

import Link from 'next/link';

import { motion } from 'framer-motion';

export default function ServiceList() {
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
        <section id="home-services" className="services-block section section--dark">
            <div className="container services-block__container">
                <motion.header
                    className="services-block__intro"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div>
                        <p className="section__eyebrow services-block__label">Services</p>
                    </div>
                    <div className="services-block__copy">
                        <h2 className="services-block__heading">Full-stack web, backend, and data systems.</h2>
                        <p className="services-block__text">
                            We plan, design, and ship platforms, APIs, and integrations with the documentation and support to keep them running smoothly.
                        </p>
                        <Link className="services-block__cta" href="/contact">
                            <span>Start your project</span>
                        </Link>
                    </div>
                </motion.header>
                <motion.ul
                    className="services-block__list"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Full-stack web application development</h3>
                        <div className="services-block__item-tags">
                            <span>Next.js &amp; React</span>
                            <span>Design systems</span>
                            <span>Role-based UX</span>
                            <span>Accessibility</span>
                        </div>
                        <p className="services-block__item-note">
                            Modern, responsive apps with maintainable components and clear user journeys across devices.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Backend services &amp; API development</h3>
                        <div className="services-block__item-tags">
                            <span>REST &amp; GraphQL</span>
                            <span>Auth &amp; permissions</span>
                            <span>Rate limiting</span>
                            <span>Documentation</span>
                        </div>
                        <p className="services-block__item-note">
                            Secure, well-documented services that connect your products, partners, and internal systems.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Database design &amp; deployment</h3>
                        <div className="services-block__item-tags">
                            <span>Schema design</span>
                            <span>Migrations</span>
                            <span>Performance tuning</span>
                            <span>Backups</span>
                        </div>
                        <p className="services-block__item-note">
                            Data models built for accuracy, observability, and scale across the lifecycle.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Business system integrations</h3>
                        <div className="services-block__item-tags">
                            <span>CRM &amp; ERP</span>
                            <span>Payments</span>
                            <span>Identity</span>
                            <span>Automation</span>
                        </div>
                        <p className="services-block__item-note">
                            Connect the tools you rely on with resilient APIs and data syncs that reduce manual work.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Internal tools &amp; dashboards</h3>
                        <div className="services-block__item-tags">
                            <span>Admin portals</span>
                            <span>Reporting</span>
                            <span>Workflow automation</span>
                            <span>Audit trails</span>
                        </div>
                        <p className="services-block__item-note">
                            Role-aware tooling that gives teams clarity on operations, performance, and approvals.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Maintenance, support &amp; iterative improvements</h3>
                        <div className="services-block__item-tags">
                            <span>Monitoring &amp; alerts</span>
                            <span>Performance tuning</span>
                            <span>Security updates</span>
                            <span>Feature iterations</span>
                        </div>
                        <p className="services-block__item-note">
                            Ongoing stewardship to keep releases stable, secure, and aligned with your roadmap.
                        </p>
                    </motion.li>
                    <motion.li className="services-block__item" variants={item}>
                        <h3 className="services-block__item-title">Cloud deployment &amp; reliability</h3>
                        <div className="services-block__item-tags">
                            <span>CI/CD pipelines</span>
                            <span>Infrastructure as code</span>
                            <span>Logging &amp; tracing</span>
                            <span>Rollback plans</span>
                        </div>
                        <p className="services-block__item-note">
                            Environments, observability, and release playbooks so deployments are predictable and reversible.
                        </p>
                    </motion.li>
                </motion.ul>
            </div>
        </section>
    );
}
