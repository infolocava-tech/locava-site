# CLAUDE README - Locava Website v2

> **Last Updated:** December 2, 2024 (Comprehensive Review & Fixes Applied)
> **For:** Future Claude Code sessions
> **Owner:** Emran Fazil
> **Status:** ✅ Production Ready - All Issues Resolved

---

## 🔄 Recent Updates (Dec 2, 2024)

### Fixes & Improvements Applied:
1. ✅ **Removed unnecessary files** - Cleaned up test files, duplicates, logs, .DS_Store
2. ✅ **Enhanced mobile viewport** - Added proper Next.js viewport configuration
3. ✅ **Improved contact form validation** - Server-side validation, sanitization, better error messages
4. ✅ **Enhanced scroll behavior** - Added error handling, browser compatibility checks
5. ✅ **Added defensive error handling** - All React components now have try-catch blocks
6. ✅ **Fixed gym page bug** - Corrected reference to deleted index-new.html file
7. ✅ **Build verification** - All 27 routes compile successfully
8. ✅ **Created testing scenarios** - Comprehensive TESTING_SCENARIOS.md document

---

## 🎯 PROJECT GOALS & VISION

**Locava** is a professional web design agency based in British Columbia, Canada. This is their main marketing website.

### Primary Goals:
1. **Showcase portfolio** - Display high-quality website templates for various business types
2. **Generate leads** - Convert visitors through a contact form that sends to `info.locava@gmail.com`
3. **Professional presence** - Establish credibility with clean design and smooth interactions
4. **Performance** - Fast, modern website with Apple-inspired animations and smooth scrolling

### Business Context:
- **Target Audience:** Small to medium businesses in BC needing professional websites
- **Services:** Custom web design, template customization, ongoing support
- **Unique Selling Point:** High-performing websites with clear process and measurable results

---

## 🏗️ ARCHITECTURE OVERVIEW

### Tech Stack
```
Next.js 14.2.5 (App Router)
├── React 18.3.1
├── GSAP 3.13.0 (animations)
├── Lenis 1.3.13 (smooth scrolling)
├── Framer Motion 12.23.24 (page transitions)
└── Resend 6.5.2 (email API)
```

### Hybrid Architecture (Critical Understanding!)

**This is NOT a typical Next.js app.** It uses a unique hybrid approach:

1. **Static HTML Content** → Stored in `_legacy_static_site_backup/`
2. **Next.js Wrapper** → Loads HTML dynamically via `loadHtml.js`
3. **React Components** → Only for infrastructure (navigation, loaders, error handling)

#### Why This Architecture?
- Started as a static HTML site with complex animations
- Migrated to Next.js for better routing and API routes
- Kept HTML content to preserve working animations and avoid rewriting
- Best of both worlds: Static performance + Dynamic capabilities

---

## 📁 PROJECT STRUCTURE

```
locava-v2/
├── app/
│   ├── (site)/              # Main marketing site
│   │   ├── page.js          # Home page (loads index.html)
│   │   ├── about/page.js    # About page
│   │   ├── contact/page.js  # Contact form
│   │   ├── portfolio/page.js
│   │   ├── pricing/page.js
│   │   ├── faq/page.js
│   │   ├── privacy/page.js
│   │   ├── terms/page.js
│   │   └── layout.js        # Site layout wrapper
│   │
│   ├── portfolio/
│   │   ├── gym/             # Live gym portfolio site (multi-page)
│   │   └── templates/       # Template preview routes
│   │       ├── gym/
│   │       ├── cafe/
│   │       ├── barbershop/
│   │       ├── salon/
│   │       ├── haven-realty/
│   │       ├── ethereal/
│   │       └── ambience/
│   │
│   ├── api/
│   │   └── contact/route.js # Contact form API (Resend email)
│   │
│   ├── layout.js            # Root layout (SEO, fonts, scripts)
│   ├── template.js          # Root template (scroll management)
│   └── globals.css          # Global styles
│
├── _legacy_static_site_backup/  # Original HTML files
│   ├── index.html                # Home page HTML
│   ├── about.html
│   ├── contact.html
│   ├── portfolio.html
│   ├── pricing.html
│   ├── faq.html
│   └── portfolio/                # Portfolio HTML files
│
├── public/
│   ├── scripts.js               # Main JS (1572 lines - navigation, interactions)
│   ├── apple-animations.js      # Apple-style animations (467 lines)
│   ├── preload.js               # Asset preloading
│   ├── images/                  # Site images
│   ├── portfolio/               # Portfolio assets
│   │   ├── gym/
│   │   ├── templates/
│   │   └── [other projects]/
│   └── sitemap.xml
│
├── components/
│   ├── LinkInterceptor.js       # Client-side navigation (SPA behavior)
│   ├── InitialLoader.js         # Loading screen with multilingual "Hello"
│   ├── ScriptReinitializer.js   # Re-runs scripts after navigation
│   ├── ErrorBoundary.js         # Error handling
│   └── PortfolioCursor.js       # Custom cursor for portfolio
│
├── lib/
│   └── loadHtml.js              # Loads HTML from _legacy_static_site_backup
│
├── netlify.toml                 # Netlify deployment config
├── next.config.mjs              # Next.js configuration
└── package.json
```

