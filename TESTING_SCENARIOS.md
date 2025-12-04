# Comprehensive Testing Scenarios

> **Purpose:** Ensure the Locava website works flawlessly in all scenarios and edge cases
> **Last Updated:** December 2, 2024

---

## 📱 Mobile & Responsive Testing

### Mobile Devices (Portrait & Landscape)

**Test on:**
- [ ] iPhone SE (375x667) - Smallest modern mobile
- [ ] iPhone 12/13/14 (390x844) - Standard iPhone
- [ ] iPhone 14 Pro Max (430x932) - Largest iPhone
- [ ] Samsung Galaxy S21 (360x800) - Android
- [ ] iPad Mini (768x1024) - Small tablet
- [ ] iPad Pro (1024x1366) - Large tablet

**Scenarios:**
1. **Navigation Menu**
   - [ ] Hamburger menu opens smoothly
   - [ ] Menu overlay covers entire screen
   - [ ] Links are tap-friendly (minimum 44x44px)
   - [ ] Menu closes on link click
   - [ ] Menu closes on overlay tap
   - [ ] Body scroll locked when menu open
   - [ ] No horizontal scroll at any width

2. **Touch Interactions**
   - [ ] All buttons respond to touch without delay
   - [ ] No accidental double-taps
   - [ ] Swipe to scroll works smoothly
   - [ ] Pinch-to-zoom enabled (userScalable: true)
   - [ ] Touch highlights disabled on links/buttons
   - [ ] Form inputs focus properly on tap

3. **Text & Typography**
   - [ ] All text readable without zooming
   - [ ] Headings scale properly (clamp values)
   - [ ] No text overflow or cutoff
   - [ ] Line lengths comfortable (45-75 characters)
   - [ ] Contrast ratios meet WCAG AA standards

4. **Images & Media**
   - [ ] All images load and display correctly
   - [ ] Images scale responsively
   - [ ] No layout shift during image load
   - [ ] Hero images visible and not cropped badly
   - [ ] Portfolio images maintain aspect ratio

5. **Forms (Contact Page)**
   - [ ] All fields accessible and tappable
   - [ ] Keyboard doesn't obscure inputs
   - [ ] Submit button always visible
   - [ ] Success/error messages displayed properly
   - [ ] Form resets correctly after submission

---

## 🖥️ Desktop Testing

### Screen Sizes
- [ ] 1920x1080 (Full HD - most common)
- [ ] 1366x768 (Laptop standard)
- [ ] 2560x1440 (2K)
- [ ] 3840x2160 (4K)
- [ ] Ultrawide (3440x1440)

**Scenarios:**
1. **Navigation**
   - [ ] Horizontal navigation displays correctly
   - [ ] Active page highlighted
   - [ ] Hover states smooth and visible
   - [ ] Dropdown menus (if any) work
   - [ ] Logo clickable and returns to home

2. **Animations**
   - [ ] Apple-style scroll animations trigger at right time
   - [ ] Cards fade in as they enter viewport
   - [ ] Smooth scrolling (Lenis) works
   - [ ] No janky animations or layout shifts
   - [ ] Animations respect prefers-reduced-motion

3. **Performance**
   - [ ] Page load under 3 seconds
   - [ ] Scroll performance 60fps
   - [ ] No memory leaks during navigation
   - [ ] Images lazy load appropriately

---

## 🌐 Browser Testing

### Required Browsers (Latest Versions)
- [ ] **Chrome** (Desktop & Mobile)
- [ ] **Safari** (Desktop & iOS)
- [ ] **Firefox** (Desktop & Mobile)
- [ ] **Edge** (Desktop)
- [ ] **Samsung Internet** (Mobile)

### Legacy Support
- [ ] Safari 14+ (iOS 14+)
- [ ] Chrome 90+ (Android 10+)
- [ ] Firefox 88+

