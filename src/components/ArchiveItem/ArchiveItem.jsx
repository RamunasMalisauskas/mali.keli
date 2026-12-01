import PretextLetters from "../PretextLetters/PretextLetters.jsx";
import "../GalleryItem/GalleryItem.css";
import "./ArchiveItem.css";

export default function ArchiveItem({
  title,
  year,
  detail,
  body,
  heading = "h2",
}) {
  return (
    <article className="work is-listing">
      <div className="work-copy">
        <div className="work-copy-inner">
          {heading === "h3" ? (
            <h3 className="work-heading">{title}</h3>
          ) : (
            <PretextLetters as="h2" className="work-heading" text={title} />
          )}
          {detail || body ? (
            <div className="work-text">
              {detail ? <p className="work-listing-detail">{detail}</p> : null}
              {body ? <p className="work-listing-body">{body}</p> : null}
            </div>
          ) : null}
          <span className="work-dot" aria-hidden="true" />
          <p className="work-date">{year}</p>
        </div>
      </div>
    </article>
  );
}
