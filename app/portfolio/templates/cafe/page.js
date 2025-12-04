"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./cafe.module.css";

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

export default function CafeTemplate() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [notification, setNotification] = useState(null);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "roastery", "academy", "subscription", "contact"];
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

  const handleContact = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");

    setNotification({
      type: "success",
      message: `Thanks ${name}! We'll be in touch shortly.`
    });

    e.target.reset();

    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  return (
    <div className={styles.cafeWrapper}>
      {/* Fonts & Icons */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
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
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            style={{
              position: "fixed",
              top: "30px",
              left: "50%",
              background: "#8B4513",
              color: "white",
              padding: "1rem 2rem",
              borderRadius: "50px",
              zIndex: 10000,
              boxShadow: "0 10px 30px rgba(139, 69, 19, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              whiteSpace: "nowrap"
            }}
          >
            <i className="fas fa-coffee"></i>
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={`${styles.navbar} ${activeSection !== "home" ? styles.scrolled : ""}`}>
        <div className={styles.navContainer}>
          <div className={styles.navLogo}>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}>
              <i className="fas fa-mug-hot"></i>
              <span>Artisan Brew</span>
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
            {["home", "about", "roastery", "academy", "subscription", "contact"].map((item) => (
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
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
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
                <i className="fas fa-award"></i>
                <span>Award-Winning Roastery Since 2018</span>
              </motion.div>

              <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                Crafting Exceptional Coffee<br />
                <span className={styles.highlight}>One Bean at a Time</span>
              </motion.h1>

              <motion.p className={styles.heroDescription} variants={fadeInUp}>
                From our master roastery to your cup, we bring you the world's finest single-origin coffees.
                Join our coffee academy and discover the art of perfect brewing.
              </motion.p>

              <motion.div className={styles.heroStats} variants={fadeInUp}>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>25+</div>
                  <div className={styles.statLabel}>Origin Countries</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>5000+</div>
                  <div className={styles.statLabel}>Students Trained</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>★★★★★</div>
                  <div className={styles.statLabel}>Master Rating</div>
                </div>
              </motion.div>

              <motion.div className={styles.heroActions} variants={fadeInUp}>
                <a onClick={() => scrollToSection("academy")} className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLarge}`}>
                  <i className="fas fa-graduation-cap"></i>
                  Start Learning
                </a>
                <a onClick={() => scrollToSection("subscription")} className={`${styles.btn} ${styles.btnOutline} ${styles.btnLarge}`}>
                  <i className="fas fa-box"></i>
                  Get Subscription
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroVisual}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.coffeeShowcase}>
                <div className={styles.showcaseCard}>
                  <div className={styles.coffeeImage}>
                    <i className="fas fa-mug-hot"></i>
                  </div>
                  <div className={styles.coffeeInfo}>
                    <h3>Ethiopian Yirgacheffe</h3>
                    <p>Bright, floral notes with citrus undertones</p>
                    <div className={styles.coffeeRating}>
                      <div className={styles.stars}>★★★★★</div>
                      <span>Master's Choice</span>
                    </div>
                    <div className={styles.coffeePrice}>$28.99</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Story
            </motion.h2>
            <p>Passionate about coffee excellence since 2018</p>
          </div>

          <div className={styles.aboutContent}>
            <motion.div
              className={styles.aboutText}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeInUp}>Master Roasters, Coffee Educators</motion.h3>
              <motion.p variants={fadeInUp}>
                Founded by coffee enthusiasts with over 20 years of combined experience,
                Artisan Brew represents the pinnacle of coffee craftsmanship. Our master roasters
                work directly with farmers to source the finest beans from around the world.
              </motion.p>

              <motion.div className={styles.aboutFeatures} variants={staggerContainer}>
                {[
                  { icon: "fa-handshake", title: "Direct Trade", desc: "Working directly with farmers" },
                  { icon: "fa-fire", title: "Small Batch Roasting", desc: "Precision roasting for optimal flavor" },
                  { icon: "fa-graduation-cap", title: "Education First", desc: "Teaching the art of coffee" }
                ].map((feature, index) => (
                  <motion.div key={index} className={styles.featureItem} variants={fadeInUp}>
                    <i className={`fas ${feature.icon}`}></i>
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
            >
              <div className={styles.roasterPlaceholder}>
                <i className="fas fa-fire-alt"></i>
                <span>Master Roaster at Work</span>
              </div>
              <div className={styles.certifications}>
                <div className={styles.certItem}><i className="fas fa-certificate"></i> SCA Certified</div>
                <div className={styles.certItem}><i className="fas fa-award"></i> Roaster Guild</div>
                <div className={styles.certItem}><i className="fas fa-leaf"></i> Organic Certified</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roastery Section */}
      <section id="roastery" className={styles.roasterySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Roastery Process</h2>
            <p>From green bean to perfect cup - every step matters</p>
          </div>

          <motion.div
            className={styles.processSteps}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { num: "01", icon: "fa-globe", title: "Sourcing", desc: "Finding the finest beans worldwide" },
              { num: "02", icon: "fa-eye", title: "Selection", desc: "Rigorous inspection and cupping" },
              { num: "03", icon: "fa-fire", title: "Roasting", desc: "Custom profiles for each origin" },
              { num: "04", icon: "fa-shipping-fast", title: "Delivery", desc: "Shipped fresh within 48 hours" }
            ].map((step, index) => (
              <motion.div key={index} className={styles.stepItem} variants={fadeInUp}>
                <div className={styles.stepNumber}>{step.num}</div>
                <div className={styles.stepIcon}><i className={`fas ${step.icon}`}></i></div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className={styles.roasteryStats}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: "fa-thermometer-half", val: "±2°C", label: "Temp Precision" },
              { icon: "fa-clock", val: "12-15min", label: "Roast Duration" },
              { icon: "fa-weight", val: "15kg", label: "Batch Size" },
              { icon: "fa-calendar", val: "48hrs", label: "Fresh Delivery" }
            ].map((stat, index) => (
              <motion.div key={index} className={styles.statCard} variants={fadeInUp}>
                <div className={styles.statIcon}><i className={`fas ${stat.icon}`}></i></div>
                <div className={styles.statInfo}>
                  <div className={styles.statNumber}>{stat.val}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Academy Section */}
      <section id="academy" className={styles.academySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Coffee Academy</h2>
            <p>Master the art and science of coffee with our professional training programs</p>
          </div>

          <motion.div
            className={styles.academyGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { title: "Coffee Fundamentals", price: "$295", icon: "fa-coffee", details: ["8 hours", "Max 12", "Weekend"], includes: ["Certificate", "Samples", "Materials"], popular: true },
              { title: "Advanced Roasting", price: "$595", icon: "fa-fire", details: ["16 hours", "Max 8", "2-day"], includes: ["Pro Certificate", "Hands-on", "Green beans"] },
              { title: "Barista Mastery", price: "$395", icon: "fa-trophy", details: ["12 hours", "Max 10", "Flexible"], includes: ["Certification", "Latte Art", "Job help"] }
            ].map((course, index) => (
              <motion.div
                key={index}
                className={`${styles.courseCard} ${course.popular ? styles.featured : ""}`}
                variants={fadeInUp}
              >
                {course.popular && <div className={styles.courseBadge}>Most Popular</div>}
                <div className={styles.courseIcon}><i className={`fas ${course.icon}`}></i></div>
                <h3>{course.title}</h3>
                <div className={styles.courseDetails}>
                  {course.details.map((d, i) => <span key={i} className={styles.detailItem}>{d}</span>)}
                </div>
                <div className={styles.coursePrice}>{course.price}</div>
                <div className={styles.courseIncludes}>
                  <h4>Includes:</h4>
                  <ul>
                    {course.includes.map((inc, i) => (
                      <li key={i}><i className="fas fa-check"></i> {inc}</li>
                    ))}
                  </ul>
                </div>
                <a onClick={() => scrollToSection("contact")} className={`${styles.btn} ${course.popular ? styles.btnPrimary : styles.btnOutline} ${styles.btnFull}`}>Enroll Now</a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Subscription Section */}
      <section id="subscription" className={styles.subscriptionSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Coffee Subscriptions</h2>
            <p>Discover new origins every month with our curated coffee subscription service</p>
          </div>

          <motion.div
            className={styles.subscriptionGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { title: "Explorer", price: "24", icon: "fa-coffee", features: ["1 bag (250g)", "Rotating origins", "Tasting notes"] },
              { title: "Connoisseur", price: "45", icon: "fa-crown", features: ["2 bags (500g)", "Premium origins", "Virtual cupping"], popular: true },
              { title: "Master", price: "89", icon: "fa-gem", features: ["3 bags (750g)", "Micro-lots", "Personal consult"] }
            ].map((sub, index) => (
              <motion.div
                key={index}
                className={`${styles.subscriptionCard} ${sub.popular ? styles.featured : ""}`}
                variants={fadeInUp}
              >
                {sub.popular && <div className={styles.subscriptionBadge}>Most Popular</div>}
                <div className={styles.subscriptionIcon}><i className={`fas ${sub.icon}`}></i></div>
                <h3>{sub.title}</h3>
                <div className={styles.subscriptionPrice}>
                  <span className={styles.price}>${sub.price}</span>
                  <span className={styles.period}>/month</span>
                </div>
                <div className={styles.subscriptionFeatures}>
                  <ul>
                    {sub.features.map((f, i) => (
                      <li key={i}><i className="fas fa-check"></i> {f}</li>
                    ))}
                  </ul>
                </div>
                <a onClick={() => scrollToSection("contact")} className={`${styles.btn} ${sub.popular ? styles.btnPrimary : styles.btnOutline} ${styles.btnFull}`}>Start {sub.title}</a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Visit Our Roastery</h2>
            <p>Experience coffee excellence at our flagship location</p>
          </div>

          <div className={styles.contactContent}>
            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-map-marker-alt"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Location</h4>
                  <p>1234 Coffee Street, Vancouver, BC</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-clock"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Hours</h4>
                  <p>Mon-Sat: 6am - 8pm<br />Sun: 8am - 6pm</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><i className="fas fa-phone"></i></div>
                <div className={styles.contactDetails}>
                  <h4>Contact</h4>
                  <p>(604) 555-BREW</p>
                </div>
              </div>

              <div className={styles.roasteryFeatures}>
                <h4>What to Expect:</h4>
                <div className={styles.featuresList}>
                  <div className={styles.featureTag}><i className="fas fa-eye"></i> Live Roasting</div>
                  <div className={styles.featureTag}><i className="fas fa-coffee"></i> Free Cupping</div>
                  <div className={styles.featureTag}><i className="fas fa-shopping-bag"></i> Bean Shop</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.contactForm}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Get in Touch</h3>
              <form onSubmit={handleContact}>
                <div className={styles.formGroup}>
                  <label>Your Name</label>
                  <input type="text" name="name" required placeholder="Your full name" />
                </div>
                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <input type="email" name="email" required placeholder="you@example.com" />
                </div>
                <div className={styles.formGroup}>
                  <label>I'm Interested In</label>
                  <select name="interest" required defaultValue="">
                    <option value="" disabled hidden>Select interest...</option>
                    <option value="courses">Coffee Courses</option>
                    <option value="subscription">Subscription</option>
                    <option value="wholesale">Wholesale</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Your Message</label>
                  <textarea name="message" rows="4" required placeholder="Tell us about your interest..."></textarea>
                </div>
                <button type="submit" className={`${styles.btn} ${styles.btnPrimary} ${styles.btnFull}`}>
                  <i className="fas fa-paper-plane"></i>
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerBackground}></div>
        <div className={styles.container}>
          <div className={styles.footerMain}>
            <div className={styles.footerSection}>
              <div className={styles.footerBrand}>
                <h3>Artisan Brew</h3>
                <div className={styles.footerTagline}>Craft Coffee Excellence</div>
              </div>
              <p className={styles.footerDescription}>
                Crafting exceptional coffee experiences since 2018.
              </p>
              <div className={styles.footerSocial}>
                {["instagram", "facebook", "twitter", "youtube"].map((social) => (
                  <a key={social} href="#" className={styles.socialLink}>
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4 className={styles.footerHeading}>Coffee</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#" className={styles.footerLink}>Our Roastery</a></li>
                <li><a href="#" className={styles.footerLink}>Our Story</a></li>
                <li><a href="#" className={styles.footerLink}>Visit Us</a></li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h4 className={styles.footerHeading}>Learn</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#" className={styles.footerLink}>Coffee Academy</a></li>
                <li><a href="#" className={styles.footerLink}>Workshops</a></li>
                <li><a href="#" className={styles.footerLink}>Brewing Guides</a></li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h4 className={styles.footerHeading}>Visit Us</h4>
              <div className={styles.footerContact}>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><i className="fas fa-map-marker-alt"></i></div>
                  <div className={styles.contactInfo}>
                    <span className={styles.contactLabel}>Address</span>
                    <span className={styles.contactValue}>456 Coffee St, Vancouver</span>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><i className="fas fa-phone"></i></div>
                  <div className={styles.contactInfo}>
                    <span className={styles.contactLabel}>Phone</span>
                    <span className={styles.contactValue}>(604) 555-BREW</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <div className={styles.footerBottomContent}>
              <p>&copy; 2025 Artisan Brew Coffee. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
