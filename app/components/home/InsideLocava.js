
"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InsideLocava() {
    const [activeModal, setActiveModal] = useState(null);
    const scrollContainer = useRef(null);

    useEffect(() => {
        if (activeModal) {
            document.body.classList.add('modal-open');
        } else {
            document.body.classList.remove('modal-open');
        }
        return () => {
            document.body.classList.remove('modal-open');
        };
    }, [activeModal]);

    const scrollLeft = () => {
        if (scrollContainer.current) {
            scrollContainer.current.scrollBy({ left: -320, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainer.current) {
            scrollContainer.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const closeModal = () => setActiveModal(null);

    const items = [
        {
            id: "modal-performance",
            title: "Stable, observable systems.",
            eyebrow: "Delivery & Reliability",
            label: "Delivery and reliability",
            image: "/images/preformance-card.jpg",
            modalTitle: "Engineered for stability",
            modalText: "We build platforms with reliability in mind — capacity planning, observability, and release hygiene are part of the work, not afterthoughts.",
            modalList: [
                "Performance budgets and load testing where traffic demands it",
                "Structured logging, tracing, and alerts configured from the start",
                "Rollback plans and release playbooks documented before launch"
            ],
            modalImage: "/images/Performance-card-inside.jpg",
            midalImageAlt: "Website performance dashboards displayed on a laptop"
        },
        {
            id: "modal-strategy",
            title: "Decisions driven by constraints.",
            eyebrow: "Architecture & Strategy",
            label: "Architecture and strategy",
            image: "/images/Conversion-card.jpg",
            modalTitle: "Decisions guided by real use cases",
            modalText: "We align business goals with the right architecture, tech stack, and UX so every feature serves a clear outcome and fits your constraints.",
            modalList: [
                "Architecture briefs covering data, auth, and integration plans",
                "User stories and flows tied to measurable success metrics",
                "Risks, dependencies, and sequencing captured before build"
            ],
            modalImage: "/images/Conversion-card-inside.jpg",
            midalImageAlt: "Strategic planning session with wireframes and notes on a desk"
        },
        {
            id: "modal-support",
            title: "We stay accountable after launch.",
            eyebrow: "Support & Continuity",
            label: "Support and continuity",
            image: "/images/Care&support-card.jpg",
            modalTitle: "Clear ownership after launch",
            modalText: "We hand over runbooks, training, and tooling so your team can operate confidently — or we stay on as your ongoing partner.",
            modalList: [
                "Admin and ops runbooks with access and escalation protocols",
                "Training sessions, recordings, and tool checklists for your staff",
                "Post-launch stabilization with a prioritized backlog of improvements"
            ],
            modalImage: "/images/care-support-card-inside.jpg",
            midalImageAlt: "Team reviewing a launch checklist and analytics on a screen"
        },
        {
            id: "modal-design",
            title: "Interfaces teams trust daily.",
            eyebrow: "Experience Design",
            label: "Experience design",
            image: "/images/Design-card.jpg",
            modalTitle: "Interfaces built for daily use",
            modalText: "We design for clarity, accessibility, and operational reality — every state, role, and edge case is considered before development.",
            modalList: [
                "Design systems mapped to reusable components and tokens",
                "State management, validation, and accessibility planned upfront",
                "Interactive prototypes so teams can approve flows before build"
            ],
            modalImage: "/images/Design-Excellence-card-inside.jpg",
            midalImageAlt: "Design mockups and color palettes on a creative workspace"
        },
        {
            id: "modal-clients",
            title: "Measure the impact.",
            eyebrow: "Data & Outcomes",
            label: "Data and outcomes",
            image: "/images/client-success-card.jpg",
            modalTitle: "Results we can report on",
            modalText: "We track adoption, reliability, and business metrics so you know how the platform is performing and where to iterate next.",
            modalList: [
                "Event and conversion tracking configured with dashboards",
                "Usage and reliability reports with actionable recommendations",
                "Experiment backlog to guide iterative releases"
            ],
            modalImage: "/images/Client-success-card-inside.jpg",
            midalImageAlt: "Analytics dashboard showing growth metrics and success indicators"
        }
    ];

    return (
        <>
            <section id="home-know" className="section section--light section--tight">
                <div className="container get-to-know">
                    <header className="section__header">
                        <p className="section__eyebrow">Inside Locava</p>
                        <h2 className="section__heading">How we build and run platforms</h2>
                        <p className="section__subheading">
                            See how we approach architecture, UX, and long-term operations for web apps, APIs, and internal tools.
                        </p>
                    </header>

                    <div className="know-carousel" role="list" ref={scrollContainer} style={{ overflowX: 'auto', display: 'flex', gap: '20px', paddingBottom: '20px', scrollBehavior: 'smooth' }}>
                        {items.map((item, index) => (
                            <motion.article
                                key={item.id}
                                className="know-card"
                                role="listitem" // Keeping listitem role for semantic verification within the list, but adding interaction
                                onClick={() => setActiveModal(item.id)}
                                aria-label={`Read more about ${item.label}`}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                style={{ flex: '0 0 auto', width: '300px', cursor: 'pointer' }}
                            >
                                <div className="know-card__image" style={{ backgroundImage: `url('${item.image}')` }} aria-hidden="true"></div>
                                <div className="know-card__content">
                                    <span className="know-card__eyebrow">{item.eyebrow}</span>
                                    <h3 className="know-card__title">{item.title}</h3>
                                </div>
                                <div
                                    className="know-card__action"
                                    aria-hidden="true"
                                >
                                    <span>+</span>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="know-nav" aria-hidden="true">
                        <button className="know-nav__arrow know-nav__arrow--prev" type="button" onClick={scrollLeft} aria-label="Scroll carousel left">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button className="know-nav__arrow know-nav__arrow--next" type="button" onClick={scrollRight} aria-label="Scroll carousel right">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Modals */}
            <AnimatePresence>
                {activeModal && (
                    <motion.div
                        key="modal-overlay"
                        className="modal is-active"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        role="dialog"
                        aria-modal="true"
                        style={{ display: 'flex' }}
                    >
                        <div className="modal__overlay" onClick={closeModal}></div>
                        {items.filter(i => i.id === activeModal).map(item => (
                            <motion.div
                                key={item.id}
                                className="modal__dialog"
                                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            >
                                <button className="modal__close" type="button" onClick={closeModal} aria-label="Close dialog">&times;</button>
                                <div className="modal__body">
                                    <div className="modal__text">
                                        <p className="modal__eyebrow">{item.eyebrow}</p>
                                        <h3 className="modal__title">{item.modalTitle}</h3>
                                        <p>{item.modalText}</p>
                                        <ul className="modal__list">
                                            {item.modalList.map((li, idx) => (
                                                <li key={idx}>{li}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <figure className="modal__media">
                                        <img src={item.modalImage} alt={item.midalImageAlt} loading="lazy" decoding="async" />
                                    </figure>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

