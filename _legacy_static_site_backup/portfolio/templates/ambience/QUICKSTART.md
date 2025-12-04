# Ambience - Quick Start Guide

Get your premium real estate website up and running in minutes!

## 🚀 Getting Started

### 1. Open the Website
Simply open `index.html` in your web browser to view the template.

### 2. File Structure
```
ambience/
├── index.html              # Main homepage
├── properties.html         # Properties listing page
├── assets/
│   ├── css/
│   │   └── style.css      # All styles
│   ├── js/
│   │   └── main.js        # All JavaScript
│   └── images/            # Your images go here
├── README.md              # Full documentation
└── QUICKSTART.md          # This file
```

## ✏️ Customization

### Change Agent Name
1. Open `index.html`
2. Find "Olivia Sinclair" (around line 62)
3. Replace with your name
4. Update "California Real Estate" with your location

### Update Contact Information
1. Open `index.html`
2. Scroll to the footer section (around line 360)
3. Update:
   - Phone: `(310) 555-7890`
   - Email: `hello@julianrealestate.com`
   - Address: `1234 Main Street, Suite 500 Los Angeles, CA`

### Add Your Logo
1. Create your logo image
2. Save it in `assets/images/` folder
3. Open `index.html`
4. Find the nav-logo section (around line 30)
5. Replace the SVG with:
```html
<img src="assets/images/your-logo.png" alt="Your Company Name">
```

### Change Colors
1. Open `assets/css/style.css`
2. Find the `:root` section at the top
3. Modify these variables:
```css
--color-primary: #000000;      /* Main color */
--color-secondary: #ffffff;    /* Secondary color */
--color-bg: #ffffff;           /* Background */
```

### Add Real Property Images
1. Save your property images in `assets/images/`
2. Open `index.html`
3. Find the property cards (around line 190)
4. Replace the SVG placeholders with:
```html
<img src="assets/images/property-1.jpg" alt="Property Name">
```

### Update Property Information
Each property card has this structure:
```html
<div class="property-card">
    <div class="property-image">
        <div class="property-badge">For Sale</div>
        <!-- Your image here -->
    </div>
    <div class="property-info">
        <h3 class="property-title">Property Address</h3>
        <div class="property-features">
            <span>🛏️ 6</span>        <!-- Bedrooms -->
            <span>🛁 3.5</span>       <!-- Bathrooms -->
            <span>📐 23,600 SQ.FT</span> <!-- Square feet -->
        </div>
        <p class="property-price">$8,750,000</p>
    </div>
</div>
```

### Add More Properties
1. Copy an existing property card
2. Paste it in the properties grid
3. Update the information
4. Add your image

### Update Statistics
1. Open `index.html`
2. Find the stats section (around line 140)
3. Update the numbers:
```html
<h3 class="stat-number">500+</h3>
<p class="stat-label">Transactions Closed</p>
```

### Modify About Section
1. Open `index.html`
2. Find the about section (around line 100)
3. Update the biography text
4. Add your professional photo

### Update Testimonials
1. Open `index.html`
2. Find the testimonials section (around line 260)
3. Replace the quote and author information

### Add Blog Posts
1. Open `index.html`
2. Find the blog section (around line 280)
3. Update dates, titles, and images

### Customize FAQ
1. Open `index.html`
2. Find the FAQ section (around line 310)
3. Update questions and answers

## 🎨 Design Tips

### Fonts
The template uses these Google Fonts:
- **Italiana**: Elegant headings
- **Raleway**: Subheadings and body
- **Montserrat**: UI elements
- **Manrope**: Additional content

### Image Recommendations
- **Property Images**: 1200x800px (landscape)
- **Agent Photo**: 600x700px (portrait)
- **Blog Images**: 800x500px (landscape)
- **Format**: JPG or WebP for best performance

### Color Scheme
The template uses a minimalist black and white palette:
- Black (#000000) for text and accents
- White (#FFFFFF) for backgrounds
- Light gray (#F5F5F5) for subtle backgrounds

## 📱 Mobile Optimization

The template is fully responsive and works on:
- Desktop (1200px+)
- Tablet (810px - 1199px)
- Mobile (below 809px)

Test on different devices to ensure everything looks great!

## 🔧 Advanced Customization

### Add New Sections
1. Copy an existing section structure
2. Paste where you want the new section
3. Update the content
4. Adjust spacing if needed

### Modify Animations
1. Open `assets/css/style.css`
2. Find the animation you want to change
3. Adjust timing and effects
4. Test in browser

### Add Social Media Links
1. Open `index.html`
2. Find the footer social section (around line 380)
3. Update the href attributes with your social media URLs

## 🌐 Going Live

### Before Publishing:
1. ✅ Replace all placeholder content
2. ✅ Add real property images
3. ✅ Update contact information
4. ✅ Test all links
5. ✅ Check mobile responsiveness
6. ✅ Optimize images for web
7. ✅ Update meta tags for SEO

### SEO Optimization:
1. Update the `<title>` tag in `index.html`
2. Update the meta description
3. Add alt text to all images
4. Create a sitemap.xml
5. Submit to Google Search Console

## 📞 Need Help?

- Check the full `README.md` for detailed documentation
- Review the code comments for guidance
- Test changes in a browser before publishing

## 🎯 Quick Checklist

- [ ] Changed agent/company name
- [ ] Updated contact information
- [ ] Added logo
- [ ] Replaced property images
- [ ] Updated property details
- [ ] Modified about section
- [ ] Updated statistics
- [ ] Added testimonials
- [ ] Customized colors (optional)
- [ ] Tested on mobile
- [ ] Checked all links
- [ ] Optimized images
- [ ] Updated meta tags

---

**You're ready to launch your premium real estate website! 🚀**

For detailed documentation, see `README.md`

