"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="hero" aria-label="Hero">
            <div className="hero__background" aria-hidden="true">
                <picture>
                    <source
                        srcSet="/images/laptop-showing-locava.webp 640w, /images/laptop-showing-locava.webp 1280w, /images/laptop-showing-locava.webp 1920w"
                        sizes="(min-width: 1280px) 560px, (min-width: 1024px) 500px, 90vw"
                        type="image/webp"
                    />
                    <motion.img
                        src="/images/laptop-showing-locava.webp"
                        width="4113"
                        height="6077"
                        alt="Locava website displayed on a laptop screen"
                        fetchPriority="high"
                        decoding="async"
                        style={{ aspectRatio: '4113 / 6077', objectFit: 'cover' }}
                        initial={{ scale: 1.05, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                </picture>
            </div>
            <div className="hero__overlay" aria-hidden="true"></div>
            <div className="container hero__inner">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <p className="hero__super">FULL-STACK SYSTEMS PARTNER</p>
                    <h1 className="hero__heading">
                        <span className="hero__heading-muted">Full-stack web &amp;</span>
                        <span className="hero__heading-strong">systems development</span>
                    </h1>
                    <p className="hero__sub">
                        We design, build, and support web apps, APIs, and data systems for teams that need dependable platforms, clean integrations, and long-term stewardship.
                    </p>
                    <div className="hero__ctas">
                        <Link className="button button--primary hero__cta" href="/contact">Schedule a consultation</Link>
                        <Link className="button button--ghost hero__cta" href="#home-services">View services</Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator (decorative only) */}
            <motion.div
                className="hero__scroll-indicator"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </motion.div>
        </section>
    );
}
