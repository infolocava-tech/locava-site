
import Link from 'next/link';

export default function PricingProcess() {
    return (
        <section id="pricing-process" className="section section--light">
            <div className="container">
                <div className="split">
                    <div className="split__text-panel">
                        <p className="section__eyebrow">P-05</p>
                        <h2 className="section__heading" style={{ marginBottom: "12px" }}>Payment schedule &amp; guarantees</h2>
                        <p className="section__subheading" style={{ marginBottom: "18px" }}>
                            No hidden fees. Every proposal includes deliverables, dependencies, architecture notes, and check-in dates so you always know what’s happening next.
                        </p>
                        <ul className="feature-list feature-list--light">
                            <li>25% deposit to reserve your build window, 50% at design/architecture approval, 25% at launch.</li>
                            <li>Weekly Loom recaps and backlog updates — sign off only when you’re confident.</li>
                            <li>30-day stabilization review with analytics, reliability checks, and light fixes included.</li>
                        </ul>
                        <div className="split__actions">
                            <Link className="button button--primary" href="/contact">Request a sample proposal</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
