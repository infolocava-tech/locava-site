
"use client";

import { useState } from "react";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "How do you scope a full-stack project?",
            answer: "We start with discovery to map goals, data sources, integrations, and risks. You receive an architecture brief, backlog, and acceptance criteria before we write code."
        },
        {
            question: "What stack do you typically use?",
            answer: "Common choices are Next.js/React, Node.js/TypeScript, Postgres, Prisma/ORM, and REST or GraphQL APIs. We confirm the stack based on your team, hosting, compliance, and growth plans."
        },
        {
            question: "How do you handle integrations?",
            answer: "We review API contracts, set up sandboxes, and define error handling, logging, and monitoring. End-to-end tests validate data syncs and edge cases before go-live."
        },
        {
            question: "How do you approach security and access control?",
            answer: "Role-based access, least-privilege permissions, secrets management, dependency updates, and audit trails are part of the plan, not optional extras."
        },
        {
            question: "What does launch and handoff include?",
            answer: "CI/CD pipelines, runbooks, admin training, monitoring dashboards, and a stabilization backlog with priorities. You know how to operate and what comes next."
        },
        {
            question: "Do you provide ongoing support?",
            answer: "Yes — we offer monitoring, incident response windows, performance tuning, small enhancements, and scheduled reviews to guide the next iteration."
        }
    ];

    return (
        <section id="faq-section" className="faq-section">
            <div className="faq-container">
                <div className="faq-header">
                    <span className="faq-eyebrow">FAQs</span>
                    <h2 className="faq-title">Questions about working with us?</h2>
                    <p className="faq-subtitle">Answers on scope, stack, and support.</p>
                    <div className="faq-scroll-indicator">
                        <span className="faq-scroll-number">{openIndex !== null ? openIndex + 1 : 1}</span>
                    </div>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div className="faq-item" key={index}>
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <span>{faq.question}</span>
                                <span className="faq-icon" aria-hidden="true">+</span>
                            </button>
                            <div
                                className="faq-answer"
                                id={`faq-answer-${index}`}
                                role="region"
                                aria-labelledby={`faq-question-${index}`}
                                style={{
                                    maxHeight: openIndex === index ? '200px' : '0px',
                                    opacity: openIndex === index ? 1 : 0,
                                    transition: 'all 0.4s ease'
                                }}
                            >
                                <div className="faq-answer-inner">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
