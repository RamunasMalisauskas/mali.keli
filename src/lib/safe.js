const EMAIL = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function assetSrc(path) {
  if (typeof path !== "string") return "";
  if (path.startsWith("/images/") || path.startsWith("/video/")) return path;
  return "";
}

export function youtubeId(path) {
  if (typeof path !== "string" || !path.trim()) return "";
  try {
    const parsed = new URL(path);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    }
    if (host !== "youtube.com" && host !== "youtube-nocookie.com") return "";
    if (parsed.pathname.startsWith("/embed/")) {
      return parsed.pathname.split("/")[2] ?? "";
    }
    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2] ?? "";
    }
    return parsed.searchParams.get("v") ?? "";
  } catch {
    return "";
  }
}

export function youtubeEmbedSrc(path) {
  const id = youtubeId(path);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : "";
}

export function youtubeThumbSrc(path) {
  const id = youtubeId(path);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
}

export function isYoutubeSrc(path) {
  return Boolean(youtubeId(path));
}

export function mediaSrc(path) {
  return youtubeEmbedSrc(path) || assetSrc(path);
}

export function isVideoSrc(path) {
  if (typeof path !== "string") return false;
  return /\.(mp4|webm|mov|m4v)$/i.test(path.split("?")[0]);
}

export function mailtoHref(email) {
  if (typeof email !== "string" || !EMAIL.test(email)) return undefined;
  return `mailto:${email}`;
}

export function httpsHref(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return undefined;
    return parsed.href;
  } catch {
    return undefined;
  }
}

export function slugId(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[^a-z0-9-]/gi, "");
}

export function workAnchor(url, fallback = "") {
  const trimmed = typeof url === "string" ? url.trim() : "";
  const fromHash = trimmed.includes("#")
    ? trimmed.slice(trimmed.indexOf("#") + 1)
    : trimmed;
  const last = fromHash.split("/").filter(Boolean).pop() ?? "";
  return slugId(last) || slugId(fallback);
}
