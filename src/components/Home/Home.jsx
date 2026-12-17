import { lazy, Suspense, useEffect, useState } from "react";
import { useDisplay } from "../../lib/display.js";
import Footer from "../Footer/Footer.jsx";
import Landing from "../Landing/Landing.jsx";
import PageMeta from "../PageMeta/PageMeta.jsx";
import "../Gallery/Gallery.css";
import "../../App.css";

const Gallery = lazy(() => import("../Gallery/Gallery.jsx"));

export default function Home() {
  const { display, workHash, showDisplay, openWork, closeWork } = useDisplay();
  const [filter, setFilter] = useState("");

  useEffect(() => {
    import("../Gallery/Gallery.jsx");
  }, []);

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
      <Suspense
        fallback={
          workHash ? <h2 className="works-status">working...</h2> : null
        }
      >
        <Gallery
          display={display}
          filter={filter}
          workHash={workHash}
          onOpenWork={openWork}
          onCloseWork={closeWork}
        />
      </Suspense>
      <Footer />
    </div>
  );
}