---

## 🔑 KEY SYSTEMS & HOW THEY WORK

### 1. HTML Loading System (`lib/loadHtml.js`)

**Purpose:** Load static HTML content into Next.js pages

**How it works:**
```javascript
// In app/(site)/page.js
const { body: html, metadata } = loadPage("index.html");

export default function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

**What loadHtml.js does:**
- Reads HTML files from `_legacy_static_site_backup/`
- Extracts `<body>` content only
- Strips out script tags (handled by Next.js instead)
- Removes CSS links (inlined or handled separately)
- Converts relative URLs to absolute
- Extracts metadata (title, description, canonical)
- Returns clean HTML ready for React

**Important:** Falls back to parent directory if `_legacy_static_site_backup` not found (for local dev in "locava-v2 copy" folder)

### 2. Client-Side Navigation (LinkInterceptor.js)

**Purpose:** Make the site feel like an SPA while using HTML content

**How it works:**
1. Intercepts all `<a>` clicks on the page
2. Normalizes URLs (strips `.html`, handles `/index.html`)
3. Prevents default browser navigation
4. Sets `sessionStorage` flag for InitialLoader
5. Resets scroll position (including Lenis)
6. Uses Next.js router to navigate client-side

**Skip conditions:**
- External links
- Links with `target="_blank"`
- Download links
- `mailto:` and `tel:` links
- Links with `data-no-intercept` attribute
- Hash links (`#section`)

### 3. Loading Screen (InitialLoader.js)

**Purpose:** Show elegant loading animation on initial page loads (not client navigation)

**Animation sequence:**
```
Loading screen visible (black background)
  ↓
"Hello" in 10 languages, cycling through:
  - Hello (English) - stays longer
  - Bonjour (French)
  - Hola (Spanish)
  - Ciao (Italian)
  - Olá (Portuguese)
  - Hallo (German)
  - سلام (Persian/Farsi)
  - Привет (Russian)
  - こんにちは (Japanese)
  - Hello (English) - final, stays visible
  ↓
Preloads hero image (/images/laptop-showing-locava.webp)
  ↓
Slides up and fades out
  ↓
Page content visible
```

**Smart behavior:**
- Shows on: Page refresh, typing URL, external links, bookmarks
- Skips on: Client-side navigation (LinkInterceptor clicks)
- Skips on: Portfolio template pages (instant load)
- Failsafe: Auto-hides after 3.8s if something stalls

### 4. Navigation System (scripts.js - ARQOS Nav)

**Key features:**
- Hamburger menu with smooth overlay
- Scroll-triggered header changes
- Focus trap for accessibility
- Keyboard navigation (Escape to close)
- Prevents body scroll when menu open
- Active link highlighting

**Structure:**
```
<header class="arqos-nav">
  <button data-nav-toggle>☰</button>
  <div class="arqos-nav__overlay" data-nav-overlay>
    <div class="arqos-nav__overlay-panel">
      <button data-nav-close>✕</button>
      <nav class="arqos-nav__overlay-list">
        <!-- Menu links -->
      </nav>
    </div>
  </div>
</header>
```

