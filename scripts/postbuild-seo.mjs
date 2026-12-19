import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const assetsDir = path.join(distDir, "assets");
const indexPath = path.join(distDir, "index.html");

// 1. Preload the hashed hero WebP portrait image in dist/index.html for faster LCP
let indexHtml = fs.readFileSync(indexPath, "utf8");
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const heroWebp = assetFiles.find(
  (file) =>
    file.startsWith("jatin-prajapati-software-developer-") &&
    file.endsWith(".webp")
);

if (heroWebp) {
  const preloadTag = `  <link rel="preload" as="image" type="image/webp" href="/assets/${heroWebp}" fetchpriority="high" />\n`;
  if (!indexHtml.includes(`/assets/${heroWebp}`)) {
    indexHtml = indexHtml.replace("</head>", `${preloadTag}</head>`);
    fs.writeFileSync(indexPath, indexHtml, "utf8");
    console.log(`Injected preload tag for /assets/${heroWebp}`);
  }
}

// 2. Generate a static dist/404.html with noindex for clean HTTP 404 handling on Vercel
const notFoundHtml = `<!doctype html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0b0b0c" />
  <meta name="robots" content="noindex, nofollow" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <title>Page Not Found | Jatin Prajapati – Developer Portfolio</title>
  <style>
    body{margin:0;min-height:100svh;display:grid;place-items:center;background:#0b0b0c;color:#f5f5f7;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;text-align:center;padding:1.5rem;}
    .kicker{font-size:.75rem;letter-spacing:.3em;text-transform:uppercase;color:#10b981;margin:0;}
    h1{font-size:2rem;margin:.75rem 0 0;}
    p{color:#a1a1aa;max-width:28rem;margin:.75rem auto 1.75rem;line-height:1.6;}
    a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.75rem 1.5rem;border-radius:999px;background:#10b981;color:#0b0b0c;text-decoration:none;font-weight:500;font-size:.875rem;}
  </style>
</head>
<body>
  <main>
    <p class="kicker">404</p>
    <h1>Page not found</h1>
    <p>The page you requested doesn't exist or may have moved. Head back to Jatin Prajapati's portfolio to explore projects and services.</p>
    <a href="/">Back to Home</a>
  </main>
</body>
</html>
`;

fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");
console.log("Generated dist/404.html");
