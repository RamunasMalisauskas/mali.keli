import { Link } from "react-router-dom";
import Footer from "../Footer/Footer.jsx";
import PageMeta from "../PageMeta/PageMeta.jsx";
import WaveMark from "../WaveMark/WaveMark.jsx";
import "../../App.css";
import "../Cv/Cv.css";
import "./InfoPage.css";

export default function InfoPage({ title, path, children }) {
  return (
    <div className="page page-cv">
      <PageMeta path={path} />
      <div className="spine" aria-hidden="true" />
      <header className="cv-head">
        <nav className="hero-nav cv-nav" aria-label="Page">
          <Link to="/">
            <WaveMark />
            home
          </Link>
          <Link to="/about">
            <WaveMark />
            about
          </Link>
          <Link to="/cv">
            <WaveMark />
            cv
          </Link>
          <a href="/#contact">
            <WaveMark />
            contacts
          </a>
          <Link to="/terms">
            <WaveMark />
            terms
          </Link>
        </nav>
      </header>
      <article className="work is-listing cv-about info-page">
        <div className="work-copy">
          <div className="work-copy-inner">
            <div className="work-text">
              <h1 className="hero-fullname">{title}</h1>
              <div className="info-body">{children}</div>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
}
