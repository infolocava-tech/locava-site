
export default function PortfolioReview() {
    return (
        <section id="portfolio-review" className="section section--dark">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">PF-02</p>
                    <h2 className="section__heading">How we review work together</h2>
                    <p className="section__subheading">
                        From first moodboards to final QA, here’s what you can expect when we collaborate.
                    </p>
                </header>
                <div className="card-grid card-grid--metrics">
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Strategy</span>
                        <h3 className="metric-card__title">Blueprint deck</h3>
                        <p className="metric-card__text">
                            We kick off with a positioning workshop and share a deck that covers goals, audience, voice, and success metrics.
                        </p>
                        <ul className="metric-card__list">
                            <li>Competitive + keyword audit snapshot</li>
                            <li>Homepage wireframe and copy outline</li>
                            <li>Content prompts for your team</li>
                        </ul>
                    </article>
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Design</span>
                        <h3 className="metric-card__title">High-fidelity passes</h3>
                        <p className="metric-card__text">
                            Two rounds of polished screens with animation notes, responsive previews, and accessibility considerations baked in.
                        </p>
                        <ul className="metric-card__list">
                            <li>Figma prototypes with comment threads</li>
                            <li>Annotated component library</li>
                            <li>Brand-ready typography &amp; color systems</li>
                        </ul>
                    </article>
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Build</span>
                        <h3 className="metric-card__title">Launch kit</h3>
                        <p className="metric-card__text">
                            Development happens alongside weekly Loom updates, ending with a complete launch kit and 30-day optimization audit.
                        </p>
                        <ul className="metric-card__list">
                            <li>QA checklist + performance reports</li>
                            <li>CMS documentation and training videos</li>
                            <li>Launch-day social + email copy</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
