import { useState } from "react";
import { Link } from "react-router-dom";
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
const setSlowPlay = (event) => {
  event.currentTarget.playbackRate = SLOW_RATE;
};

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
        <div className="hero-media">
          <video
            className="hero-video"
            src={assetSrc(heroSrc)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlay={setSlowPlay}
          />
        </div>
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
        <div className="hero-media hero-media-land">
          <video
            className="hero-video"
            src={assetSrc("/video/malikeli_hero_small.mp4")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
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
