import {
  isVideoSrc,
  isYoutubeSrc,
  youtubeEmbedSrc,
  youtubeThumbSrc,
} from "../../lib/safe.js";

export default function WorkMedia({ src, alt = "", zoomed = false }) {
  if (isYoutubeSrc(src)) {
    if (!zoomed) {
      return <img src={youtubeThumbSrc(src)} alt={alt} loading="lazy" />;
    }
    return (
      <iframe
        src={`${youtubeEmbedSrc(src)}?rel=0`}
        title={alt}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  if (isVideoSrc(src)) {
    return (
      <video
        src={src}
        muted
        loop
        playsInline
        autoPlay
        controls={zoomed}
        preload={zoomed ? "auto" : "metadata"}
      />
    );
  }
  return <img src={src} alt={alt} loading={zoomed ? undefined : "lazy"} />;
}
