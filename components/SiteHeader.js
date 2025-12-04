"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { label: "Home", href: "/", index: "1.0" },
    { label: "Pricing", href: "/pricing", index: "2.0" },
    { label: "Portfolio", href: "/portfolio", index: "3.0" },
    { label: "About", href: "/about", index: "4.0" },
    { label: "Contact", href: "/contact", index: "5.0" },
  ];

  return (
    <>
      <header className="site-header site-header--dark arqos-nav" data-nav>
        <div className="arqos-nav__bar">
          <Link href="/" className="arqos-nav__brand" aria-label="Locava">
            <img
              src="/images/locava-logo-new.png"
              alt="Locava"
              className="arqos-nav__logo"
            />
          </Link>

          <nav className="arqos-nav__center" aria-label="Primary navigation">
            <div className="arqos-nav__tray">
              <ul className="arqos-nav__list">
                {navItems.map((item) => (
                  <li key={item.href} className="arqos-nav__item">
                    <span className="arqos-nav__index" aria-hidden="true">
                      {item.index}
                    </span>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="arqos-nav__toggle-wrapper">
            <span className="arqos-nav__toggle-glow" aria-hidden="true"></span>
            <button
              className="arqos-nav__toggle"
              type="button"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="arqos-nav-overlay"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="arqos-nav__toggle-dots" aria-hidden="true"></span>
              <span className="sr-only">Toggle navigation</span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`arqos-nav__overlay ${isMenuOpen ? "is-active" : ""}`}
        id="arqos-nav-overlay"
        aria-hidden={!isMenuOpen}
        style={{
          display: "block",
          opacity: isMenuOpen ? 1 : 0,
          visibility: isMenuOpen ? "visible" : "hidden",
          pointerEvents: isMenuOpen ? "auto" : "none",
          transition: "opacity 0.3s ease, visibility 0.3s ease"
        }}
      >
        <div
          className="arqos-nav__overlay-backdrop"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
        <section className="arqos-nav__overlay-panel" aria-label="Menu panel">
          <div className="arqos-nav__overlay-header">
            <Link
              href="/"
              className="arqos-nav__brand arqos-nav__brand--overlay"
              aria-label="Locava"
              onClick={() => setIsMenuOpen(false)}
            >
              <img
                src="/images/locava-logo-new.png"
                alt="Locava"
                className="arqos-nav__logo arqos-nav__logo--overlay"
              />
            </Link>
            <button
              className="arqos-nav__close"
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <div className="arqos-nav__overlay-body">
            <div className="arqos-nav__overlay-menu">
              <p className="arqos-nav__overlay-label">Menu</p>
              <ul className="arqos-nav__overlay-list">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="arqos-nav__overlay-meta">
              <p className="arqos-nav__overlay-caption">Let's Talk</p>
              <a
                className="arqos-nav__overlay-link"
                href="mailto:info@locava.ca"
              >
                info@locava.ca
              </a>
              <a className="arqos-nav__overlay-link" href="tel:+12369950243">
                <span aria-hidden="true" className="arqos-nav__overlay-icon">
                  ＋
                </span>
                (236) 995-0243
              </a>
            </div>
            <div className="arqos-nav__overlay-social" aria-label="Social media">
              <a
                href="https://www.instagram.com/locava.ca/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="arqos-nav__index" aria-hidden="true">
                  1.0
                </span>{" "}
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/locava-canada/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="arqos-nav__index" aria-hidden="true">
                  2.0
                </span>{" "}
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
