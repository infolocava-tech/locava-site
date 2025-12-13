
import Link from 'next/link';

export default function PilotProgram() {
    return (
        <section id="home-offer" className="section section--light section--tight">
            <div className="container">
                <div className="offer-card card">
                    <span className="offer-card__badge">Early partner program</span>
                    <h3 className="offer-card__title">Pilot support for platform builds</h3>
                    <p className="offer-card__text">
                        Early partners receive extra planning and launch support while we expand our roster, keeping your first releases predictable.
                    </p>
                    <div className="offer-card__grid">
                        <ul className="offer-card__list">
                            <li>Architecture and integration review with recommendations</li>
                            <li>Environment and access setup checklists for your team</li>
                            <li>Data migration and API mapping outline before build</li>
                        </ul>
                        <ul className="offer-card__list">
                            <li>QA, monitoring, and rollback plan for launch month</li>
                            <li>Team training on admin tools and runbooks</li>
                            <li>30-day stabilization review with prioritized fixes</li>
                        </ul>
                    </div>
                    <div className="offer-card__cta">
                        <Link className="button button--primary" href="/contact">Book a consultation</Link>
                        <p className="offer-card__note">We align on goals, stack, and timeline — then outline a clear scope within one business day.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
