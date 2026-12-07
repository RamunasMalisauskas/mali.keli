import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  LINK_HEADER,
  MD_FILES,
  PAGES,
  agentDoc,
  jsonLdScript,
  llmsTxt,
  mcpServerCard,
  pageMarkdown,
  robotsTxt,
  sitemapXml,
} from "./src/lib/site.js";

function prefersMarkdown(accept = "") {
  if (!/\btext\/(x-)?markdown\b/i.test(accept)) return false;
  const parts = accept.split(",").map((part) => {
    const [type, ...params] = part.trim().split(";");
    const q = params.find((item) => item.trim().startsWith("q="));
    return {
      type: type.trim().toLowerCase(),
      q: q ? Number.parseFloat(q.split("=")[1]) : 1,
    };
  });
  const md = parts.find(
    (item) => item.type === "text/markdown" || item.type === "text/x-markdown",
  );
  const html = parts.find(
    (item) =>
      item.type === "text/html" || item.type === "application/xhtml+xml",
  );
  if (!md) return false;
  if (!html) return true;
  return md.q >= html.q;
}

function pathnameOf(url = "/") {
  try {
    return new URL(url, "http://localhost").pathname;
  } catch {
    return "/";
  }
}

function applyPage(html, path) {
  const page = PAGES.find((item) => item.path === path) ?? PAGES[0];
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${page.description}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="https://malikeli.com${page.path}" />`,
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      jsonLdScript(path),
    )
    .replace(
      /<article class="agent-doc">[\s\S]*?<\/article>/,
      agentDoc(path),
    );
}

function writePublic(root) {
  const files = {
    "robots.txt": robotsTxt(),
    "sitemap.xml": sitemapXml(),
    "llms.txt": llmsTxt(),
    "index.md": pageMarkdown("/"),
    "about.md": pageMarkdown("/about"),
    "cv.md": pageMarkdown("/cv"),
    "terms.md": pageMarkdown("/terms"),
    ".well-known/mcp/server-card.json": `${JSON.stringify(mcpServerCard(), null, 2)}\n`,
  };

  for (const [name, body] of Object.entries(files)) {
    const file = join(root, "public", name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, body);
  }
}

function agentMiddleware() {
  return (req, res, next) => {
    const path = pathnameOf(req.url);
    if (path === "/" || path === "/index.html") {
      res.setHeader("Link", LINK_HEADER);
    }

    if (!prefersMarkdown(req.headers.accept || "")) {
      next();
      return;
    }

    const file = MD_FILES[path];
    if (!file) {
      next();
      return;
    }

    const mdPath = path.replace(/\/$/, "") || "/";
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    res.setHeader("Vary", "Accept");
    res.end(pageMarkdown(mdPath));
  };
}

export function agentReady() {
  const root = process.cwd();
  return {
    name: "agent-ready",
    configResolved() {
      writePublic(root);
    },
    transformIndexHtml(html) {
      return applyPage(html, "/");
    },
    configureServer(server) {
      server.middlewares.use(agentMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(agentMiddleware());
    },
    closeBundle() {
      const dist = join(root, "dist");
      const index = readFileSync(join(dist, "index.html"), "utf8");
      for (const page of PAGES.filter((item) => item.path !== "/")) {
        const dir = join(dist, page.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), applyPage(index, page.path));
      }
    },
  };
}
