import { useLayoutEffect, useRef, useState } from "react";
import {
  assetSrc,
  isYoutubeSrc,
  prefersReducedMotion,
  slugId,
  workAnchor,
} from "../../lib/safe.js";
import type { Work } from "../../types/work";
import GalleryDialog from "../GalleryDialog/GalleryDialog.jsx";
import PretextLetters from "../PretextLetters/PretextLetters.jsx";
import WorkMedia from "../WorkMedia/WorkMedia.jsx";
import "./GalleryItem.css";

type GalleryItemProps = {
  work: Work;
  open?: boolean;
  onToggle?: () => void;
};

type Slide = {
  src: string;
  alt: string;
};

const FACTS = [
  ["Technique", "technique"],
  ["Location", "location"],
  ["Association", "association"],
  ["Year", "year"],
] as const;

export default function GalleryItem({
  work,
  open = false,
  onToggle,
}: GalleryItemProps) {
  const [zoom, setZoom] = useState(-1);
  const titleRef = useRef<HTMLButtonElement>(null);
  const jumpOnOpen = useRef(open);
  const extraId = `work-extra-${slugId(work.id)}`;
  const anchor = workAnchor(work.url, work.id);
  const hidden = Boolean(work.hide);
  const cover = hidden ? "" : assetSrc(work.image);
  const extras: Slide[] = hidden
    ? []
    : (work.extraImages ?? [])
        .map((item) => ({ src: item.src, alt: item.alt }))
        .filter((item) => Boolean(assetSrc(item.src) || isYoutubeSrc(item.src)));
  const slides: Slide[] = [
    cover ? { src: cover, alt: work.alt } : null,
    ...extras,
  ].filter((item): item is Slide => Boolean(item));
  const facts = FACTS.filter(([, key]) => work[key].trim());

  useLayoutEffect(() => {
    if (!open || !titleRef.current) return;
    const top =
      window.scrollY + titleRef.current.getBoundingClientRect().top - 40;
    const instant = jumpOnOpen.current || prefersReducedMotion();
    jumpOnOpen.current = false;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: instant ? "auto" : "smooth",
    });
  }, [open]);


  return (
    <article
      id={anchor || undefined}
      className={`work${open ? " is-open" : ""}${hidden ? " is-hidden" : ""}`}
    >
      <div className="work-media-wrap">
        {work.fresh ? (
          <span className="work-fresh" aria-label="Fresh">
            fresh
          </span>
        ) : null}
        <button
          className="work-media"
          type="button"
          aria-expanded={open}
          aria-controls={extraId}
          onClick={() => onToggle?.()}
        >
        {cover ? (
          <img
            src={cover}
            alt={work.alt}
            width="800"
            height="800"
            loading="lazy"
          />
        ) : (
          "images incoming..."
        )}
        <span className="work-pill" aria-hidden="true">
          {open ? "Close" : "More info"}
        </span>
        <span className="sr-only">
          {open ? `Close ${work.title}` : `More info about ${work.title}`}
        </span>
      </button>
      </div>
      <div className="work-copy">
        <div className="work-copy-inner">
          <div className="work-text">
            <h2>
              <button
                ref={titleRef}
                className="work-title"
                type="button"
                aria-expanded={open}
                aria-controls={extraId}
                aria-label={
                  open ? `Close ${work.title}` : `More info about ${work.title}`
                }
                onClick={() => onToggle?.()}
              >
                <PretextLetters
                  as="span"
                  text={`${work.number ? `${work.number} - ` : ""}${work.title}`}
                />
              </button>
            </h2>
          </div>
          <span className="work-dot" aria-hidden="true" />
          <p className="work-date">{work.year}</p>
        </div>
      </div>
      <div
        className="work-extra"
        id={extraId}
        aria-hidden={!open}
        inert={!open}
      >
        {open ? (
          <div className="work-extra-inner">
            {facts.length ? (
              <dl className="work-meta">
                {facts.map(([label, key]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{work[key]}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {work.description ? (
              <p className="work-description">{work.description}</p>
            ) : null}
            {hidden || extras.length === 0 ? null : (
              <div className="work-gallery">
                {extras.map((item, index) => (
                  <button
                    key={`${item.src}-${index}`}
                    className="work-gallery-item"
                    type="button"
                    aria-label={`${isYoutubeSrc(item.src) ? "Play" : "Zoom in"} ${item.alt || work.title}`}
                    onClick={() => setZoom(cover ? index + 1 : index)}
                  >
                    <WorkMedia src={item.src} />
                    <span className="work-pill" aria-hidden="true">
                      {isYoutubeSrc(item.src) ? "Play" : "Zoom in"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
      {zoom >= 0 ? (
        <GalleryDialog
          slides={slides}
          title={work.title}
          startIndex={zoom}
          onClose={() => setZoom(-1)}
        />
      ) : null}
    </article>
  );
}