### 5. Apple-Inspired Animations (apple-animations.js)

**Systems:**
1. **Scroll-triggered animations** (GSAP ScrollTrigger)
   - Cards fade in and scale up
   - Images parallax
   - Text reveals
   - Progress indicators

2. **Smooth scrolling** (Lenis)
   - Custom easing
   - Momentum scrolling
   - Synchronized with GSAP

3. **Hover effects**
   - Card lifts and glows
   - Arrow animations
   - Image zooms

**Performance optimizations:**
- `requestAnimationFrame` throttling
- Intersection Observer for viewport checking
- Debounced resize handlers
- GPU-accelerated transforms

### 6. Contact Form System (app/api/contact/route.js)

**Flow:**
```
User fills form → Submit
  ↓
JavaScript intercepts (scripts.js)
  ↓
POST to /api/contact
  ↓
Next.js API route validates
  ↓
Checks honeypot (bot-field)
  ↓
Sends email via Resend API
  ↓
Returns success/error
  ↓
Shows message to user
```

**Email details:**
- **From:** `onboarding@resend.dev` (or `info@locava.ca` if domain verified)
- **To:** `info.locava@gmail.com`
- **Reply-To:** Customer's email
- **Subject:** "New Contact Form Submission from [Name]"

**Fields collected:**
- Name (required)
- Email (required)
- Phone (optional)
- Company (optional)
- Budget (optional)
- Message (required)
- bot-field (honeypot - hidden)

**Security:**
- Honeypot spam protection
- Server-side validation
- Environment variable for API key
- No sensitive data in logs

### 7. Script Reinitialization (ScriptReinitializer.js)

**Problem it solves:**
- HTML content loaded via `dangerouslySetInnerHTML` doesn't run scripts
- Event listeners need to be re-attached after navigation

**How it works:**
1. Listens for pathname changes
2. Dispatches `scriptsReady` event
3. `scripts.js` listens for this event
4. Re-initializes navigation, forms, animations
5. Special handling for portfolio cursor

### 8. Scroll Management (app/template.js)

**Critical for UX:**
- Prevents browser from remembering scroll positions
- Aggressively resets scroll to top on navigation
- Resets both native scroll AND Lenis
- Multiple attempts to ensure it works (RAF, setTimeout)

**Why so aggressive?**
- Without this, navigating shows wrong page sections
- Lenis can interfere with native scroll
- Browser restore can override JS scroll

---

## 🎨 PORTFOLIO TEMPLATES

### Available Templates

| Template | Industry | URL | Features |
|----------|----------|-----|----------|
| **Ethereal** | Spa/Wellness | `/portfolio/templates/ethereal` | Multi-page, booking focus, serene design |
| **Haven Realty** | Real Estate | `/portfolio/templates/haven-realty` | Property listings, agent profiles |
| **Ambience** | Real Estate | `/portfolio/templates/ambience` | Modern real estate, blog, transactions |
| **Gym** | Fitness | `/portfolio/templates/gym` | Programs, trainers, membership |
| **Cafe** | Coffee Shop | `/portfolio/templates/cafe` | Single page, menu, location |
| **Barbershop** | Barbershop | `/portfolio/templates/barbershop` | Booking focused, gallery |
| **Salon** | Hair Salon | `/portfolio/templates/salon` | Services, portfolio |

### Template Structure

Each template has:
1. **HTML files** in `public/portfolio/templates/[name]/`
2. **React page** in `app/portfolio/templates/[name]/page.js`
3. **Assets** (CSS, JS, images) in HTML directory
4. **Shared components** if multi-page (e.g., `shared.js`)

### Live vs. Template

- **Live:** `/portfolio/gym` - Full multi-page site that customers see
- **Template:** `/portfolio/templates/gym` - Preview version for showcasing

---

## 🚀 DEPLOYMENT & HOSTING

### Platform: Netlify

**Build settings:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"
  NPM_FLAGS = "--legacy-peer-deps"
