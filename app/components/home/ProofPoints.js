
export default function ProofPoints() {
    return (
        <section id="home-proof" className="section section--dark">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">Delivery Standards</p>
                    <h2 className="section__heading">Delivery standards you can audit</h2>
                    <p className="section__subheading">
                        We document architecture, testing, and handoff steps so you know what “done” looks like and how to keep it running.
                    </p>
                </header>
                <div className="card-grid card-grid--metrics">
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Structured phases</span>
                        <h3 className="metric-card__title">Plan through support</h3>
                        <p className="metric-card__text">
                            Architecture, UX, and data decisions are captured early with clear acceptance criteria.
                        </p>
                        <ul className="metric-card__list">
                            <li>Architecture and data maps documented</li>
                            <li>User stories and API contracts agreed</li>
                            <li>Weekly demos with decisions recorded</li>
                        </ul>
                    </article>
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Operational readiness</span>
                        <h3 className="metric-card__title">Reliability &amp; security</h3>
                        <p className="metric-card__text">
                            Performance, access, and backup plans are validated before go-live.
                        </p>
                        <ul className="metric-card__list">
                            <li>Logging, alerting, and health checks configured</li>
                            <li>Role-based access and secrets handling</li>
                            <li>Backups, rollbacks, and DR notes on file</li>
                        </ul>
                    </article>
                    <article className="card card--dark metric-card">
                        <span className="metric-card__value">Integration quality</span>
                        <h3 className="metric-card__title">Connected systems</h3>
                        <p className="metric-card__text">
                            Integrations are validated end-to-end with staging data and clear observability.
                        </p>
                        <ul className="metric-card__list">
                            <li>API contracts and error handling tested</li>
                            <li>Sync monitoring and retry strategies</li>
                            <li>Feature flags for safe releases</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
