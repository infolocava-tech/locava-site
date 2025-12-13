
import Link from 'next/link';

export default function PricingPlans() {
    return (
        <section id="pricing-plans" className="section section--dark">
            <div className="container">
                <div className="modern-pricing-header">
                    <h1 className="modern-pricing-title">Pricing</h1>
                    <p className="modern-pricing-subtitle">
                        Transparent tiers with defined deliverables, feedback rounds, and handoff. We scope integrations and compliance needs with a short discovery so pricing stays fair and predictable.
                    </p>
                    <p className="modern-pricing-subtitle">
                        For work that sits outside these tiers, we’ll provide a custom quote with architecture notes before build.
                    </p>
                    <p className="modern-pricing-note">All prices in CAD.</p>
                </div>

                <div className="modern-pricing-grid">
                    {/* Starter Plan */}
                    <article className="modern-pricing-card">
                        <div className="modern-pricing-card__header">
                            <span className="modern-pricing-badge">+ Starter</span>
                            <div className="modern-pricing-card__price-wrapper">
                                <span className="modern-pricing-card__price">$699 CAD</span>
                                <span className="modern-pricing-card__period">/project</span>
                            </div>
                            <p className="modern-pricing-card__desc">For essentials: a polished, responsive site with a light backend footprint.</p>
                        </div>
                        <ul className="modern-pricing-card__features">
                            <li>3 essential pages with accessible, responsive UI</li>
                            <li>Light design system tokens for consistent styling</li>
                            <li>Contact/lead form with email notifications</li>
                            <li>Optional API-ready webhook endpoint for forms</li>
                            <li>Performance and accessibility checklist</li>
                            <li><strong>1 structured feedback round</strong></li>
                            <li>Optional add-on: one month of light updates</li>
                        </ul>
                        <Link className="modern-pricing-card__cta" href="/contact">Schedule a consultation</Link>
                    </article>

                    {/* Launch Sprint */}
                    <article className="modern-pricing-card">
                        <div className="modern-pricing-card__header">
                            <span className="modern-pricing-badge">+ Launch Sprint</span>
                            <div className="modern-pricing-card__price-wrapper">
                                <span className="modern-pricing-card__price">$1,099 CAD</span>
                                <span className="modern-pricing-card__period">/project</span>
                            </div>
                            <p className="modern-pricing-card__desc">For small teams needing a fast, measurable launch with analytics in place.</p>
                        </div>
                        <ul className="modern-pricing-card__features">
                            <li>Up to 5 pages with UX flows and responsive UI</li>
                            <li>CMS or light headless setup for repeatable content</li>
                            <li>Lead capture forms with analytics + CRM/booking embed</li>
                            <li>Baseline API/endpoint plan for future integrations</li>
                            <li>Performance, accessibility, and security checks</li>
                            <li><strong>2 feedback rounds</strong> (design + build) and implementation review</li>
                            <li>Optional support: 1–2 releases next month for refinements</li>
                        </ul>
                        <Link className="modern-pricing-card__cta" href="/contact">Schedule a consultation</Link>
                    </article>

                    {/* Studio Build */}
                    <article className="modern-pricing-card">
                        <div className="modern-pricing-card__header">
                            <span className="modern-pricing-badge">+ Studio Build</span>
                            <div className="modern-pricing-card__price-wrapper">
                                <span className="modern-pricing-card__price">$1,749 CAD</span>
                                <span className="modern-pricing-card__period">/project</span>
                            </div>
                            <p className="modern-pricing-card__desc">For growing businesses needing templates, structure, and first integrations.</p>
                        </div>
                        <ul className="modern-pricing-card__features">
                            <li>Multi-page site with landing templates and component library</li>
                            <li>CMS/headless collections (services, posts, case studies) with roles</li>
                            <li>CRM or backend integration for leads/intake; auth-ready plan</li>
                            <li>Relational data model definition with initial migrations</li>
                            <li>Analytics, heatmaps, and conversion dashboards configured</li>
                            <li><strong>3 feedback rounds</strong> (design, build, onboarding) and release review</li>
                            <li>Admin onboarding with runbooks; optional 2–3 releases/month for refinements</li>
                        </ul>
                        <Link className="modern-pricing-card__cta" href="/contact">Schedule a consultation</Link>
                    </article>

                    {/* Expansion Partner */}
                    <article className="modern-pricing-card">
                        <div className="modern-pricing-card__header">
                            <span className="modern-pricing-badge">+ Expansion Partner</span>
                            <div className="modern-pricing-card__price-wrapper">
                                <span className="modern-pricing-card__price">$2,999–$4,250 CAD</span>
                                <span className="modern-pricing-card__period">/project range</span>
                            </div>
                            <p className="modern-pricing-card__desc">For teams needing connected systems: authenticated areas, APIs, and integrations.</p>
                        </div>
                        <ul className="modern-pricing-card__features">
                            <li>Role-based UX, reusable components, and responsive UI</li>
                            <li>Backend services (REST/GraphQL) with auth, validation, and logging</li>
                            <li>Relational database design with migrations, backups, and monitoring</li>
                            <li>Systems integrations (CRM/ERP/payments/identity) with error handling and retries</li>
                            <li>Test coverage for critical paths; staging + production deploys with CI/CD</li>
                            <li><strong>3+ feedback/QA cycles</strong> (design, build, integration) and release review</li>
                            <li>Optional support: incident response windows and performance tuning</li>
                            <li>Deeper compliance or multi-region needs → <strong>Custom Quote — Contact Us</strong></li>
                        </ul>
                        <Link className="modern-pricing-card__cta" href="/contact">Schedule a consultation</Link>
                    </article>
                </div>
            </div>
        </section>
    );
}