**Test in Each Browser:**
1. **Core Functionality**
   - [ ] All pages load correctly
   - [ ] Navigation works
   - [ ] Forms submit successfully
   - [ ] Animations play smoothly
   - [ ] No console errors

2. **CSS Features**
   - [ ] Grid layouts work
   - [ ] Flexbox layouts work
   - [ ] Custom properties (CSS variables) work
   - [ ] clamp() for responsive font sizing works
   - [ ] backdrop-filter effects work (or graceful fallback)

3. **JavaScript Features**
   - [ ] Intersection Observer API works
   - [ ] Smooth scroll behavior works
   - [ ] sessionStorage/localStorage work
   - [ ] Fetch API works
   - [ ] ES6+ features work (or transpiled)

---

## 🔄 Navigation & Routing Testing

### Initial Page Load
- [ ] **Direct URL entry** (type URL in browser)
  - [ ] Loading screen shows
  - [ ] Multilingual "Hello" animation plays
  - [ ] Hero image preloads
  - [ ] Page content appears after animation
  - [ ] Scroll position at top

- [ ] **Bookmark/Favorite** (click saved bookmark)
  - [ ] Same as direct URL entry
  - [ ] Loading screen shows
  - [ ] Animation plays

- [ ] **External Link** (click from Google, social media, etc.)
  - [ ] Loading screen shows
  - [ ] Full animation sequence
  - [ ] Google Analytics tracks referrer

### Client-Side Navigation
- [ ] **Link Click** (click navigation link)
  - [ ] NO loading screen
  - [ ] Instant navigation
  - [ ] Scroll resets to top
  - [ ] Content updates immediately
  - [ ] URL updates in address bar

- [ ] **Browser Back Button**
  - [ ] Returns to previous page
  - [ ] NO loading screen
  - [ ] Scroll at top
  - [ ] Page state correct

- [ ] **Browser Forward Button**
  - [ ] Goes to next page
  - [ ] NO loading screen
  - [ ] Scroll at top

### Special Cases
- [ ] **Portfolio Template Pages** (`/portfolio/templates/*`)
  - [ ] Loading screen NEVER shows
  - [ ] Instant load always
  - [ ] Scripts initialize correctly

- [ ] **Same Page Link** (clicking current page link)
  - [ ] Scroll resets to top
  - [ ] No navigation
  - [ ] No flash or reload

- [ ] **Hash Links** (`#section`)
  - [ ] Smooth scroll to section
  - [ ] NO navigation interception
  - [ ] Offset for fixed header

- [ ] **External Links**
  - [ ] Open in new tab
  - [ ] NOT intercepted
  - [ ] rel="noopener noreferrer" present

---

## 📝 Contact Form Testing

### Valid Submissions
- [ ] **All required fields filled**
  - [ ] Name, Email, Message present
  - [ ] Email formatted correctly
  - [ ] Submit succeeds
  - [ ] Success message displays
  - [ ] Form hides after success
  - [ ] Email sent to info.locava@gmail.com
  - [ ] Reply-to set to customer email

- [ ] **With optional fields**
  - [ ] Phone number included
  - [ ] Company name included
  - [ ] Budget selected
  - [ ] All data in email

### Invalid Submissions
- [ ] **Missing name**
  - [ ] Error message: "Name is required"
  - [ ] Form not submitted
  - [ ] User stays on form

- [ ] **Missing email**
  - [ ] Error message: "Email is required"
  - [ ] Form not submitted

- [ ] **Invalid email format**
  - [ ] Error message: "Please enter a valid email address"
  - [ ] Form not submitted
  - [ ] Examples tested: "test", "test@", "@test.com", "test @test.com"

- [ ] **Missing message**
  - [ ] Error message: "Message is required"
  - [ ] Form not submitted

### Security & Spam Protection
- [ ] **Honeypot field filled (bot)**
  - [ ] Pretends to succeed (fools bots)
  - [ ] No email actually sent
  - [ ] Bot doesn't know it failed

