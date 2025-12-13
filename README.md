# Locava v2

Locava is a high-performance web application built for a digital agency. This repository contains the source code for the site, migrated to a fully native **Next.js 14 App Router** architecture.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: Global CSS (`app/globals.css`) + CSS Modules (where needed)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: File-system based routing

## Project Structure

```bash
├── app/
│   ├── (site)/             # Main site routes (Home, About, Pricing, etc.)
│   ├── components/         # Reusable React components
│   │   ├── home/           # Components specific to Home page
│   │   ├── about/          # Components specific to About page
│   │   ├── ...
│   ├── layout.js           # Root layout (Html, Body, Global Scripts)
│   └── globals.css         # Global styles and variables
├── public/                 # Static assets (images, fonts, legacy files)
└── lib/                    # Utilities
```

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the site.

3.  **Build for Production**:
    ```bash
    npm run build
    npm start
    ```

## Architecture Notes

### Native React Pages
The main pages (Home, Portfolio, Pricing, About, FAQ) have been migrated to native React components. They no longer rely on `dangerouslySetInnerHTML`.
- **Components**: Located in `app/components/{pageName}/`.
- **Interactivity**: Powered by React hooks (`useState`, `useEffect`) and Framer Motion.

### Legacy Templates
The Portfolio Case Study templates (e.g., `/portfolio/templates/gym`) still function as hybrid static pages.
- **Mechanism**: They use `lib/loadHtml.js` to inject HTML from `_legacy_static_site_backup`.
- **Note**: Do *not* delete `lib/loadHtml.js` or the `_legacy_static_site_backup` folder unless these templates are also migrated.

## Performance
- **Images**: New components use `next/image` or optimized `<motion.img>` tags.
- **Scripts**: Legacy global scripts (`scripts.js`) have been removed in favor of modular React logic.
