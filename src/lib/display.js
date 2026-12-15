import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, slugId } from "./safe.js";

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

function hashValue() {
  return decodeURIComponent(window.location.hash.slice(1));
}

function displayFromHash() {
  const hash = hashValue();
  return DISPLAY_OPTIONS.includes(hash) ? hash : "works";
}

export function workFromHash() {
  const hash = slugId(hashValue());
  if (!hash || DISPLAY_OPTIONS.includes(hash)) return "";
  return hash;
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function useDisplay() {
  const [display, setDisplay] = useState(displayFromHash);
  const [workHash, setWorkHash] = useState(workFromHash);
  const shouldScroll = useRef(DISPLAY_OPTIONS.includes(hashValue()));

  const syncFromLocation = (scrollSection = true) => {
    const nextWork = workFromHash();
    const nextDisplay = displayFromHash();
    shouldScroll.current = scrollSection && !nextWork;
    setWorkHash(nextWork);
    setDisplay(nextDisplay);
  };

  useEffect(() => {
    const sync = () => syncFromLocation(true);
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

  const writeHash = (hash) => {
    const next = `#${hash}`;
    if (window.location.hash === next) return;
    window.history.pushState(null, "", next);
  };

  const showDisplay = (next) => {
    if (next === display && !workHash) {
      scrollTo(next);
      return;
    }
    shouldScroll.current = true;
    setWorkHash("");
    setDisplay(next);
    writeHash(next);
  };

  const openWork = (anchor) => {
    if (!anchor) return;
    shouldScroll.current = false;
    setDisplay("works");
    setWorkHash(anchor);
    writeHash(anchor);
  };

  const closeWork = () => {
    if (!workHash) return;
    shouldScroll.current = false;
    setWorkHash("");
    writeHash("works");
  };

  return { display, workHash, showDisplay, openWork, closeWork };
}