- [ ] **XSS attempt in message**
  - [ ] `<script>alert('xss')</script>` in message
  - [ ] Sanitized to plain text
  - [ ] No script execution
  - [ ] Message truncated to 1000 chars

- [ ] **SQL injection attempt**
  - [ ] `'; DROP TABLE users; --` in name
  - [ ] Treated as plain text
  - [ ] No database errors (no SQL database)

### Edge Cases
- [ ] **Very long inputs** (1000+ characters)
  - [ ] Truncated to 1000 characters
  - [ ] No overflow
  - [ ] Submission succeeds

- [ ] **Special characters**
  - [ ] Emojis in name/message
  - [ ] Accented characters (café, resumé)
  - [ ] Symbols (!@#$%^&*)
  - [ ] All handled correctly

- [ ] **Rapid submissions**
  - [ ] Submit button disabled after first click
  - [ ] No double submissions
  - [ ] Prevents spam

- [ ] **Network failure**
  - [ ] Timeout after 30 seconds
  - [ ] Error message shown
  - [ ] Form data preserved
  - [ ] User can retry

- [ ] **Form reset**
  - [ ] Click "Reset Form" button (if exists)
  - [ ] All fields cleared
  - [ ] Dropdowns reset to default
  - [ ] Form visible again

---

## 🔍 Scroll Behavior Testing

### Standard Scrolling
- [ ] **Smooth scroll enabled**
  - [ ] Lenis initialized correctly
  - [ ] Momentum scrolling works
  - [ ] No jank or stuttering
  - [ ] Works with mouse wheel
  - [ ] Works with trackpad
  - [ ] Works with touch drag

- [ ] **Scroll to top on navigation**
  - [ ] Always starts at top of page
  - [ ] No flash of old position
  - [ ] Works on all routes

### Edge Cases
- [ ] **Middle of page → navigate → back**
  - [ ] Scroll at top on navigate
  - [ ] Scroll at top when going back
  - [ ] No position restoration

- [ ] **Laptop sleep/wake**
  - [ ] Close laptop lid while page open
  - [ ] Wait 5 minutes
  - [ ] Open laptop
  - [ ] Smooth scroll still works
  - [ ] Lenis still active
  - [ ] Animations still trigger

- [ ] **Tab switch during scroll**
  - [ ] Scroll down halfway
  - [ ] Switch to another tab
  - [ ] Switch back
  - [ ] Scrolling still smooth
  - [ ] Position maintained

- [ ] **Browser zoom**
  - [ ] Zoom to 200%
  - [ ] Scroll works correctly
  - [ ] Layout doesn't break
  - [ ] Animations still trigger

- [ ] **Keyboard navigation**
  - [ ] Spacebar scrolls down
  - [ ] Shift+Spacebar scrolls up
  - [ ] Arrow keys work
  - [ ] Home key goes to top
  - [ ] End key goes to bottom

---

## 🎨 Portfolio Templates Testing

### All Templates
- [ ] **Barbershop** (`/portfolio/templates/barbershop`)
- [ ] **Cafe** (`/portfolio/templates/cafe`)
- [ ] **Gym** (`/portfolio/templates/gym`)
- [ ] **Salon** (`/portfolio/templates/salon`)
- [ ] **Haven Realty** (`/portfolio/templates/haven-realty`)
  - [ ] Home page
  - [ ] About page
  - [ ] Contact page
  - [ ] Properties page
  - [ ] Services page

### For Each Template
1. **Loading**
   - [ ] NO initial loading screen
   - [ ] Loads instantly
   - [ ] All assets load correctly

2. **Navigation**
   - [ ] Internal template links work
   - [ ] Back to main site works
   - [ ] Smooth transitions

3. **Mobile Responsiveness**
   - [ ] Looks professional on phone
   - [ ] Navigation works on mobile
   - [ ] Images scale properly
   - [ ] Text readable without zoom

4. **Animations**
   - [ ] Scroll animations work
   - [ ] Hover effects work
   - [ ] No performance issues

5. **Content**
   - [ ] All text visible
   - [ ] All images load
   - [ ] No broken links
   - [ ] Forms work (if present)

---

## 🚨 Error Handling & Edge Cases

### JavaScript Errors
- [ ] **Lenis fails to initialize**
  - [ ] Falls back to native smooth scroll
  - [ ] Warning logged to console
  - [ ] Page still usable

- [ ] **GSAP fails to load**
  - [ ] Animations disabled gracefully
  - [ ] Content still visible
  - [ ] No layout breaks

- [ ] **scripts.js fails**
  - [ ] Navigation still works (basic HTML links)
  - [ ] Forms still submit
  - [ ] ErrorBoundary catches errors

### Network Issues
- [ ] **Slow 3G connection**
  - [ ] Loading screen shows longer
  - [ ] Timeout after 3.8 seconds
  - [ ] Content loads progressively
  - [ ] No infinite loading

- [ ] **Offline mode**
  - [ ] Service worker caches pages (if implemented)
  - [ ] Offline message shown
  - [ ] Form submission fails gracefully

- [ ] **CDN failure** (Google Fonts, etc.)
  - [ ] Fallback to system fonts
  - [ ] Layout doesn't break
  - [ ] Warning in console only

### User Errors
- [ ] **JavaScript disabled**
  - [ ] Basic navigation works
  - [ ] Content visible
  - [ ] Forms submit (without validation)
  - [ ] No loading screen

- [ ] **Ad blockers**
  - [ ] Site functions normally
  - [ ] Google Analytics blocked (expected)
  - [ ] No console errors
  - [ ] No missing content

- [ ] **Old browser** (IE11 - if supported)
  - [ ] Graceful degradation
  - [ ] Basic functionality works
  - [ ] Warning message (optional)

### Visual Errors
- [ ] **Image 404**
  - [ ] Alt text displayed
  - [ ] Layout doesn't break
  - [ ] Logged to console

- [ ] **Broken CSS**
  - [ ] Content still accessible
  - [ ] Semantic HTML readable
  - [ ] No white screen of death

- [ ] **Font loading failure**
  - [ ] System font fallback
  - [ ] Text still readable
  - [ ] Layout intact

---

## ⚡ Performance Testing

### Metrics to Check
- [ ] **Lighthouse Scores** (aim for 90+)
  - [ ] Performance: 90+
  - [ ] Accessibility: 95+
  - [ ] Best Practices: 95+
  - [ ] SEO: 100

- [ ] **Core Web Vitals**
  - [ ] LCP (Largest Contentful Paint): < 2.5s
  - [ ] FID (First Input Delay): < 100ms
  - [ ] CLS (Cumulative Layout Shift): < 0.1

- [ ] **Load Times**
  - [ ] First Contentful Paint: < 1.5s
  - [ ] Time to Interactive: < 3.5s
  - [ ] Total page size: < 2MB

### Performance Scenarios
- [ ] **First visit** (no cache)
  - [ ] Load time acceptable
  - [ ] Loading screen shown
  - [ ] Progressive enhancement

- [ ] **Return visit** (with cache)
  - [ ] Instant load
  - [ ] No loading screen
  - [ ] Assets from cache

- [ ] **Navigation** (SPA routing)
  - [ ] Instant transition
  - [ ] No flicker
  - [ ] Smooth scroll reset

### Stress Tests
- [ ] **Rapid navigation** (click links fast)
  - [ ] No crashes
  - [ ] No memory leaks
  - [ ] Smooth transitions

- [ ] **Long session** (keep site open 30+ minutes)
  - [ ] No memory leaks
  - [ ] Animations still smooth
  - [ ] Forms still work

- [ ] **Many tabs** (open 10+ site tabs)
  - [ ] Each tab works independently
  - [ ] No cross-tab interference
  - [ ] sessionStorage isolated

---

## ♿ Accessibility Testing

### Keyboard Navigation
- [ ] **Tab key**
  - [ ] Focus visible on all interactive elements
  - [ ] Logical tab order
  - [ ] No focus traps (except modal)
  - [ ] Skip to content link (optional)

- [ ] **Enter/Space keys**
  - [ ] Activates buttons
  - [ ] Submits forms
  - [ ] Opens links

- [ ] **Escape key**
  - [ ] Closes modal/menu
  - [ ] Returns focus to trigger

### Screen Reader Testing
- [ ] **NVDA (Windows)** or **VoiceOver (Mac)**
  - [ ] All content announced
  - [ ] Headings navigable (H1-H6)
  - [ ] Landmarks present (nav, main, footer)
  - [ ] Alt text on images
  - [ ] Form labels present
  - [ ] Error messages announced
  - [ ] Loading states announced

### Visual Accessibility
- [ ] **Color contrast**
  - [ ] Text: 4.5:1 minimum
  - [ ] Large text: 3:1 minimum
  - [ ] Interactive elements: 3:1 minimum

- [ ] **Text size**
  - [ ] Zoom to 200% without horizontal scroll
  - [ ] Text still readable
  - [ ] Layout doesn't break

- [ ] **Motion**
  - [ ] prefers-reduced-motion respected
  - [ ] Animations disabled when requested
  - [ ] Content still accessible

---

## 🔐 Security Testing

### Input Validation
- [ ] **XSS prevention**
  - [ ] All inputs sanitized
  - [ ] No script execution from user input
  - [ ] Tested in all form fields

- [ ] **SQL injection** (not applicable - no SQL)
  - [ ] N/A - using Resend API only

- [ ] **CSRF protection**
  - [ ] Honeypot field prevents bots
  - [ ] Forms use POST method
  - [ ] Origin validation (Netlify)

### Headers
- [ ] **Security headers present** (check in Network tab)
  - [ ] X-Content-Type-Options: nosniff
  - [ ] X-Frame-Options: DENY
  - [ ] Strict-Transport-Security (HSTS)
  - [ ] Content-Security-Policy configured
  - [ ] Referrer-Policy set

### Privacy
- [ ] **Google Analytics**
  - [ ] User consent handled
  - [ ] IP anonymization enabled
  - [ ] Privacy policy linked

- [ ] **Form data**
  - [ ] Sent over HTTPS only
  - [ ] Not logged in client console
  - [ ] Not stored in localStorage

---

## 📊 SEO Testing

### On-Page SEO
- [ ] **Meta tags present** (all pages)
  - [ ] `<title>` tag unique per page
  - [ ] Meta description (150-160 chars)
  - [ ] Canonical URL
  - [ ] Open Graph tags
  - [ ] Twitter Card tags

- [ ] **Structured data**
  - [ ] Schema.org markup (LocalBusiness)
  - [ ] Valid JSON-LD
  - [ ] Tested with Google Rich Results Test

- [ ] **Sitemap**
  - [ ] sitemap.xml present at root
  - [ ] All pages included
  - [ ] Valid XML format
  - [ ] Submitted to Google Search Console

### Technical SEO
- [ ] **robots.txt**
  - [ ] Present at root
  - [ ] Allows crawling
  - [ ] Portfolio templates set to noindex

- [ ] **URLs**
  - [ ] Clean, descriptive URLs
  - [ ] No .html extensions in URLs
  - [ ] Redirects for legacy URLs (301)
  - [ ] No broken links (404s)

- [ ] **Performance**
  - [ ] Mobile-friendly (Google Mobile-Friendly Test)
  - [ ] Fast load times
  - [ ] Core Web Vitals passing

---

## ✅ Deployment Testing

### Pre-Deployment Checklist
- [ ] **Build succeeds**
  - [ ] `npm run build` completes
  - [ ] No TypeScript errors
  - [ ] No ESLint errors (if enabled)

- [ ] **Environment variables**
  - [ ] RESEND_API_KEY set in Netlify
  - [ ] All required vars present

- [ ] **Assets**
  - [ ] All images present in /public
  - [ ] Favicon files present
  - [ ] site.webmanifest valid

### Post-Deployment Checks
- [ ] **Live site loads**
  - [ ] https://www.locava.ca works
  - [ ] SSL certificate valid
  - [ ] No mixed content warnings

- [ ] **Contact form works**
  - [ ] Test submission sends email
  - [ ] Check info.locava@gmail.com
  - [ ] Reply-to works

- [ ] **All pages accessible**
  - [ ] Check every route manually
  - [ ] No 404 errors
  - [ ] No 500 errors

- [ ] **Netlify functions**
  - [ ] /api/contact endpoint works
  - [ ] Check function logs
  - [ ] No errors

---

## 🎯 Critical User Journeys

### Journey 1: First-Time Visitor → Contact
1. [ ] User arrives from Google search
2. [ ] Loading screen shows (good UX)
3. [ ] User reads homepage
4. [ ] User clicks "Our Work" in nav
5. [ ] Portfolio page loads (no loading screen)
6. [ ] User clicks template to preview
7. [ ] Template loads instantly
8. [ ] User impressed, clicks "Contact"
9. [ ] Contact page loads
10. [ ] User fills form and submits
11. [ ] Success message shows
12. [ ] Email received at info.locava@gmail.com

### Journey 2: Returning Visitor → Portfolio
1. [ ] User bookmarks site, returns later
2. [ ] Loading screen shows (first visit behavior)
3. [ ] User navigates to Portfolio
4. [ ] Client-side navigation (instant)
5. [ ] User explores templates
6. [ ] All templates work perfectly
7. [ ] User navigates back home
8. [ ] Smooth experience throughout

### Journey 3: Mobile User → Quick Browse
1. [ ] User clicks link from Instagram
2. [ ] Site loads fast on mobile
3. [ ] User scrolls homepage
4. [ ] Animations smooth (or disabled on mobile)
5. [ ] User taps hamburger menu
6. [ ] Menu opens smoothly
7. [ ] User taps "Pricing"
8. [ ] Page loads, menu closes
9. [ ] Content readable on small screen
10. [ ] User satisfied with experience

---

## 🔄 Regression Testing

**Run these tests after every significant change:**

### Quick Smoke Test (5 minutes)
- [ ] Homepage loads
- [ ] Navigation works
- [ ] Contact form submits
- [ ] Build succeeds
- [ ] No console errors

### Full Regression (30 minutes)
- [ ] All critical user journeys
- [ ] Contact form all scenarios
- [ ] Navigation all scenarios
- [ ] Mobile responsive check
- [ ] Performance check

---

## 📝 Bug Report Template

When you find a bug, document it:

```markdown
## Bug: [Short Description]

**Severity:** Critical / High / Medium / Low
**Browser:** Chrome 120 / Safari 17 / etc.
**Device:** Desktop / iPhone 14 / etc.

**Steps to Reproduce:**
1. Go to [page]
2. Click [element]
3. Observe [issue]

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[Attach if relevant]

**Console Errors:**
```
[Paste any errors]
```

**Additional Context:**
[Any other relevant info]
```

---

## 🎉 Success Criteria

The website is production-ready when:

- [ ] All critical user journeys work perfectly
- [ ] No console errors in production
- [ ] Lighthouse scores 90+ across the board
- [ ] Contact form sends emails successfully
- [ ] Mobile experience is professional and smooth
- [ ] Works in all major browsers (Chrome, Safari, Firefox, Edge)
- [ ] Loading times acceptable (< 3 seconds)
- [ ] Accessibility standards met (WCAG AA)
- [ ] All portfolio templates load and work correctly
- [ ] SEO meta tags present and correct

---

**Remember:** Test early, test often, test thoroughly. Users experience the site in ways you never imagined!
