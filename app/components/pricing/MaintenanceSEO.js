
export default function MaintenanceSEO() {
    return (
        <section id="pricing-maintenance-seo" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">P-02</p>
                    <h2 className="section__heading">Website Maintenance & SEO</h2>
                    <p className="section__subheading">
                        Keep your site secure, fast, and visible with our ongoing maintenance and optimization services.
                    </p>
                </header>
                <div className="expandable-cards-wrapper">
                    {/* Maintenance Card 1 */}
                    <div className="expandable-card" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url('/images/maintenance-card.png') center/cover" }}>
                        <div className="expandable-card-content">
                            <h3>Maintenance Basic</h3>
                            <p className="expandable-card-price">$99<span className="pricing-card__period">/mo</span></p>
                            <p className="expandable-card-desc">Essential care for small sites.</p>
                            <ul className="expandable-card-features">
                                <li>Monthly updates</li>
                                <li>Security monitoring</li>
                                <li>Uptime monitoring</li>
                                <li>30-min support blocks</li>
                                <li>Performance checks</li>
                            </ul>
                        </div>
                    </div>
                    {/* Maintenance Card 2 */}
                    <div className="expandable-card" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url('/images/Maintenance-Premium-card.jpg') center/cover" }}>
                        <div className="expandable-card-content">
                            <h3>Maintenance Premium</h3>
                            <p className="expandable-card-price">$199<span class="pricing-card__period">/mo</span></p>
                            <p className="expandable-card-desc">Full care for growing sites.</p>
                            <ul className="expandable-card-features">
                                <li>Weekly updates</li>
                                <li>Priority support</li>
                                <li>Advanced security</li>
                                <li>60-min support blocks</li>
                                <li>Monthly reports</li>
                                <li>Content updates</li>
                            </ul>
                        </div>
                    </div>
                    {/* SEO Card 1 */}
                    <div className="expandable-card" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url('/images/SEO-Starter-card.jpg') center/cover" }}>
                        <div className="expandable-card-content">
                            <h3>SEO Starter</h3>
                            <p className="expandable-card-price">$199<span className="pricing-card__period">/mo</span></p>
                            <p className="expandable-card-desc">Local visibility boost.</p>
                            <ul className="expandable-card-features">
                                <li>Keyword research</li>
                                <li>On-page optimization</li>
                                <li>Monthly ranking reports</li>
                                <li>Google My Business optimization</li>
                                <li>Local citations</li>
                            </ul>
                        </div>
                    </div>
                    {/* SEO Card 2 */}
                    <div className="expandable-card" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url('/images/SEO-advanced-card.jpg') center/cover" }}>
                        <div className="expandable-card-content">
                            <h3>SEO Advanced</h3>
                            <p className="expandable-card-price">$299<span className="pricing-card__period">/mo</span></p>
                            <p className="expandable-card-desc">Complete SEO strategy.</p>
                            <ul className="expandable-card-features">
                                <li>Advanced keyword roadmaps</li>
                                <li>Quarterly content plan</li>
                                <li>Competitor analysis</li>
                                <li>Link building strategy</li>
                                <li>Detailed ranking reports</li>
                                <li>Conversion optimization</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
