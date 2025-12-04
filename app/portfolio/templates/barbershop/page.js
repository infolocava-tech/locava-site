"use client";

import { useState, useEffect } from "react";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./barbershop.module.css";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function BarbershopTemplate() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [notification, setNotification] = useState(null);

  // Scroll spy for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "membership", "whiskey-bar", "barbers", "contact"];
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
      const offset = 70; // Navbar height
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

    // Simulate API call
    setNotification({
      type: "success",
      message: `Thank you ${name}! Your appointment request has been received. We'll confirm shortly.`
    });

    e.target.reset();

    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  return (
    <div className={styles.barbershopWrapper}>
      {/* Fonts & Icons */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lato:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            style={{
              position: "fixed",
              top: "20px",
              right: "20px",
              background: notification.type === "success" ? "#10b981" : "#ef4444",
              color: "white",
              padding: "1rem 1.5rem",
              borderRadius: "8px",
              zIndex: 10000,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <i className={`fas ${notification.type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}`}></i>
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navLogo}>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}>
              <i className="fas fa-cut"></i>
              Classic Cuts
            </a>
          </div>

          <button
            className={styles.navToggle}
            onClick={toggleNav}
            aria-expanded={isNavOpen}
            aria-label="Toggle navigation"
          >
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
          </button>

          <ul className={`${styles.navMenu} ${isNavOpen ? styles.active : ""}`}>
            {["home", "services", "membership", "barbers", "contact"].map((item) => (
              <li key={item} className={styles.navItem}>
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
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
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
                <i className="fas fa-crown"></i>
                <span>Est. 1985</span>
              </motion.div>

              <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                The Gentleman's<br />
                <span className={styles.gradientText}>Club</span>
              </motion.h1>

              <motion.p className={styles.heroDescription} variants={fadeInUp}>
                Where tradition meets modern sophistication. Experience premium grooming,
                classic cuts, and timeless style in Vancouver's most distinguished barbershop.
              </motion.p>

              <motion.div className={styles.heroButtons} variants={fadeInUp}>
                <a onClick={() => scrollToSection("contact")} className={styles.btnPrimary}>
                  <span>Book Appointment</span>
                  <i className="fas fa-arrow-right"></i>
                </a>
                <a onClick={() => scrollToSection("services")} className={styles.btnSecondary}>
                  <span>View Services</span>
                </a>
              </motion.div>

              <motion.div className={styles.heroStats} variants={fadeInUp}>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>38+</div>
                  <div className={styles.statLabel}>Years Experience</div>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>5K+</div>
                  <div className={styles.statLabel}>Happy Clients</div>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>4.9</div>
                  <div className={styles.statLabel}>Rating</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroImage}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.imageWrapper}>
                <div className={styles.imagePlaceholder}>
                  <i className="fas fa-cut"></i>
                </div>
                <div className={styles.imageAccent}></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Services
            </motion.h2>
            <p>Traditional barbering services with modern precision</p>
          </div>

          <motion.div
            className={styles.servicesGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: "fa-cut", title: "Classic Haircuts", price: "$35", desc: "Traditional men's cuts styled to perfection", features: ["Consultation & styling", "Precision cutting", "Hot towel finish", "Premium products"] },
              { icon: "fa-spa", title: "Traditional Shave", price: "$45", desc: "The ultimate grooming experience", features: ["Pre-shave hot towel", "Premium shaving cream", "Straight razor shave", "Face massage"], featured: true },
              { icon: "fa-user-tie", title: "Beard Grooming", price: "$25", desc: "Professional beard trimming and styling", features: ["Beard consultation", "Precision trimming", "Shape & styling", "Beard oil treatment"] },
              { icon: "fa-crown", title: "The Royal Treatment", price: "$85", desc: "Complete grooming package", features: ["Classic haircut", "Traditional shave", "Beard grooming", "Complimentary beverage"] }
            ].map((service, index) => (
              <motion.div
                key={index}
                className={`${styles.serviceCard} ${service.featured ? styles.featured : ""}`}
                variants={fadeInUp}
              >
                {service.featured && <div className={styles.serviceBadge}>Most Popular</div>}
                <div className={styles.serviceIcon}>
                  <i className={`fas ${service.icon}`}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className={styles.servicePrice}>{service.price}</div>
                <ul className={styles.serviceFeatures}>
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className={styles.gentlemansMembership}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>
              <i className="fas fa-crown"></i>
              <span>Exclusive Membership</span>
            </div>
            <h2>Gentleman's Club Membership</h2>
            <p>Join an exclusive community of distinguished gentlemen</p>
          </div>

          <motion.div
            className={styles.membershipTiers}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { title: "Classic Member", price: "89", icon: "fa-user", benefits: ["2 premium haircuts", "1 traditional shave", "Priority booking", "15% off products"] },
              { title: "Distinguished Member", price: "149", icon: "fa-crown", benefits: ["3 premium haircuts", "2 luxury shaves", "Unlimited beard care", "Premium whiskey bar", "Guest privileges"], featured: true },
              { title: "Elite Member", price: "249", icon: "fa-gem", benefits: ["Unlimited haircuts", "Unlimited luxury shaves", "Weekly maintenance", "Private suite access", "Personal barber", "Concierge services"] }
            ].map((tier, index) => (
              <motion.div
                key={index}
                className={`${styles.tierCard} ${tier.featured ? styles.featured : ""}`}
                variants={fadeInUp}
              >
                {tier.featured && <div className={styles.tierBadge}>Most Popular</div>}
                <div className={styles.tierGlow}></div>
                <div className={styles.tierIcon}>
                  <i className={`fas ${tier.icon}`}></i>
                </div>
                <h3>{tier.title}</h3>
                <div className={styles.tierPrice}>
                  <span className={styles.currency}>$</span>
                  <span className={styles.amount}>{tier.price}</span>
                  <span className={styles.period}>/month</span>
                </div>
                <div className={styles.tierBenefits}>
                  <ul>
                    {tier.benefits.map((benefit, i) => (
                      <li key={i}><i className="fas fa-check-circle"></i> {benefit}</li>
                    ))}
                  </ul>
                </div>
                <a onClick={() => scrollToSection("contact")} className={styles.tierBtn}>
                  <span>Join {tier.title.split(" ")[0]}</span>
                  <i className="fas fa-arrow-right"></i>
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Whiskey Lounge Section */}
      <section id="whiskey-bar" className={styles.whiskeyLounge}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>
              <i className="fas fa-glass-whiskey"></i>
              <span>Premium Spirits</span>
            </div>
            <h2>The Whiskey Lounge</h2>
            <p>Unwind with premium spirits while you wait</p>
          </div>

          <motion.div
            className={styles.whiskeyCategories}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: "fa-flag-usa", title: "American Bourbon", desc: "Premium selections from Kentucky", tags: ["Pappy Van Winkle", "Blanton's", "Eagle Rare"] },
              { icon: "fa-mountain", title: "Scotch Whisky", desc: "Single malts from legendary regions", tags: ["Macallan 25", "Lagavulin 16", "Glenfiddich 21"] },
              { icon: "fa-leaf", title: "Japanese Whisky", desc: "Rare expressions from Japan", tags: ["Yamazaki 18", "Hibiki Harmony", "Nikka Coffey"] },
              { icon: "fa-gem", title: "Limited Editions", desc: "Exclusive releases for connoisseurs", tags: ["Rare Casks", "Exclusives", "Vintage"] }
            ].map((cat, index) => (
              <motion.div key={index} className={styles.categoryCard} variants={fadeInUp}>
                <div className={styles.categoryIcon}>
                  <i className={`fas ${cat.icon}`}></i>
                </div>
                <h4>{cat.title}</h4>
                <p>{cat.desc}</p>
                <div className={styles.categoryHighlights}>
                  {cat.tags.map((tag, i) => (
                    <span key={i} className={styles.highlightTag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Barbers Section */}
      <section id="barbers" className={styles.barbers}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Meet Our Master Barbers</h2>
            <p>Skilled craftsmen dedicated to the art of barbering</p>
          </div>
          <motion.div
            className={styles.barbersGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { name: "Frank Romano", title: "Owner & Master Barber", exp: "35+ years experience", specialties: ["Classic Cuts", "Straight Razor"] },
              { name: "Tony Martinez", title: "Senior Barber", exp: "15 years experience", specialties: ["Fade Cuts", "Beard Styling"] },
              { name: "Marcus Johnson", title: "Barber", exp: "8 years experience", specialties: ["Contemporary Cuts", "Hot Towel Shaves"] }
            ].map((barber, index) => (
              <motion.div key={index} className={styles.barberCard} variants={fadeInUp}>
                <div className={styles.barberImage}>
                  <div className={styles.barberPlaceholder}>
                    <i className="fas fa-user"></i>
                  </div>
                  <div className={styles.barberSpecialty}>{barber.title}</div>
                </div>
                <div className={styles.barberInfo}>
                  <h4>{barber.name}</h4>
                  <p className={styles.barberTitle}>{barber.title}</p>
                  <p>{barber.exp}</p>
                  <div className={styles.barberSpecialties}>
                    {barber.specialties.map((spec, i) => (
                      <span key={i}>{spec}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Book Your Appointment</h2>
            <p>Experience traditional barbering at its finest</p>
          </div>
          <div className={styles.contactContent}>
            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.shopHours}>
                <h3>Shop Hours</h3>
                {[
                  { day: "Monday - Friday", time: "9:00 AM - 7:00 PM" },
                  { day: "Saturday", time: "8:00 AM - 6:00 PM" },
                  { day: "Sunday", time: "10:00 AM - 4:00 PM" }
                ].map((item, i) => (
                  <div key={i} className={styles.hoursItem}>
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><i className="fas fa-map-marker-alt"></i></div>
                  <div>
                    <h4>Location</h4>
                    <p>456 Barber Street, Vancouver, BC</p>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><i className="fas fa-phone"></i></div>
                  <div>
                    <h4>Phone</h4>
                    <p>(236) 995-0243</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.bookingForm}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleBooking}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input type="text" name="name" required placeholder="John Doe" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Phone</label>
                    <input type="tel" name="phone" required placeholder="(555) 123-4567" />
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Service</label>
                    <select name="service" required defaultValue="">
                      <option value="" disabled>Select service...</option>
                      <option value="classic">Classic Haircut - $35</option>
                      <option value="shave">Traditional Shave - $45</option>
                      <option value="beard">Beard Grooming - $25</option>
                      <option value="royal">The Royal Treatment - $85</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Date</label>
                    <input type="date" name="date" required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label>Special Requests</label>
                  <textarea name="notes" rows="3" placeholder="Any special requests..."></textarea>
                </div>
                <button type="submit" className={styles.btnPrimary} style={{ width: "100%" }}>
                  Book Appointment
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerMain}>
            <div className={styles.footerBrand}>
              <h3>Classic Cuts</h3>
              <div className={styles.footerTagline}>Traditional Barbering</div>
              <p className={styles.footerDescription}>
                Vancouver's premier barbershop offering traditional grooming services with modern style.
              </p>
              <div className={styles.footerSocial}>
                {["instagram", "facebook", "google", "yelp"].map((social) => (
                  <a key={social} href="#" className={styles.socialLink}>
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className={styles.footerHeading}>
                Services
                <div className={styles.headingLine}></div>
              </h4>
              <ul className={styles.footerLinks}>
                {["Classic Haircuts", "Traditional Shave", "Beard Grooming", "Royal Treatment"].map((link, i) => (
                  <li key={i}><a href="#" className={styles.footerLink}>{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={styles.footerHeading}>
                Info
                <div className={styles.headingLine}></div>
              </h4>
              <ul className={styles.footerLinks}>
                <li><a href="#" className={styles.footerLink}>Book Appointment</a></li>
                <li><a href="#" className={styles.footerLink}>Walk-ins Welcome</a></li>
                <li><a href="#" className={styles.footerLink}>Gift Cards</a></li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} Classic Cuts Barbershop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
