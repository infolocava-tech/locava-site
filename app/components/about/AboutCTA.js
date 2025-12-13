
import Link from 'next/link';

export default function AboutCTA() {
    return (
        <section id="about-cta" className="section section--dark section--tight">
            <div className="container">
                <div className="stack" style={{ alignItems: "center", textAlign: "center" }}>
                    <p className="section__eyebrow">A-05</p>
                    <h2 className="section__heading" style={{ marginBottom: "12px" }}>Build your platform with a reliable partner</h2>
                    <p className="section__subheading">
                        Share your goals, integrations, and timeline — we’ll reply with a clear scope, budget range, and roadmap within one business day.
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
