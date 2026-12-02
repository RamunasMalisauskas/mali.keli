import { useEffect, useState } from "react";
import { exhibitions } from "../../data/exhibitions.js";
import { press } from "../../data/press.js";
import { works as fallbackWorks } from "../../data/works.js";
import { workMatchesFilter } from "../../lib/display.js";
import { fetchWorks, normalizeWork, orderWorks } from "../../lib/sheet.js";
import ArchiveItem from "../ArchiveItem/ArchiveItem.jsx";
import GalleryItem from "../GalleryItem/GalleryItem.tsx";

function byYearDesc(left, right) {
  return Number(right.year) - Number(left.year);
}

function exhibitionDetail(item) {
  return [item.organisation, item.city, item.country, item.type]
    .filter(Boolean)
    .join(" · ");
}

const exhibitionItems = [...exhibitions].sort(byYearDesc);
const pressItems = [...press].sort(byYearDesc);

function useWorks() {
  const [works, setWorks] = useState(() =>
    orderWorks(fallbackWorks.map(normalizeWork)),
  );

  useEffect(() => {
    let ignore = false;
    fetchWorks()
      .then((next) => {
        if (!ignore && next.length) setWorks(next);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  return works;
}

export default function Gallery({ display, filter }) {
  const works = useWorks();

  if (display === "exhibitions") {
    return (
      <main>
        {exhibitionItems.map((item, index) => (
          <ArchiveItem
            key={`${item.year}-${item.title}-${index}`}
            title={item.title}
            year={item.year}
            detail={exhibitionDetail(item)}
          />
        ))}
      </main>
    );
  }

  if (display === "press") {
    return (
      <main>
        {pressItems.map((item, index) => (
          <ArchiveItem
            key={`${item.year}-${item.outlet}-${index}`}
            title={item.outlet}
            year={item.year}
            detail={item.description}
            href={item.url}
          />
        ))}
      </main>
    );
  }

  return (
    <main>
      {works
        .filter((work) => workMatchesFilter(work, filter))
        .map((work) => (
          <GalleryItem key={work.id} work={work} />
        ))}
    </main>
  );
}
