
import Link from 'next/link';

export default function PortfolioGrid() {
    const projects = [
        {
            title: "Awara Realty",
            category: "Real Estate · Premium Properties",
            year: "2024",
            image: "/portfolio/templates/awara-realty/assets/images/home-page-hero.jpg",
            href: "/portfolio/templates/awara-realty",
            external: false
        },
        {
            title: "Ethereal",
            category: "Fine Dining · Luxury Experience",
            year: "2024",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&q=80",
            href: "https://ethereal-resturant.netlify.app",
            external: true
        },
        {
            title: "Lumière",
            category: "Fine Dining · Michelin-Star",
            year: "2024",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&q=80",
            href: "https://lumiere123.netlify.app/",
            external: true
        },
        {
            title: "APEX Elite Fitness",
            category: "Fitness · Premier Training",
            year: "2024",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop&q=80",
            href: "/portfolio/templates/gym",
            external: false
        },
        {
            title: "TradeMaster Pro",
            category: "Construction · High-End Services",
            year: "2024",
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=800&fit=crop&q=80",
            href: "/portfolio/templates/trademaster",
            external: false
        },
        {
            title: "Artisan Brew",
            category: "Cafe · Premium Coffee",
            year: "2024",
            image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&h=800&fit=crop&q=80",
            href: "/portfolio/templates/cafe",
            external: false
        },
        {
            title: "Luxe Beauty Atelier",
            category: "Beauty · Luxury Salon & Spa",
            year: "2024",
            image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=800&fit=crop&q=80",
            href: "/portfolio/templates/salon",
            external: false
        },
        {
            title: "The Gentleman's Club",
            category: "Grooming · Luxury Barbershop",
            year: "2024",
            image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=800&fit=crop&q=80",
            href: "/portfolio/templates/barbershop",
            external: false
        }
    ];

    return (
        <section id="portfolio-grid" className="section section--light">
            <div className="container">
                <header className="section__header">
                    <p className="section__eyebrow">PF-01</p>
                    <h2 className="section__heading">Featured projects</h2>
                    <p className="section__subheading">
                        These concept prototypes highlight how we plan, design, and develop for hospitality, fitness, beauty, and
                        lifestyle brands. Each includes the strategy artifacts and launch assets clients receive.
                    </p>
                </header>
                <div className="portfolio-grid-modern">
                    {projects.map((project, index) => (
                        project.external ? (
                            <a
                                key={index}
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portfolio-card"
                            >
                                <div className="portfolio-card__image">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="portfolio-card__overlay"></div>
                                </div>
                                <div className="portfolio-card__content">
                                    <h3 className="portfolio-card__title">{project.title}</h3>
                                    <div className="portfolio-card__meta">
                                        <span className="portfolio-card__category">{project.category}</span>
                                        <span className="portfolio-card__year">{project.year}</span>
                                    </div>
                                </div>
                            </a>
                        ) : (
                            <Link
                                key={index}
                                href={project.href}
                                className="portfolio-card"
                            >
                                <div className="portfolio-card__image">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="portfolio-card__overlay"></div>
                                </div>
                                <div className="portfolio-card__content">
                                    <h3 className="portfolio-card__title">{project.title}</h3>
                                    <div className="portfolio-card__meta">
                                        <span className="portfolio-card__category">{project.category}</span>
                                        <span className="portfolio-card__year">{project.year}</span>
                                    </div>
                                </div>
                            </Link>
                        )
                    ))}
                </div>
            </div>
        </section>
    );
}
