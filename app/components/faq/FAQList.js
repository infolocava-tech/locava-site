
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQList() {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "How does the four-sprint build work?",
            answer: "We move through discovery, copy, design, and development in four weekly sprints. Each sprint ends with a Loom recap, Trello checklist, and clear approval steps so you always know what’s next."
        },
        {
            question: "What results can we expect from a Launch Sprint?",
            answer: "Launch Sprint covers up to four core pages, a lead form or booking embed, baseline SEO, and performance tuned for fast, accessible loads. Early partners also receive analytics dashboards, review prompts, and launch-day announcement templates."
        },
        {
            question: "Do you work with real businesses while you grow your roster?",
            answer: "Absolutely. Locava is founder-led and intentionally lean, so every engagement pairs you with the person crafting your strategy, design, and build. We cap active projects to stay hands-on and responsive."
        },
        {
            question: "What do you need from us before we start?",
            answer: "A 30-minute discovery call, your existing assets (logos, menus, service lists, photos), and a primary contact for approvals. We provide content prompts, shot lists, and scripts so gathering materials is fast and organized."
        },
        {
            question: "Can you migrate our current site without losing SEO?",
            answer: "Absolutely. We audit every page, map redirects, migrate content, and set up analytics and Google Business so rankings and historical data stay intact. Launch includes QA on multiple devices."
        },
        {
            question: "Who handles copywriting and photography?",
            answer: "It’s collaborative. You share raw details and testimonials; we polish messaging, craft AI-assisted drafts, and curate stock or coordinate local photographers so visuals feel like your brand."
        },
        {
            question: "How do payments work?",
            answer: "A 25% deposit reserves your build slot, 50% is due after design approval, and the final 25% is paid at launch. Maintenance or SEO retainers are billed monthly with a 30-day cancellation window."
        },
        {
            question: "What happens after launch?",
            answer: "You receive training videos, SOPs, and password management plus a 30-day optimization audit focused on analytics, leads, and quick wins. We can continue on retainer or hand off a complete playbook to your team."
        },
        {
            question: "Can you collaborate with our marketing or internal team?",
            answer: "Yes. We join your Slack or email threads, provide reusable design systems, and schedule working sessions so in-house teams can iterate confidently. Ownership remains with you at every step."
        },
        {
            question: "Do you handle hosting?",
            answer: "We recommend managed hosting partners, configure domains, SSL, and backups. If you choose a maintenance plan, we monitor uptime and security; otherwise, we hand off setup documentation for your provider."
        }
    ];

    return (
        <section id="faq-list" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">F-01</p>
                    <h2 className="section__heading">Frequently asked questions</h2>
                    <p className="section__subheading">
                        Have a question not listed? Reach out and we’ll respond within one business day.
                    </p>
                </header>

                <div className="accordion" role="region" aria-label="Frequently asked questions">
                    {faqs.map((faq, index) => (
                        <div key={index} className="accordion__item">
                            <button
                                className="accordion__trigger"
                                type="button"
                                aria-expanded={activeIndex === index}
                                onClick={() => toggleAccordion(index)}
                            >
                                {faq.question}
                                <svg className={`accordion__icon ${activeIndex === index ? 'is-open' : ''}`} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: 'auto', transform: activeIndex === index ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                                    <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <AnimatePresence initial={false}>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="accordion__content"
                                        style={{ overflow: 'hidden' }}
                                    >
                                        <div style={{ paddingBottom: '1.5rem' }}>
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
