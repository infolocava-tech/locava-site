
import Link from 'next/link';

export default function PortfolioHero() {
    return (
        <section id="portfolio-hero" className="section section--light section--tight section--page-hero section--page-hero--deep">
            <div className="container">
                <div className="stack" style={{ maxWidth: '62ch' }}>
                    <h1 className="section__heading">View our work</h1>
                    <p className="section__subheading">
                        Explore concept builds and live assets crafted to show the strategy, polish, and performance-first thinking
                        we bring to every engagement.
                    </p>
                    <div className="cta-group">
                        <Link className="button button--primary" href="/contact">Get Free Quote</Link>
                    </div>
                    <p className="section__note">
                        Demo concept sites to show each niche. We work primarily with BC and Canadian brands—locations here are
                        fictional for variety.
                    </p>
                </div>
            </div>
        </section>
    );
}
