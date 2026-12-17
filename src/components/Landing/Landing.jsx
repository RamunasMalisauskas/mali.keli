import { useEffect, useRef, useState } from "react";
import { DISPLAY_OPTIONS, FILTERS } from "../../lib/display.js";
import { assetSrc } from "../../lib/safe.js";
import DescriptionPulse from "../DescriptionPulse/DescriptionPulse.jsx";
import HeroName from "../HeroName/HeroName.jsx";
import WaveMark from "../WaveMark/WaveMark.jsx";
import "./Landing.css";

const SLOW_RATE = 0.85;
const HERO_VIDEOS = [
  "/video/hero_chair.mp4",
  "/video/hero_close.mp4",
  "/video/hero_rain.mp4",
];
const HERO_POSTERS = {
  "/video/hero_chair.mp4": "/images/hero/hero_chair.webp",
  "/video/hero_close.mp4": "/images/hero/hero_close.webp",
  "/video/hero_rain.mp4": "/images/hero/hero_rain.webp",
  "/video/malikeli_hero_small.mp4": "/images/hero/malikeli_hero_small.webp",
};
const setSlowPlay = (event) => {
  event.currentTarget.playbackRate = SLOW_RATE;
};

function HeroVideo({ src, poster, eager = false, className = "" }) {
  const media = assetSrc(src);
  const still = assetSrc(poster);
  const boxRef = useRef(null);
  const [inView, setInView] = useState(eager);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (inView || !boxRef.current) return undefined;
    const node = boxRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView) return undefined;
    const id = window.setTimeout(() => setPlay(true), eager ? 250 : 0);
    return () => window.clearTimeout(id);
  }, [inView, eager]);

  return (
    <div ref={boxRef} className={`hero-media ${className}`.trim()}>
      {still ? (
        <img
          className="hero-video"
          src={still}
          alt=""
          width="720"
          height="1080"
          decoding="async"
          fetchPriority={eager ? "high" : "low"}
        />
      ) : null}
      {play && media ? (
        <video
          className="hero-video"
          src={media}
          poster={still || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={setSlowPlay}
        />
      ) : null}
    </div>
  );
}

function FilterButton({ active, children, onClick, tone }) {
  return (
    <button
      type="button"
      className={[active ? "is-active" : "", tone ? `is-${tone}` : ""]
        .filter(Boolean)
        .join(" ")}
      aria-pressed={active}
      onClick={onClick}
    >
      <WaveMark />
      {children}
    </button>
  );
}

export default function Landing({
  display = "works",
  onDisplayChange,
  activeFilter = "",
  onFilterChange,
}) {
  const [heroSrc] = useState(
    () => HERO_VIDEOS[Math.floor(Math.random() * HERO_VIDEOS.length)],
  );

  return (
    <header className="hero">
      <div className="hero-top">
        <HeroVideo
          src={heroSrc}
          poster={HERO_POSTERS[heroSrc]}
          eager
        />
        <HeroName />
        <aside className="hero-aside">
          <nav className="hero-nav" aria-label="Page">
            {DISPLAY_OPTIONS.map((option) => (
              <a
                key={option}
                href={`#${option}`}
                aria-current={display === option ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onDisplayChange?.(option);
                }}
              >
                <WaveMark />
                {option}
              </a>
            ))}
            <a href="#contact">
              <WaveMark />
              contacts
            </a>
          </nav>
          <p className="hero-about">
            Textile Artist & Designer, Educator <br /> Facilitating Creative &
            Social Projects
          </p>
        </aside>
        <span className="work-dot hero-dot-start" aria-hidden="true" />
        <p className="hero-mark hero-mark-about">
          <span className="work-dot" aria-hidden="true" />
          about me
        </p>
      </div>
      <div className="hero-copy-row">
        <p className="hero-fullname">Ieva Keliauskaitė - Mališauskė</p>
        <DescriptionPulse />
      </div>
      <div className="hero-bottom">
        <HeroVideo
          className="hero-media-land"
          src="/video/malikeli_hero_small.mp4"
          poster={HERO_POSTERS["/video/malikeli_hero_small.mp4"]}
        />
        <p className="hero-mark hero-works-mark" id={display}>
          <span className="work-dot" aria-hidden="true" />
          {display}
        </p>
      </div>

      <ul className="hero-filters" aria-label="Section">
        {DISPLAY_OPTIONS.map((option) => (
          <li key={option}>
            <FilterButton
              active={display === option}
              onClick={() => onDisplayChange?.(option)}
            >
              {option}
            </FilterButton>
          </li>
        ))}
      </ul>
      {display === "works" ? (
        <ul className="hero-filters" aria-label="Work filters">
          {FILTERS.map((filter) => (
            <li key={filter}>
            <FilterButton
              active={activeFilter === filter}
              tone={filter === "fresh" ? "fresh" : undefined}
              onClick={() =>
                onFilterChange?.(activeFilter === filter ? "" : filter)
              }
            >
                {filter}
              </FilterButton>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
