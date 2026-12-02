import { httpsHref } from "../../lib/safe.js";
import PretextLetters from "../PretextLetters/PretextLetters.jsx";
import WaveMark from "../WaveMark/WaveMark.jsx";
import "../GalleryItem/GalleryItem.css";
import "./ArchiveItem.css";

export default function ArchiveItem({
  title,
  year,
  detail,
  body,
  href,
  heading = "h2",
}) {
  const link = httpsHref(href);

  return (
    <article className="work is-listing">
      <div className="work-copy">
        <div className="work-copy-inner">
          <div className="work-text work-text-archive">
            {heading === "h3" ? (
              <h3 className="work-heading">{title}</h3>
            ) : (
              <PretextLetters as="h2" className="work-heading" text={title} />
            )}
            {detail ? <p className="work-listing-detail">{detail}</p> : null}
            {body ? <p className="work-listing-body">{body}</p> : null}
            {link ? (
              <a
                className="listing-more"
                href={link}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WaveMark />
                source link
              </a>
            ) : null}
          </div>
          <span className="work-dot" aria-hidden="true" />
          <p className="work-date">{year}</p>
        </div>
      </div>
    </article>
  );
}
