import { useState } from "react";
import { useDisplay } from "../../lib/display.js";
import Footer from "../Footer/Footer.jsx";
import Gallery from "../Gallery/Gallery.jsx";
import Landing from "../Landing/Landing.jsx";
import PageMeta from "../PageMeta/PageMeta.jsx";
import "../../App.css";

export default function Home() {
  const { display, workHash, showDisplay, openWork, closeWork } = useDisplay();
  const [filter, setFilter] = useState("");

  return (
    <div className="page">
      <PageMeta path="/" />
      <div className="spine" aria-hidden="true" />
      <Landing
        display={display}
        onDisplayChange={showDisplay}
        activeFilter={filter}
        onFilterChange={setFilter}
      />
      <Gallery
        display={display}
        filter={filter}
        workHash={workHash}
        onOpenWork={openWork}
        onCloseWork={closeWork}
      />
      <Footer />
    </div>
  );
}