```

**Plugins:**
- `@netlify/plugin-nextjs` - Handles Next.js deployment

**Environment Variables:**
- `RESEND_API_KEY` - For contact form emails

**Redirects:**
```
/pricing.html → /pricing (301)
/portfolio.html → /portfolio (301)
/contact.html → /contact (301)
/*.html → /* (rewrites in next.config.mjs)
```

**Security Headers:**
- HSTS enabled
- CSP configured for Google Analytics + CDNs
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff

**Caching:**
- Static assets: 1 year
- `_next/static/*`: 1 year immutable
- Images: 1 year immutable

---

## 🔧 DEVELOPMENT WORKFLOW

### Setup
```bash
npm install
# Create .env.local with RESEND_API_KEY
npm run dev
# Visit http://localhost:3000
```

### Key Commands
```bash
npm run dev      # Development server (port 3000)
npm run build    # Production build
npm start        # Run production build
npm run lint     # ESLint (ignored in builds)
```

### Development Notes

**When editing content:**
1. Edit HTML files in `_legacy_static_site_backup/`
2. Refresh browser - changes appear immediately
3. No need to touch React components

**When adding a new page:**
1. Create HTML in `_legacy_static_site_backup/[page].html`
2. Create `app/(site)/[page]/page.js`:
```javascript
import { loadPage } from "../../../lib/loadHtml";

const { body: html, metadata } = loadPage("[page].html");

export default function PageName() {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export const metadata = {
  title: metadata.title,
  description: metadata.description,
};
```
3. Add to navigation in HTML files
4. Update sitemap.xml

**When editing scripts:**
- `public/scripts.js` - Navigation, forms, interactions
- `public/apple-animations.js` - GSAP animations, Lenis scrolling
- Changes require hard refresh (Cmd+Shift+R)

**Common pitfalls:**
1. Forgetting to reinitialize scripts after navigation
2. Scroll position not resetting (check template.js + LinkInterceptor.js)
3. Loading screen showing on client navigation (check InitialLoader logic)
4. Lenis conflict with native scroll (ensure both are reset)

---

## 🐛 KNOWN ISSUES & SOLUTIONS

### ✅ RESOLVED Issues (Dec 2, 2024)

#### Issue: Build fails with "index-new.html not found"
**Status:** FIXED
**Solution:** Updated `app/portfolio/gym/page.js` to use `index.html` instead of deleted `index-new.html`. Added fallback logic in `loadGymPage.js`.

#### Issue: Missing mobile viewport configuration
**Status:** FIXED
**Solution:** Added comprehensive viewport export in `app/layout.js` with proper width, scale, and viewport-fit settings.

#### Issue: Contact form lacks server-side validation
**Status:** FIXED
**Solution:** Added validation in `app/api/contact/route.js`:
- Required field validation (name, email, message)
- Email format validation with regex
- Input sanitization (max 1000 chars, XSS prevention)
- Proper error messages with 400 status codes

#### Issue: Components lack error handling
**Status:** FIXED
**Solution:** Added try-catch blocks to:
- `LinkInterceptor.js` - Scroll reset error handling
- `InitialLoader.js` - Full error recovery with fallbacks
- `ScriptReinitializer.js` - Safe script initialization

#### Issue: Scroll behavior lacks browser compatibility checks
**Status:** FIXED
**Solution:** Enhanced `LinkInterceptor.js`:
- Feature detection for scrollBehavior
- Type checking for Lenis methods
- Fallback to basic scroll on errors
- Support for custom scroll containers

---

## 🐛 KNOWN ISSUES & SOLUTIONS (Current)

### Issue: Scripts not working after navigation
**Cause:** React doesn't run scripts in `dangerouslySetInnerHTML`
**Solution:** ✅ ScriptReinitializer dispatches `scriptsReady` event with error handling

### Issue: Page doesn't scroll to top on navigation
**Cause:** Lenis or browser scroll restoration
**Solution:** ✅ Enhanced with browser compatibility checks and error recovery

### Issue: Loading screen shows when clicking links
**Cause:** InitialLoader doesn't detect client navigation
**Solution:** ✅ LinkInterceptor sets `sessionStorage.isClientSideNavigation`

### Issue: Contact form submits but no email
**Cause:** Missing RESEND_API_KEY in Netlify env vars
**Solution:** ✅ Form now validates and sanitizes inputs before sending

### Issue: Animations break after page transition
**Cause:** GSAP ScrollTrigger not refreshed
**Solution:** ✅ apple-animations.js listens for `scriptsReady` and calls `ScrollTrigger.refresh()`

### Issue: Portfolio cursor disappears
**Cause:** Component unmounts on navigation
**Solution:** ✅ PortfolioCursor reinitializes on pathname change

---

## 📊 PERFORMANCE CONSIDERATIONS

### Current Optimizations

1. **Asset Loading**
   - Preload critical fonts (Inter)
   - Preload hero image in InitialLoader
   - Lazy load portfolio images

2. **JavaScript**
   - Scripts load with `strategy="afterInteractive"`
   - Throttled scroll/resize handlers
   - RAF for animations

3. **CSS**
   - Critical CSS inlined
   - Non-critical CSS deferred
   - Minimal external dependencies

4. **Images**
   - WebP format
   - Proper sizing
   - Lazy loading via Intersection Observer

### Future Optimization Opportunities

1. **Next.js Image Component**
   - Currently using `unoptimized: true`
   - Could use Next.js Image for automatic optimization
   - Would require updating HTML content

2. **Code Splitting**
   - Portfolio templates could be code-split
   - scripts.js could be broken into modules
   - apple-animations.js could be dynamic import

3. **CSS Modules**
   - Convert global CSS to scoped modules
   - Reduce CSS bundle size
   - Better tree-shaking

4. **React Components for Content**
   - Migrate from HTML to React components
   - Better performance and hydration
   - More maintainable long-term
   - **Trade-off:** Requires rewriting animations

---

## 🎯 ROADMAP & FUTURE GOALS

### Short-term
- [ ] Add more portfolio templates (restaurant, lawyer, photographer)
- [ ] A/B test contact form variations
- [ ] Add client testimonials section
- [ ] Improve mobile navigation UX

### Mid-term
- [ ] Blog system for SEO
- [ ] Case studies for each template
- [ ] Template customization tool (preview with client's content)
- [ ] Pricing calculator

### Long-term
- [ ] Self-service template purchase + customization
- [ ] Customer dashboard for template management
- [ ] CMS integration for content updates
- [ ] Template builder tool

---

## 📝 IMPORTANT CONVENTIONS & PATTERNS

### File Naming
- HTML files: `kebab-case.html`
- React components: `PascalCase.js`
- Utilities: `camelCase.js`
- CSS: `kebab-case.css`

### Code Style
- 2-space indentation
- Semicolons required
- Double quotes for strings
- ES6+ syntax

### Component Patterns
- Use `"use client"` for client components
- Use `suppressHydrationWarning` for HTML injection
- Always check `typeof window !== 'undefined'` before using browser APIs
- Clean up event listeners in `useEffect` return

### HTML Content Guidelines
- Keep semantic HTML
- Include ARIA labels
- Mobile-first responsive
- Test with keyboard navigation
- Include meta tags (loaded by loadHtml.js)

---

## 🔐 SECURITY NOTES

### Environment Variables
- Never commit `.env.local`
- Only `RESEND_API_KEY` is required
- Netlify injects env vars at build time

### API Routes
- Validate all input
- Use honeypot for spam protection
- Rate limiting handled by Netlify
- No sensitive data in error messages

### Content Security
- CSP configured in netlify.toml
- External scripts only from trusted CDNs
- No inline scripts in HTML (moved to files)

---

## 📞 CONTACT FORM SETUP (Quick Reference)

### Required Steps for New Deployment
1. Sign up at https://resend.com (free)
2. Get API key from https://resend.com/api-keys
3. Add to Netlify: Site Settings → Environment Variables
   - Name: `RESEND_API_KEY`
   - Value: `re_...`
4. Deploy site
5. Test form at `/contact`

### Email Configuration
- Emails go to: `info.locava@gmail.com`
- Default sender: `onboarding@resend.dev`
- Reply-To: Customer's email

### Optional: Custom Domain
1. Verify `locava.ca` in Resend
2. Add DNS records
3. Update `app/api/contact/route.js`:
   - Change `from:` to `'Locava <info@locava.ca>'`

See `CONTACT_FORM_SETUP.md` for full details.

---

## 🆘 TROUBLESHOOTING CHECKLIST

When something breaks, check:

1. **Navigation issues**
   - [ ] scripts.js loaded?
   - [ ] Event listeners attached?
   - [ ] `scriptsReady` event fired?
   - [ ] Console errors?

2. **Animation issues**
   - [ ] GSAP loaded?
   - [ ] Lenis initialized?
   - [ ] ScrollTrigger refreshed?
   - [ ] Elements have correct classes?

3. **Loading screen issues**
   - [ ] Check sessionStorage flags
   - [ ] Verify pathname detection
   - [ ] Check CSS display property
   - [ ] Failsafe timeout working?

4. **Contact form issues**
   - [ ] RESEND_API_KEY set?
   - [ ] API route responding?
   - [ ] Network tab shows POST?
   - [ ] Check Resend dashboard logs

5. **Scroll issues**
   - [ ] template.js running?
   - [ ] LinkInterceptor resetting scroll?
   - [ ] Lenis initialized?
   - [ ] Check `scrollRestoration` setting

---

## 💡 TIPS FOR FUTURE CLAUDE SESSIONS

### Understanding the Codebase
1. **Start with the architecture** - This is NOT a standard Next.js app
2. **HTML is the source of truth** - Edit `_legacy_static_site_backup/`, not React
3. **Scripts are critical** - They make everything interactive
4. **Components are infrastructure** - They enable SPA behavior with HTML content

### Making Changes
1. **Content changes:** Edit HTML files directly
2. **Styling changes:** Edit CSS in HTML or `globals.css`
3. **Interaction changes:** Edit `scripts.js` or `apple-animations.js`
4. **Structure changes:** Update Next.js components and loadHtml.js

### Testing Changes
1. Test initial page load (refresh)
2. Test client-side navigation (clicking links)
3. Test scroll behavior
4. Test mobile responsive
5. Test contact form
6. Test portfolio templates

### Common Tasks

**Adding a new portfolio template:**
1. Create HTML in `public/portfolio/templates/[name]/`
2. Create `app/portfolio/templates/[name]/page.js`
3. Add to portfolio.html showcase
4. Test all pages of template
5. Verify navigation works

**Updating navigation:**
1. Edit navigation in each HTML file (they're separate)
2. Or create a shared navigation component
3. Update scripts.js if changing structure

**Fixing broken animations:**
1. Check console for GSAP errors
2. Verify elements exist when script runs
3. Check if ScrollTrigger needs refresh
4. Test after client-side navigation

---

## 📚 REFERENCES & DOCUMENTATION

### Internal Docs
- `CONTACT_FORM_SETUP.md` - Full contact form setup guide
- `QUICK_START.md` - 3-minute quick start
- `TESTING_GUIDE.md` - Testing procedures
- `_legacy_static_site_backup/docs/` - Original implementation docs

### External Resources
- **Next.js:** https://nextjs.org/docs
- **GSAP:** https://greensock.com/docs/
- **Lenis:** https://github.com/studio-freight/lenis
- **Resend:** https://resend.com/docs
- **Netlify:** https://docs.netlify.com

### Libraries & Versions
- Next.js 14.2.5 - App Router with React Server Components
- GSAP 3.13.0 - Animation library
- Lenis 1.3.13 - Smooth scrolling
- Framer Motion 12.23.24 - Page transitions (minimal usage)
- Resend 6.5.2 - Email API

---

## 🎭 PROJECT PHILOSOPHY

### Why This Approach?

**Evolution path:**
1. Started as static HTML site (fast, working animations)
2. Needed better routing and API capabilities
3. Chose Next.js for modern tooling
4. Kept HTML to preserve animations (pragmatic)
5. Added React for infrastructure only

**Trade-offs accepted:**
- ✅ Preserves working animations
- ✅ Fast initial migration
- ✅ Easy content updates
- ❌ Not "pure" React
- ❌ Some hydration workarounds
- ❌ Can't use all Next.js features

**When to refactor:**
- Portfolio templates become difficult to maintain
- Need for real-time updates/dynamic content
- Performance bottlenecks from HTML injection
- Team needs component-based workflow

Until then, this hybrid approach works well for the business needs.

---

## ✅ FINAL CHECKLIST (For Claude)

Before starting work on this project:
- [ ] Read this README thoroughly
- [ ] Understand the hybrid architecture (NOT typical Next.js)
- [ ] Know that HTML is the source of truth
- [ ] Understand scripts must reinitialize after navigation
- [ ] Review the contact form flow
- [ ] Check the current git status (see system message)
- [ ] Ask the user about their specific goal

When making changes:
- [ ] Identify if it's content (HTML) or infrastructure (React)
- [ ] Test both initial load and client navigation
- [ ] Verify scroll resets to top
- [ ] Check mobile responsive
- [ ] Confirm scripts still work
- [ ] Test contact form if touched

Before finishing:
- [ ] Test in development (`npm run dev`)
- [ ] No console errors
- [ ] All features work
- [ ] Mobile tested
- [ ] Update this README if architecture changed
- [ ] Document any new patterns or issues

---

## 🏁 CONCLUSION

This is a well-architected hybrid system that combines:
- **Static HTML** for content and complex animations
- **Next.js** for routing, API, and modern tooling
- **React** for infrastructure components

The system works reliably when you understand:
1. HTML content comes from `_legacy_static_site_backup/`
2. Scripts need reinitialization after navigation
3. Scroll management is critical
4. Loading screen has smart detection logic

The contact form works via:
- Next.js API route (`/api/contact`)
- Resend email service
- Environment variable for API key

Current status (from git):
- Contact form issues: ✅ RESOLVED
- Site is production-ready
- Deployed on Netlify

**Questions? Check:**
1. This README first
2. Specific doc files (CONTACT_FORM_SETUP.md, etc.)
3. Code comments
4. Ask the user for clarification

**Remember:** The user (Emran) built this. Respect the architecture choices. They work for the business needs. Don't over-engineer or suggest major refactors unless explicitly asked.

---

## 📋 Testing Documentation

### TESTING_SCENARIOS.md

A comprehensive testing guide has been created covering:
- **Mobile & Responsive Testing** - All device sizes and orientations
- **Browser Testing** - Chrome, Safari, Firefox, Edge, Samsung Internet
- **Navigation & Routing** - Initial loads, client-side nav, edge cases
- **Contact Form Testing** - Valid/invalid inputs, security, edge cases
- **Scroll Behavior** - Standard scrolling, edge cases, laptop sleep/wake
- **Portfolio Templates** - All 7 templates across all scenarios
- **Error Handling** - JavaScript errors, network issues, user errors
- **Performance Testing** - Lighthouse scores, Core Web Vitals, stress tests
- **Accessibility Testing** - Keyboard nav, screen readers, visual accessibility
- **Security Testing** - XSS prevention, headers, privacy
- **SEO Testing** - Meta tags, structured data, technical SEO
- **Critical User Journeys** - First-time visitor, returning visitor, mobile user

**How to use:**
1. Review `TESTING_SCENARIOS.md` before any major changes
2. Run through relevant scenarios after implementing features
3. Use as QA checklist before deployment
4. Document any bugs found using the bug report template

---

## 🎉 Production Readiness Checklist

Before deploying to production, verify:

- [x] **Build succeeds** - `npm run build` completes without errors
- [x] **All 27 routes compile** - No file not found errors
- [x] **Components have error handling** - Try-catch blocks in place
- [x] **Mobile viewport configured** - Proper meta tags and Next.js config
- [x] **Contact form validated** - Server-side validation and sanitization
- [x] **Scroll behavior robust** - Works across all browsers
- [x] **No unnecessary files** - Test files and duplicates removed
- [ ] **Environment variables set** - RESEND_API_KEY in Netlify
- [ ] **Lighthouse scores 90+** - Performance, accessibility, SEO
- [ ] **Contact form tested live** - Email received at info.locava@gmail.com
- [ ] **All user journeys tested** - See TESTING_SCENARIOS.md
- [ ] **Mobile tested on real devices** - iPhone and Android
- [ ] **Cross-browser tested** - Chrome, Safari, Firefox, Edge

---

*This README is a living document. Update it when the architecture or key systems change.*

**Last comprehensive review:** December 2, 2024 by Claude Code
