
import Link from 'next/link';

export default function FAQCTA() {
    return (
        <section id="faq-cta" className="section section--dark section--tight">
            <div className="container">
                <div className="stack" style={{ alignItems: "center", textAlign: "center" }}>
                    <p className="section__eyebrow">F-02</p>
                    <h2 className="section__heading" style={{ marginBottom: "12px" }}>Need a detailed answer?</h2>
                    <p className="section__subheading">
                        Reach out with project context and we’ll share tailored recommendations and pricing.
                    </p>
                    <div className="cta-group" style={{ justifyContent: "center" }}>
                        <Link className="button button--primary" href="/contact">Get Free Quote</Link>
                        <Link className="button button--secondary" href="/pricing">View Pricing</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
