import { useEffect } from "react";
import { PAGES, SITE_ORIGIN } from "../../lib/site.js";

export default function PageMeta({ path = "/" }) {
  const page = PAGES.find((item) => item.path === path) ?? PAGES[0];

  useEffect(() => {
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${SITE_ORIGIN}${page.path}`);
  }, [page]);

  return null;
}
