
export default function JourneyParallax() {
    return (
        <section id="home-parallax" className="parallax-section">
            {/* Background Image with Parallax */}
            <div className="parallax-image-wrapper">
                <img
                    src="/images/journey-new-pic.jpg"
                    alt="Mountain pathway leading toward majestic peaks"
                    className="parallax-image"
                    loading="lazy"
                />
                {/* Dark overlay for better text readability */}
                <div className="parallax-overlay"></div>
            </div>

            {/* Content Overlay */}
            <div className="parallax-content">
                <div className="container">
                    {/* Header */}
                    <header className="parallax-header">
                        <p className="parallax-eyebrow">Journey</p>
                        <h2 className="parallax-title">Process that keeps delivery predictable</h2>
                        <p className="parallax-subtitle">From planning to support, every step is documented, demoed, and measured.</p>
                    </header>

                    {/* Journey Steps Grid */}
                    <div className="parallax-grid">
                        {/* Discovery */}
                        <div className="parallax-card">
                            <h3 className="parallax-card__number">01</h3>
                            <h4 className="parallax-card__title">Plan</h4>
                            <p className="parallax-card__tagline">Objectives, requirements, risks</p>
                            <p className="parallax-card__text">We align on goals, data sources, and constraints to set scope, metrics, and timelines.</p>
                        </div>

                        {/* Strategy */}
                        <div className="parallax-card">
                            <h3 className="parallax-card__number">02</h3>
                            <h4 className="parallax-card__title">Design</h4>
                            <p className="parallax-card__tagline">Experience and data models</p>
                            <p className="parallax-card__text">User flows, interface states, and data schemas stay in sync to prevent rework.</p>
                        </div>

                        {/* Design */}
                        <div className="parallax-card">
                            <h3 className="parallax-card__number">03</h3>
                            <h4 className="parallax-card__title">Build</h4>
                            <p className="parallax-card__tagline">Front-end, backend, and data</p>
                            <p className="parallax-card__text">We develop components, services, and migrations with tests and documentation.</p>
                        </div>

                        {/* Launch */}
                        <div className="parallax-card">
                            <h3 className="parallax-card__number">04</h3>
                            <h4 className="parallax-card__title">Integrate &amp; test</h4>
                            <p className="parallax-card__tagline">APIs, auth, and edge cases</p>
                            <p className="parallax-card__text">We validate integrations, access controls, performance, and failure modes in staging.</p>
                        </div>

                        {/* Support */}
                        <div className="parallax-card">
                            <h3 className="parallax-card__number">05</h3>
                            <h4 className="parallax-card__title">Launch &amp; support</h4>
                            <p className="parallax-card__tagline">Release, monitor, improve</p>
                            <p className="parallax-card__text">We deploy with CI/CD, observability, and a backlog for the next iteration.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
