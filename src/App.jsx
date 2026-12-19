import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ParticleNetwork from "./components/ParticleNetwork";
import ScrollControls from "./components/ScrollControls";
import Home from "./sections/Home";
import NotFound from "./sections/NotFound";
import {
  AUTHOR_NAME,
  HOME_SEO,
  NOT_FOUND_SEO,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  buildStructuredData,
} from "./config/seo";

const Services = lazy(() => import("./sections/Services"));
const About = lazy(() => import("./sections/About"));
const Experience = lazy(() => import("./sections/Experience"));
const Projects = lazy(() => import("./sections/Projects"));
const Resume = lazy(() => import("./sections/Resume"));
const Certifications = lazy(() => import("./sections/Certifications"));
const Contact = lazy(() => import("./sections/Contact"));

function SectionFallback({ minHeight = "min-h-[240px]" }) {
  return <div aria-hidden="true" className={`w-full ${minHeight}`} />;
}

const structuredData = buildStructuredData();

export default function App() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const isHome = pathname === "/" || pathname === "/index.html";
  const seo = isHome ? HOME_SEO : NOT_FOUND_SEO;

  // Scroll to deep-linked hash targets once lazy-loaded sections mount
  useEffect(() => {
    if (!isHome || !window.location.hash) return undefined;
    const id = window.location.hash.slice(1);
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return true;
      }
      return false;
    };
    if (tryScroll()) return undefined;
    const observer = new MutationObserver(() => {
      if (tryScroll()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeoutId = window.setTimeout(() => observer.disconnect(), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, [isHome]);

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <html lang="en" />
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="author" content={AUTHOR_NAME} />
        <meta name="robots" content={seo.robots} />
        <link rel="canonical" href={seo.canonical} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
        <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
        <meta property="og:image:alt" content={OG_IMAGE_ALT} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />

        {isHome && (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )}
      </Helmet>

      <a
        href="#main-content"
        className="sr-only rounded-full bg-fg px-4 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>

      <div className="relative isolate min-h-[100svh] bg-bg text-fg">
        {isHome && <ScrollControls />}
        <ParticleNetwork />

        <div className="relative z-10">
          {isHome ? (
            <>
              <Navbar />

              <main
                id="main-content"
                className="mx-auto max-w-6xl px-4 md:px-6"
              >
                <Home />
                <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
                  <Services />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
                  <About />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[300px]" />}>
                  <Experience />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[520px]" />}>
                  <Projects />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[260px]" />}>
                  <Resume />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[300px]" />}>
                  <Certifications />
                </Suspense>
                <Suspense fallback={<SectionFallback minHeight="min-h-[460px]" />}>
                  <Contact />
                </Suspense>
              </main>
            </>
          ) : (
            <NotFound />
          )}

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
