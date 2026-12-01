import { Link } from "react-router-dom";
import { cv } from "../../data/cv.js";
import { DISPLAY_OPTIONS } from "../../lib/display.js";
import ArchiveItem from "../ArchiveItem/ArchiveItem.jsx";
import DescriptionPulse from "../DescriptionPulse/DescriptionPulse.jsx";
import Footer from "../Footer/Footer.jsx";
import WaveMark from "../WaveMark/WaveMark.jsx";
import "../../App.css";
import "./Cv.css";

const profile = Array.isArray(cv) ? cv[0] : cv;

function yearRange(start, end) {
  if (start == null && end == null) return "";
  const from = String(start ?? "").slice(0, 4);
  const to =
    end === "present" || end == null ? "present" : String(end).slice(0, 4);
  if (!from) return to;
  return from === to ? from : `${from}\n↓\n${to}`;
}

function formatDuration(duration) {
  if (!duration) return "";
  const years = String(duration).match(/\d+\s+years?/i)?.[0];
  const months = String(duration).match(/\d+\s+months?/i)?.[0];
  return [years, months].filter(Boolean).join("\n");
}

function roleWhen(role) {
  return [yearRange(role.start, role.end), formatDuration(role.duration)]
    .filter(Boolean)
    .join("\n");
}

function SectionMark({ id, children }) {
  return (
    <p className="hero-mark cv-mark" id={id}>
      <span className="work-dot" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function Cv() {
  const experience = profile?.experience ?? [];
  const education = profile?.education ?? [];
  const skills = profile?.skills ?? {};

  return (
    <div className="page page-cv">
      <div className="spine" aria-hidden="true" />
      <header className="cv-head">
        <nav className="hero-nav cv-nav" aria-label="Page">
          <a href="/">
            <WaveMark />
            home
          </a>
        </nav>
        <nav className="hero-nav cv-nav" aria-label="Page">
          <a href="#contact">
            <WaveMark />
            contacts
          </a>
        </nav>
      </header>
      <article className="work is-listing cv-about">
        <div className="work-copy">
          <div className="work-copy-inner">
            <div className="work-text">
              <p className="hero-fullname">Ieva Keliauskaitė - Mališauskė</p>
              <DescriptionPulse />
            </div>
          </div>
        </div>
      </article>
      <main>
        {experience.length ? (
          <section className="cv-section">
            <SectionMark id="cv">experience</SectionMark>
            {experience.map((org) => (
              <div className="cv-job" key={org.organisation}>
                <ArchiveItem
                  title={org.organisation}
                  year={formatDuration(org.duration)}
                />
                {org.roles.map((role) => (
                  <ArchiveItem
                    key={`${org.organisation}-${role.title}-${role.start}`}
                    heading="h3"
                    title={role.title}
                    year={yearRange(role.start, role.end)}
                    detail={role.location}
                    body={role.description}
                  />
                ))}
              </div>
            ))}
          </section>
        ) : null}
        {education.length ? (
          <section className="cv-section">
            <SectionMark id="education">education</SectionMark>
            {education.map((item) => (
              <ArchiveItem
                key={`${item.institution}-${item.start}`}
                title={item.institution}
                year={yearRange(item.start, item.end)}
                detail={[item.degree, item.field].filter(Boolean).join(" · ")}
              />
            ))}
          </section>
        ) : null}
        {skills.top_skills?.length || skills.languages?.length ? (
          <section className="cv-section">
            <SectionMark id="skills">skills</SectionMark>
            {skills.top_skills?.length ? (
              <ArchiveItem
                title="Top skills"
                detail={skills.top_skills.join(" · ")}
              />
            ) : null}
            {skills.languages?.length ? (
              <ArchiveItem
                title="Languages"
                detail={skills.languages.join(" · ")}
              />
            ) : null}
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
