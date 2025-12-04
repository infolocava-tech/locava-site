"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./salon.module.css";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } }
};

export default function SalonTemplate() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleNav = () => setIsNavOpen(!isNavOpen);
  const closeNav = () => setIsNavOpen(false);

  const scrollToSection = (id) => {
    closeNav();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");

    setNotification({
      type: "success",
      message: `Thank you ${name}! Your request has been received. We will contact you shortly.`
    });

    e.target.reset();

    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  return (
    <div className={styles.salonWrapper}>
      {/* Fonts & Icons */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      {/* Preloader Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#FFFFFF",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column"
            }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", color: "#2D2D2D" }}
            >
              Luxe Beauty Atelier
            </motion.h1>
            <div style={{ width: "200px", height: "3px", background: "rgba(233, 30, 99, 0.1)", marginTop: "20px", borderRadius: "2px", overflow: "hidden" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ height: "100%", background: "linear-gradient(135deg, #E91E63, #8E24AA)" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            style={{
              position: "fixed",
              top: "30px",
              left: "50%",
              background: "linear-gradient(135deg, #E91E63, #8E24AA)",
              color: "white",
              padding: "1rem 2rem",
              borderRadius: "50px",
              zIndex: 10000,
              boxShadow: "0 10px 30px rgba(233, 30, 99, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              whiteSpace: "nowrap"
            }}
          >
            <i className="fas fa-crown" style={{ color: "#D4AF37" }}></i>
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={`${styles.navbar} ${activeSection !== "home" ? styles.scrolled : ""}`}>
        <div className={styles.navContainer}>
          <div className={styles.navBrand}>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }} style={{ textDecoration: 'none' }}>
              <h1>Luxe Beauty Atelier</h1>
            </a>
          </div>

          <button
            className={styles.navToggle}
            onClick={toggleNav}
            aria-expanded={isNavOpen}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`${styles.navMenu} ${isNavOpen ? styles.active : ""}`}>
            {["home", "about", "services", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className={`${styles.navLink} ${activeSection === item ? styles.active : ""}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.navActions}>
            <a onClick={() => scrollToSection("contact")} className={styles.btnBook}>
              <span>Book Now</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroGradient}></div>
        </div>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <motion.div
              className={styles.heroText}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div className={styles.heroBadge} variants={fadeInUp}>
                <div className={styles.badgeShine}></div>
                Vancouver's Premier Beauty Sanctuary
              </motion.div>

              <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                Where Artistry<br />
                <span className={styles.gradientText}>Meets Luxury</span>
              </motion.h1>

              <motion.p className={styles.heroSubtitle} variants={fadeInUp}>
                Experience transformative beauty treatments in our exclusive atelier.
                From celebrity-level styling to rejuvenating wellness therapies.
              </motion.p>

              <motion.div className={styles.heroActions} variants={fadeInUp}>
                <a onClick={() => scrollToSection("contact")} className={styles.btnHeroPrimary}>
                  <span>Book Appointment</span>
                </a>
                <a onClick={() => scrollToSection("services")} className={styles.btnHeroSecondary}>
                  <span>View Services</span>
                </a>
              </motion.div>

              <motion.div className={styles.heroStats} variants={fadeInUp}>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>15+</div>
                  <div className={styles.statLabel}>Years Excellence</div>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>10K+</div>
                  <div className={styles.statLabel}>Happy Clients</div>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>50+</div>
                  <div className={styles.statLabel}>Awards Won</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroImage}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className={styles.imageWrapper}>
                <div className={styles.imagePlaceholder}>
                  <i className="fas fa-spa"></i>
                </div>
                <div className={styles.imageAccent}></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.container}>
          <div className={styles.aboutLayout}>
            <motion.div
              className={styles.aboutContent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div className={styles.sectionBadge} variants={fadeInUp}>
                Our Story
              </motion.div>

              <motion.h2 variants={fadeInUp}>Redefining Beauty Through Artistry</motion.h2>

              <motion.p variants={fadeInUp}>
                For over 15 years, Luxe Beauty Atelier has been Vancouver's premier destination
                for transformative beauty experiences. Our master artists combine cutting-edge
                techniques with timeless elegance to create looks that are uniquely you.
              </motion.p>

              <motion.div className={styles.aboutFeatures} variants={staggerContainer}>
                {[
                  { icon: "fa-crown", title: "Celebrity-Level Artistry", desc: "Master stylists who have worked with icons" },
                  { icon: "fa-leaf", title: "Organic Luxury Products", desc: "Premium, sustainable beauty products" },
                  { icon: "fa-spa", title: "Holistic Wellness", desc: "Complete mind, body, and spirit rejuvenation" }
                ].map((feature, index) => (
                  <motion.div key={index} className={styles.featureItem} variants={fadeInUp}>
                    <div className={styles.featureIcon}>
                      <i className={`fas ${feature.icon}`}></i>
                    </div>
                    <div className={styles.featureContent}>
                      <h4>{feature.title}</h4>
                      <p>{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.aboutVisual}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.visualContainer}>
                <div className={styles.mainImage}>
                  <div className={styles.aboutImagePlaceholder}>
                    <i className="fas fa-spa"></i>
                  </div>
                </div>
                <div className={styles.floatingStats}>
                  <div className={styles.statCard}>
                    <div className={styles.statNumber}>15+</div>
                    <div className={styles.statLabel}>Years Excellence</div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statNumber}>50+</div>
                    <div className={styles.statLabel}>Awards Won</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className={styles.sectionBadge}>Our Expertise</span>
              <h2>Luxury Beauty Services</h2>
              <p>Discover our comprehensive range of premium beauty treatments.</p>
            </motion.div>
          </div>

          <motion.div
            className={styles.servicesGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { title: "Hair Artistry", price: "From $185", icon: "fa-cut", gradient: "hairArtistry", features: ["Precision Cuts", "Color Mastery", "Styling Excellence"] },
              { title: "Signature Facials", price: "From $285", icon: "fa-spa", gradient: "signatureFacial", features: ["HydraFacial MD", "LED Therapy", "Organic Products"], featured: true },
              { title: "Wellness Therapy", price: "From $225", icon: "fa-leaf", gradient: "wellnessTherapy", features: ["Massage Therapy", "Aromatherapy", "Body Treatments"] },
              { title: "Nail Artistry", price: "From $85", icon: "fa-hand-sparkles", gradient: "nailArtistry", features: ["Gel Manicures", "Nail Art", "Luxury Pedicures"] },
              { title: "Makeup Artistry", price: "From $125", icon: "fa-palette", gradient: "makeupArtistry", features: ["Bridal Makeup", "Event Styling", "Photo Ready"] },
              { title: "Eyebrow & Lashes", price: "From $95", icon: "fa-eye", gradient: "eyebrowLashes", features: ["Microblading", "Lash Extensions", "Brow Lamination"] }
            ].map((service, index) => (
              <motion.div
                key={index}
                className={`${styles.serviceCard} ${service.featured ? styles.featured : ""}`}
                variants={fadeInUp}
              >
                {service.featured && <div className={styles.serviceBadge}>Most Popular</div>}
                <div className={styles.serviceImage}>
                  <div className={`${styles.serviceGradientBg} ${styles[service.gradient]}`}>
                    <div className={styles.serviceIcon}>
                      <i className={`fas ${service.icon}`}></i>
                    </div>
                  </div>
                </div>
                <div className={styles.serviceContent}>
                  <h3>{service.title}</h3>
                  <div className={styles.serviceFeatures}>
                    {service.features.map((f, i) => <span key={i}>{f}</span>)}
                  </div>
                  <div className={styles.servicePrice}>{service.price}</div>
                  <a onClick={() => scrollToSection("contact")} className={styles.serviceBtn}>Book Now</a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.contactLayout}>
            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.sectionBadge}>Get In Touch</div>
              <h2>Book Your Luxury Experience</h2>
              <p>Ready to transform your look? Contact our luxury beauty atelier.</p>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-map-marker-alt"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Visit Our Atelier</h4>
                  <p>1234 Luxury Lane, Vancouver, BC</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-phone"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Call Us</h4>
                  <p>(604) 555-LUXE</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-clock"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Hours</h4>
                  <p>Mon-Sat: 9am - 8pm<br />Sun: 10am - 6pm</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.contactFormContainer}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleBooking}>
                <div className={styles.formHeader}>
                  <h3>Book Your Appointment</h3>
                  <p>Let us create your perfect beauty experience</p>
                </div>

                <div className={styles.formGroup}>
                  <input type="text" name="name" required placeholder=" " />
                  <label>Full Name</label>
                </div>
                <div className={styles.formGroup}>
                  <input type="email" name="email" required placeholder=" " />
                  <label>Email Address</label>
                </div>
                <div className={styles.formGroup}>
                  <input type="tel" name="phone" required placeholder=" " />
                  <label>Phone Number</label>
                </div>
                <div className={styles.formGroup}>
                  <select name="service" required defaultValue="">
                    <option value="" disabled>Select a service...</option>
                    <option value="hair">Hair Artistry</option>
                    <option value="facial">Signature Facial</option>
                    <option value="wellness">Wellness Therapy</option>
                  </select>
                  <label style={{ top: "-20px", fontSize: "0.85rem", color: "#E91E63" }}>Preferred Service</label>
                </div>
                <div className={styles.formGroup}>
                  <textarea name="message" rows="4" placeholder=" "></textarea>
                  <label>Special Requests</label>
                </div>

                <button type="submit" className={styles.formSubmit}>
                  <span>Book My Experience</span>
                  <i className="fas fa-crown"></i>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <h3>Luxe Beauty Atelier</h3>
              <div className={styles.brandTagline}>Where Artistry Meets Luxury</div>
              <p>Vancouver's premier luxury beauty sanctuary.</p>
              <div className={styles.socialLinks}>
                {["instagram", "facebook", "youtube", "tiktok"].map((social) => (
                  <a key={social} href="#" className={styles.socialLink}>
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.footerColumn}>
              <h4>Services</h4>
              <ul>
                <li><a href="#">Hair Artistry</a></li>
                <li><a href="#">Signature Facials</a></li>
                <li><a href="#">Wellness Therapy</a></li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4>About</h4>
              <ul>
                <li><a href="#">Our Story</a></li>
                <li><a href="#">Master Artists</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4>Contact</h4>
              <ul>
                <li><a href="#">Book Appointment</a></li>
                <li><a href="#">Gift Cards</a></li>
                <li><a href="#">Location</a></li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <div className={styles.footerBottomContent}>
              <p>&copy; 2024 Luxe Beauty Atelier. All rights reserved.</p>
              <div className={styles.footerLegal}>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
