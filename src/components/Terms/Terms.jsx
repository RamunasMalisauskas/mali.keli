import { footer } from "../../data/footer.js";
import { mailtoHref } from "../../lib/safe.js";
import InfoPage from "../InfoPage/InfoPage.jsx";

export default function Terms() {
  const mail = mailtoHref(footer.email);

  return (
    <InfoPage title="Terms of use" path="/terms">
      <p>
        This website presents the artistic work of {footer.studio} (MALI.KELI).
      </p>
      <p>
        Images, video, text and design are copyright of the artist unless
        another credit is given. You may view the site and share links. Do not
        copy, train models on, or commercially reuse the work without written
        permission.
      </p>
      <p>
        Contact: {mail ? <a href={mail}>{footer.email}</a> : footer.email}.
      </p>
    </InfoPage>
  );
}
