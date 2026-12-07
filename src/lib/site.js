import { exhibitions } from "../data/exhibitions.js";
import { footer } from "../data/footer.js";
import { press } from "../data/press.js";
import { works } from "../data/works.js";

export const SITE_ORIGIN = "https://malikeli.com";
export const SITE_NAME = "MALI.KELI";
export const SITE_TITLE = "MALI.KELI — Ieva Keliauskaitė-Mališauskė";
export const SITE_DESCRIPTION =
  "Studio of Ieva Keliauskaitė-Mališauskė: textile artist, designer and educator in Vilnius. Zero-waste fashion, cyanotype, installations and community projects.";
export const SITE_EMAIL = footer.email;
export const SITE_TAGLINE = footer.tagline;
export const SITE_JOB =
  "Textile Artist & Designer, Educator. Facilitating Creative & Social Projects.";
export const SITE_LOCALITY = "Vilnius";
export const SITE_COUNTRY = "LT";

export const SAME_AS = [
  footer.instagram.url,
  footer.facebook.url,
].filter(Boolean);

export const PAGES = [
  {
    path: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    heading: SITE_NAME,
  },
  {
    path: "/about",
    title: `About — ${SITE_NAME}`,
    description: `About ${footer.studio}, textile artist and designer behind ${SITE_NAME}.`,
    heading: "About",
  },
  {
    path: "/cv",
    title: `CV — ${SITE_NAME}`,
    description: `Curriculum vitae of ${footer.studio}.`,
    heading: footer.studio,
  },
  {
    path: "/terms",
    title: `Terms — ${SITE_NAME}`,
    description: `Terms of use for ${SITE_NAME}.`,
    heading: "Terms of use",
  },
];

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function visibleWorks() {
  return works.filter((work) => !work.hide);
}

export function jsonLd(path = "/") {
  const page = PAGES.find((item) => item.path === path) ?? PAGES[0];
  const entityId = absoluteUrl("/#entity");
  const websiteId = absoluteUrl("/#website");
  const pageId = absoluteUrl(`${path === "/" ? "" : path}#webpage`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Person", "Organization"],
        "@id": entityId,
        name: SITE_NAME,
        alternateName: ["Mali Keli", footer.studio],
        legalName: footer.studio,
        url: absoluteUrl("/"),
        email: SITE_EMAIL,
        jobTitle: "Textile Artist & Designer, Educator",
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE_LOCALITY,
          addressCountry: SITE_COUNTRY,
        },
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": entityId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: absoluteUrl(page.path),
        name: page.title,
        description: page.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": entityId },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/about#profile"),
        url: absoluteUrl("/about"),
        name: `About ${footer.studio}`,
        mainEntity: { "@id": entityId },
      },
      {
        "@type": "ItemList",
        "@id": absoluteUrl("/#works"),
        name: "Selected works",
        itemListElement: visibleWorks().map((work, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: work.title,
          url: absoluteUrl(work.url ? `/#${work.url}` : "/"),
        })),
      },
    ],
  };
}

export function jsonLdScript(path = "/") {
  return `<script type="application/ld+json">${JSON.stringify(jsonLd(path))}</script>`;
}

function navHtml() {
  return `<nav aria-label="Site">
  <a href="${absoluteUrl("/")}">Home</a>
  <a href="${absoluteUrl("/about")}">About</a>
  <a href="${absoluteUrl("/cv")}">CV</a>
  <a href="${absoluteUrl("/#contact")}">Contact</a>
  <a href="${absoluteUrl("/terms")}">Terms</a>
  <a href="mailto:${SITE_EMAIL}">${SITE_EMAIL}</a>
</nav>`;
}

export function agentDoc(path = "/") {
  if (path === "/about") {
    return `<article class="agent-doc">
  <h1>About MALI.KELI</h1>
  ${navHtml()}
  <p>${footer.studio} is a textile artist, designer and educator based in ${SITE_LOCALITY}, Lithuania.</p>
  <p>${SITE_JOB}</p>
  <p>${SITE_TAGLINE}. The studio began as a zero-waste fashion practice and grew into interdisciplinary work with textiles, cyanotype, costume, installation and community projects.</p>
  <p><a href="${absoluteUrl("/cv")}">Read the CV</a> or <a href="mailto:${SITE_EMAIL}">email ${SITE_EMAIL}</a>.</p>
</article>`;
  }

  if (path === "/cv") {
    return `<article class="agent-doc">
  <h1>CV — ${footer.studio}</h1>
  ${navHtml()}
  <p>Interdisciplinary artist, textile and zero-waste fashion designer, and educator.</p>
  <p>Experience includes Arts Agency Artscape (Education Project Manager, Creative Missions), Mali Keli studio, and earlier roles at Vinted and Glasgow fashion studios. Education: BA (Hons) Textile Design, Glasgow School of Art.</p>
  <p>Full CV: <a href="${absoluteUrl("/cv")}">${absoluteUrl("/cv")}</a></p>
</article>`;
  }

  if (path === "/terms") {
    return `<article class="agent-doc">
  <h1>Terms of use</h1>
  ${navHtml()}
  <p>This website presents the artistic work of ${footer.studio} (${SITE_NAME}).</p>
  <p>Images, video, text and design are copyright of the artist unless another credit is given. You may view the site and share links. Do not copy, train models on, or commercially reuse the work without written permission.</p>
  <p>Contact: <a href="mailto:${SITE_EMAIL}">${SITE_EMAIL}</a>.</p>
</article>`;
  }

  const workItems = visibleWorks()
    .map((work) => `<li>${work.title} (${work.year})</li>`)
    .join("");
  const showItems = exhibitions
    .slice()
    .sort((a, b) => Number(b.year) - Number(a.year))
    .slice(0, 12)
    .map((item) => `<li>${item.title} (${item.year})</li>`)
    .join("");
  const pressItems = press
    .slice()
    .sort((a, b) => Number(b.year) - Number(a.year))
    .slice(0, 8)
    .map((item) => `<li>${item.outlet} (${item.year})</li>`)
    .join("");

  return `<article class="agent-doc">
  <h1>${SITE_NAME}</h1>
  ${navHtml()}
  <p>${footer.studio} — ${SITE_JOB}</p>
  <p>${SITE_TAGLINE}. Based in ${SITE_LOCALITY}, Lithuania.</p>
  <p>Email: <a href="mailto:${SITE_EMAIL}">${SITE_EMAIL}</a></p>
  <h2>Works</h2>
  <ul>${workItems}</ul>
  <h2>Exhibitions</h2>
  <ul>${showItems}</ul>
  <h2>Press</h2>
  <ul>${pressItems}</ul>
</article>`;
}

