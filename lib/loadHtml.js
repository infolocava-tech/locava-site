import fs from "fs";
import path from "path";

// Try to find _legacy_static_site_backup in current directory first (for production/Netlify)
// If not found, try parent directory (for local development in locava-v2 copy folder)
let rootDir = path.join(process.cwd(), "_legacy_static_site_backup");
if (!fs.existsSync(rootDir)) {
  rootDir = path.join(process.cwd(), "..", "_legacy_static_site_backup");
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const stripScripts = (html, preserveHeaderFooter = false) => {
  const scriptsToStrip = [
    "apple-animations.js",
    "scripts.js",
    "analytics-consent.js",
    "preload.js",
    "page-transitions.js",
    "main.js",
    "animations.js",
    "lenis-scroll.js",
    "page-transition.js",
    "property-detail.js",
    "properties-filter.js"
  ];

  let output = html;

  scriptsToStrip.forEach((name) => {
    const pattern = new RegExp(
      `<script[^>]*${escapeRegExp(name)}[^>]*>[\\s\\S]*?<\\/script>`,
      "gi"
    );
    output = output.replace(pattern, "");
  });

  // Remove inline GA block
  output = output.replace(
    new RegExp("<script[^>]*gtag[^>]*>[\\s\\S]*?<\\/script>", "gi"),
    ""
  );

  // Remove GSAP and Lenis CDN scripts (handled by Next components instead)
  output = output.replace(
    new RegExp("<script[^>]*gsap[^>]*>[\\s\\S]*?<\\/script>", "gi"),
    ""
  );
  output = output.replace(
    new RegExp("<script[^>]*lenis[^>]*>[\\s\\S]*?<\\/script>", "gi"),
    ""
  );

  // Remove old loader markup that conflicts with the current components
  output = output.replace(
    new RegExp("<!-- Page Loader -->[\\s\\S]*?<div class=\"page-loader\">[\\s\\S]*?<\\/div>[\\s\\S]*?<\\/div>[\\s\\S]*?<\\/div>", "gi"),
    ""
  );

  // Remove ALL <link> tags for CSS (styles are injected via components)
  output = output.replace(
    new RegExp('<link[^>]*rel=["\']stylesheet["\'][^>]*>', "gi"),
    ""
  );

  if (!preserveHeaderFooter) {
    // Remove legacy header and footer (now handled by React layout)
    output = output.replace(
      new RegExp("<header[^>]*>[\\s\\S]*?<\\/header>", "gi"),
      ""
    );
    output = output.replace(
      new RegExp("<footer[^>]*>[\\s\\S]*?<\\/footer>", "gi"),
      ""
    );
  }

  return output;
};

const absolutizeAssets = (html, assetBase = "/") => {
  const baseUrl = assetBase.endsWith("/") ? assetBase : `${assetBase}/`;
  const resolveRelative = (url) => {
    const resolved = new URL(url, `https://locava.local${baseUrl}`);
    return resolved.pathname;
  };
  const isRelative = (url) => {
    if (!url) return false;
    return !/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(url) && !url.startsWith("#");
  };

  return html.replace(
    /(\s(?:src|href)=)(["'])([^"']+)\2/gi,
    (match, prefix, quote, url) => {
      if (!isRelative(url)) return match;
      const cleaned = url.replace(/^\.\//, "");
      const resolved = resolveRelative(cleaned);
      return `${prefix}${quote}${resolved}${quote}`;
    }
  );
};

const extractMetadata = (html) => {
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i);
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i);

  return {
    title: titleMatch ? titleMatch[1].trim() : undefined,
    description: descMatch ? descMatch[1].trim() : undefined,
    canonical: canonicalMatch ? canonicalMatch[1].trim() : undefined
  };
};

export function loadPage(filename, { assetBase = "/", stripScripts: shouldStrip = true, preserveHeaderFooter = false } = {}) {
  const filePath = path.join(rootDir, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  const match = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let body = match ? match[1] : raw;
  if (shouldStrip) {
    body = stripScripts(body, preserveHeaderFooter);
  }
  body = absolutizeAssets(body, assetBase);
  // Trim leading/trailing whitespace to prevent hydration errors
  body = body.trim();
  return {
    body,
    metadata: extractMetadata(raw)
  };
}
