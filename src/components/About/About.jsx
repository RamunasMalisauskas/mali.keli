import { Link } from "react-router-dom";
import { footer } from "../../data/footer.js";
import { mailtoHref } from "../../lib/safe.js";
import InfoPage from "../InfoPage/InfoPage.jsx";

export default function About() {
  const mail = mailtoHref(footer.email);

  return (
    <InfoPage title="About" path="/about">
      <p>
        {footer.studio} is a textile artist, designer and educator based in
        Vilnius, Lithuania.
      </p>
      <p>
        Textile Artist &amp; Designer, Educator. Facilitating Creative &amp;
        Social Projects.
      </p>
      <p>
        {footer.tagline}. The studio began as a zero-waste fashion practice and
        grew into interdisciplinary work with textiles, cyanotype, costume,
        installation and community projects.
      </p>
      <p>
        <Link to="/cv">Read the CV</Link>
        {mail ? (
          <>
            {" "}
            or <a href={mail}>{footer.email}</a>
          </>
        ) : null}
        .
      </p>
    </InfoPage>
  );
}
