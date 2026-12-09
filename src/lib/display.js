import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./safe.js";

export const DISPLAY_OPTIONS = ["works", "exhibitions", "press"];

export const FILTERS = [
  "installations",
  "workshops",
  "community",
  "fashion",
  "print",
  "fresh",
];

const FILTER_TERMS = {
  installations: ["installation", "visual arts"],
  workshops: ["workshop", "education", "co-creation"],
  community: ["community", "education", "curatorial"],
  fashion: ["fashion", "costume", "wearable", "runway", "accessor"],
  print: ["print", "cyanotype", "xerography", "sublimation"],
};

export function workMatchesFilter(work, filter) {
  if (!filter) return true;
  if (filter === "fresh") return Boolean(work.fresh);
  const hay = [
    work.index,
    work.category,
    work.title,
    work.technique,
    work.description,
    work.association,
  ]
    .join(" ")
    .toLowerCase();
  return (FILTER_TERMS[filter] ?? [filter]).some((term) => hay.includes(term));
}

function displayFromHash() {
  const hash = window.location.hash.slice(1);
  return DISPLAY_OPTIONS.includes(hash) ? hash : "works";
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function useDisplay() {
  const [display, setDisplay] = useState(displayFromHash);
  const shouldScroll = useRef(window.location.hash.slice(1) !== "");

  useEffect(() => {
    const sync = () => {
      shouldScroll.current = true;
      setDisplay(displayFromHash());
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    scrollTo(display);
  }, [display]);

  const showDisplay = (next) => {
    if (next === display) {
      scrollTo(next);
      return;
    }
    shouldScroll.current = true;
    setDisplay(next);
    if (window.location.hash !== `#${next}`) {
      window.history.pushState(null, "", `#${next}`);
    }
  };

  return [display, showDisplay];
}
