
import Link from 'next/link';

export default function Addons() {
    return (
        <section id="pricing-addons" className="section section--addon-services">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">P-04</p>
                    <h2 className="section__heading">Add-on Services</h2>
                    <p className="section__subheading">
                        Enhance your website with powerful integrations and features.
                    </p>
                </header>
                <div className="addon-services-grid">
                    <article className="addon-service-card">
                        <div className="addon-service-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="40" height="40" rx="8" fill="rgba(0,0,0,0.05)" />
                                <path d="M12 20h16M20 12v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3>E-commerce Setup</h3>
                        <p className="addon-service-price">from $499</p>
                        <p>Complete product setup and payment gateway integration for online sales.</p>
                        <Link className="button button--secondary" href="/contact">Get Free Quote</Link>
                    </article>
                    <article className="addon-service-card">
                        <div className="addon-service-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="40" height="40" rx="8" fill="rgba(0,0,0,0.05)" />
                                <rect x="10" y="12" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                                <path d="M10 16h20" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        </div>
                        <h3>Booking System</h3>
                        <p className="addon-service-price">from $199</p>
                        <p>Appointment scheduling integration with calendar sync and notifications.</p>
                        <Link className="button button--secondary" href="/contact">Get Free Quote</Link>
                    </article>
                    <article className="addon-service-card">
                        <div className="addon-service-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="40" height="40" rx="8" fill="rgba(0,0,0,0.05)" />
                                <path d="M12 14l8 6 8-6M12 14v12a2 2 0 002 2h12a2 2 0 002-2V14M12 14a2 2 0 012-2h12a2 2 0 012 2" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </div>
                        <h3>Email Marketing</h3>
                        <p className="addon-service-price">from $149</p>
                        <p>Newsletter setup and custom template design for email campaigns.</p>
                        <Link className="button button--secondary" href="/contact">Get Free Quote</Link>
                    </article>
                    <article className="addon-service-card">
                        <div className="addon-service-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="40" height="40" rx="8" fill="rgba(0,0,0,0.05)" />
                                <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
                                <path d="M20 12v3M20 25v3M28 20h-3M15 20h-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3>Social Media Integration</h3>
                        <p className="addon-service-price">from $99</p>
                        <p>Connect and automate your social channels with seamless integration.</p>
                        <Link className="button button--secondary" href="/contact">Get Free Quote</Link>
                    </article>
                </div>
            </div>
        </section>
    );
}