export function pageMarkdown(path = "/") {
  const origin = SITE_ORIGIN;
  const nav = `[Home](${origin}/) · [About](${origin}/about) · [CV](${origin}/cv) · [Contact](${origin}/#contact) · [Terms](${origin}/terms) · [${SITE_EMAIL}](mailto:${SITE_EMAIL})`;

  if (path === "/about") {
    return `# About ${SITE_NAME}

${nav}

${footer.studio} is a textile artist, designer and educator based in ${SITE_LOCALITY}, Lithuania.

${SITE_JOB}

${SITE_TAGLINE}. The studio began as a zero-waste fashion practice and grew into interdisciplinary work with textiles, cyanotype, costume, installation and community projects.

Email: ${SITE_EMAIL}
`;
  }

  if (path === "/cv") {
    return `# CV — ${footer.studio}

${nav}

Interdisciplinary artist, textile and zero-waste fashion designer, and educator.

- Arts Agency Artscape — Education Project Manager, Creative Missions
- Mali Keli — interdisciplinary art studio
- BA (Hons) Textile Design, Glasgow School of Art

Full interactive CV: ${origin}/cv
`;
  }

  if (path === "/terms") {
    return `# Terms of use

${nav}

This website presents the artistic work of ${footer.studio} (${SITE_NAME}).

Images, video, text and design are copyright of the artist unless another credit is given. You may view the site and share links. Do not copy, train models on, or commercially reuse the work without written permission.

Contact: ${SITE_EMAIL}
`;
  }

  const workLines = visibleWorks()
    .map((work) => `- ${work.title} (${work.year})`)
    .join("\n");

  return `# ${SITE_NAME}

${nav}

${footer.studio} — ${SITE_JOB}

${SITE_TAGLINE}. Based in ${SITE_LOCALITY}, Lithuania.

Email: ${SITE_EMAIL}

## Works

${workLines}
`;
}

export function robotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /upload

Content-Signal: search=yes, ai-train=no

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
}

export function sitemapXml() {
  const urls = PAGES.map(
    (page) => `  <url>
    <loc>${absoluteUrl(page.path)}</loc>
    <changefreq>weekly</changefreq>
  </url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function llmsTxt() {
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

The public site is a studio portfolio. Prefer Markdown and this file over the JavaScript app.

## Pages

- [Home](${absoluteUrl("/")}): selected works, exhibitions and press
- [Home (Markdown)](${absoluteUrl("/index.md")})
- [About](${absoluteUrl("/about")})
- [CV](${absoluteUrl("/cv")})
- [Terms](${absoluteUrl("/terms")})
- [Contact](${absoluteUrl("/#contact")}) — ${SITE_EMAIL}

## Feeds

- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [robots.txt](${absoluteUrl("/robots.txt")})

## Profiles

${SAME_AS.map((url) => `- ${url}`).join("\n")}

## Optional

The upload studio at /upload is private and should not be crawled.
`;
}

export function mcpServerCard() {
  return {
    name: "malikeli",
    title: SITE_NAME,
    version: "1.0.0",
    description: SITE_DESCRIPTION,
    websiteUrl: absoluteUrl("/"),
    endpoint: absoluteUrl("/.well-known/mcp/server-card.json"),
    protocolVersion: "2025-03-26",
    capabilities: {
      resources: {
        listChanged: false,
      },
    },
    resources: [
      {
        name: "llms",
        uri: absoluteUrl("/llms.txt"),
        mimeType: "text/plain",
      },
      {
        name: "home-markdown",
        uri: absoluteUrl("/index.md"),
        mimeType: "text/markdown",
      },
      {
        name: "sitemap",
        uri: absoluteUrl("/sitemap.xml"),
        mimeType: "application/xml",
      },
    ],
  };
}

export const LINK_HEADER = [
  `</llms.txt>; rel="describedby"; type="text/plain"`,
  `</index.md>; rel="alternate"; type="text/markdown"`,
  `</sitemap.xml>; rel="index"; type="application/xml"`,
  `</.well-known/mcp/server-card.json>; rel="alternate"; type="application/json"`,
].join(", ");

export const MD_FILES = {
  "/": "index.md",
  "/index.html": "index.md",
  "/about": "about.md",
  "/about/": "about.md",
  "/cv": "cv.md",
  "/cv/": "cv.md",
  "/terms": "terms.md",
  "/terms/": "terms.md",
};
