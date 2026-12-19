import { projects } from "../data/projects";

/* ------------------------------------------------------------------ */
/* SINGLE SOURCE OF TRUTH FOR SEO                                      */
/* Currently set to the verified live Vercel URL (matching             */
/* public/google4c68129184f6a602.html). If you move to a custom domain,*/
/* update SITE_URL here plus index.html, public/robots.txt, and        */
/* public/sitemap.xml.                                                 */
/* ------------------------------------------------------------------ */
export const SITE_URL = "https://jatinprajapati-portfolio.vercel.app";
export const SITE_NAME = "Jatin Prajapati – Software Developer Portfolio";
export const AUTHOR_NAME = "Jatin Prajapati";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`; // 1200x630 in /public
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
  "Jatin Prajapati — Full-Stack Software Developer specializing in React, React Native, Node.js, and MongoDB";

export const CONTACT = {
  email: "jatinparjapati93@gmail.com",
  phoneHref: "tel:+919319385182",
  phoneDisplay: "+91 9319385182",
  whatsappUrl: "https://wa.me/919319385182",
  linkedinUrl: "https://linkedin.com/in/jatin-prajapati93",
  githubUrl: "https://github.com/jatinprajapati-8",
  location: "Chandigarh, India",
};

export const HOME_SEO = {
  title: "Jatin Prajapati | Software Developer & Web Developer", // 52 chars
  description:
    "Portfolio of Jatin Prajapati, a Full-Stack Software Developer building React web apps, React Native mobile apps, Node.js REST APIs and MongoDB backends.", // 151 chars
  canonical: `${SITE_URL}/`,
  robots: "index, follow, max-image-preview:large, max-snippet:-1",
};

export const NOT_FOUND_SEO = {
  title: "Page Not Found | Jatin Prajapati – Software Developer", // 53 chars
  description:
    "The page you requested could not be found on Jatin Prajapati's full-stack software developer portfolio. Return home to explore projects and skills.", // 146 chars
  canonical: `${SITE_URL}/404`,
  robots: "noindex, nofollow",
};

export function buildStructuredData() {
  const projectEntities = projects.map((project, index) => {
    const isLive = project.link && project.link !== "#";
    const entityUrl = isLive
      ? project.link
      : project.github || `${SITE_URL}/#projects`;

    return {
      "@type": project.schemaType || "SoftwareApplication",
      "@id": `${SITE_URL}/#project-${index + 1}`,
      name: project.title,
      description: project.description,
      url: entityUrl,
      author: { "@id": `${SITE_URL}/#person` },
      dateCreated: project.year || undefined,
      applicationCategory: project.applicationCategory || "WebApplication",
      operatingSystem: "Web",
      keywords: project.tags.join(", "),
      ...(project.github ? { codeRepository: project.github } : {}),
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        url: `${SITE_URL}/`,
        image: OG_IMAGE,
        jobTitle: "Software Developer",
        description: HOME_SEO.description,
        email: `mailto:${CONTACT.email}`,
        telephone: "+919319385182",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chandigarh",
          addressCountry: "IN",
        },
        sameAs: [CONTACT.linkedinUrl, CONTACT.githubUrl],
        knowsAbout: [
          "Web Development",
          "Software Development",
          "React.js",
          "React Native",
          "JavaScript",
          "TypeScript",
          "Java",
          "Node.js",
          "Express.js",
          "REST APIs",
          "MongoDB",
          "MySQL",
          "Tailwind CSS",
          "Socket.IO",
          "Firebase",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: HOME_SEO.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#tech-stack-infographic`,
        name: "Full-Stack Developer Tech Stack & Workflow Infographic",
        description:
          "Visual overview of Jatin Prajapati's full-stack software developer tech stack: JavaScript, TypeScript, Java, React.js, Tailwind CSS, React Native, Node.js, Express.js, REST APIs, Socket.IO, MongoDB, MySQL, and Firebase.",
        contentUrl: `${SITE_URL}/tech-stack-infographic-1200x630.webp`,
        width: 1200,
        height: 630,
        creator: { "@id": `${SITE_URL}/#person` },
      },
      ...projectEntities,
    ],
  };
}
