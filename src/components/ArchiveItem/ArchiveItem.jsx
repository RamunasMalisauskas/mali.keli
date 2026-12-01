import PretextLetters from "../PretextLetters/PretextLetters.jsx";
import "../GalleryItem/GalleryItem.css";
import "./ArchiveItem.css";

export default function ArchiveItem({ title, year, detail }) {
  return (
    <article className="work is-listing">
      <div className="work-copy">
        <div className="work-copy-inner">
          <div className="work-text">
            <PretextLetters as="h2" text={title} />
            {detail ? <p className="work-listing-detail">{detail}</p> : null}
          </div>
          <span className="work-dot" aria-hidden="true" />
          <p className="work-date">{year}</p>
        </div>
      </div>
    </article>
  );
}
