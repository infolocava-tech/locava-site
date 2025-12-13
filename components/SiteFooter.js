"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SiteFooter() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__column">
                        <h4>Locava</h4>
                        <p>
                            Locava builds full-stack web platforms, APIs, and data systems for
                            teams that need dependable digital operations and long-term support.
                        </p>
                    </div>
                    <div className="footer__column">
                        <h4>Quick Links</h4>
                        <ul className="footer__links">
                            <li>
                                <Link href="/">Home</Link>
                            </li>
                            <li>
                                <Link href="/pricing">Pricing</Link>
                            </li>
                            <li>
                                <Link href="/portfolio">Portfolio</Link>
                            </li>
                            <li>
                                <Link href="/about">About</Link>
                            </li>
                            <li>
                                <Link href="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer__column">
                        <h4>Contact</h4>
                        <div className="footer__contact">
                            <a className="footer__contact-link" href="mailto:info@locava.ca">
                                info@locava.ca
                            </a>
                            <a className="footer__contact-link" href="tel:+12369950243">
                                +1 (236) 995-0243
                            </a>
                            <span className="footer__contact-note">
                                British Columbia, Canada
                            </span>
                        </div>
                    </div>
                    <div className="footer__column">
                        <h4>Follow Us</h4>
                        <div className="footer__social">
                            <a
                                href="https://www.instagram.com/locava.ca/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Instagram
                            </a>
                            <a
                                href="https://www.linkedin.com/company/locava-canada/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
                <div className="footer__location">
                    <p>
                        Based in BC, partnering with teams across Canada on full-stack
                        platforms, integrations, and internal tools.
                    </p>
                </div>
                <div className="footer__bottom">
                    <span>
                        © <span id="footer-year">{year}</span> Locava
                    </span>
                    <div className="icon-row">
                        <Link href="/privacy">Privacy</Link>
                        <Link href="/terms">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
