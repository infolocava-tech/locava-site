
import Link from 'next/link';

export default function PricingCTA() {
    return (
        <section id="pricing-contact" className="section section--light section--tight">
            <div className="container">
                <div className="stack" style={{ alignItems: "center", textAlign: "center" }}>
                    <h2 className="section__heading" style={{ marginBottom: "12px" }}>Let’s build your roadmap</h2>
                    <p className="section__subheading">
                        Share your goals, integrations, and timeline — we’ll deliver a scoped plan with investment options within one business day.
                    </p>
                    <div className="cta-group" style={{ justifyContent: "center" }}>
                        <Link className="button button--primary" href="/contact">Schedule a consultation</Link>
                        <Link className="button button--secondary" href="/portfolio">View our work</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
