
import Link from 'next/link';

export default function CTA() {
    return (
        <section id="home-cta" className="section section--dark section--spacious">
            <div className="container">
                <div className="stack" style={{ alignItems: 'center', textAlign: 'center' }}>
                    <div>
                        <h3 className="section__heading" style={{ marginBottom: '12px' }}>Ready to build what’s next?</h3>
                        <p className="section__subheading">
                            Tell us about your platform, integrations, and timeline. We’ll propose a clear scope and roadmap within one business day.
                        </p>
                    </div>
                    <div className="cta-group" style={{ justifyContent: 'center' }}>
                        <Link className="button button--primary" href="/contact">Schedule a consultation</Link>
                        <Link className="button button--secondary" href="/portfolio">View our work</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
