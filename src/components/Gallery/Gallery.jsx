import { useEffect, useState } from "react";
import { exhibitions as fallbackExhibitions } from "../../data/exhibitions.js";
import { press as fallbackPress } from "../../data/press.js";
import { works as fallbackWorks } from "../../data/works.js";
import { workMatchesFilter } from "../../lib/display.js";
import {
  byYearDesc,
  fetchSheet,
  normalizeExhibition,
  normalizePress,
  normalizeWork,
  orderWorks,
} from "../../lib/sheet.js";
import ArchiveItem from "../ArchiveItem/ArchiveItem.jsx";
import GalleryItem from "../GalleryItem/GalleryItem.tsx";

function exhibitionDetail(item) {
  return [item.organisation, item.city, item.country, item.type]
    .filter(Boolean)
    .join(" · ");
}

function useSheetLists() {
  const [works, setWorks] = useState(() =>
    orderWorks(fallbackWorks.map(normalizeWork)),
  );
  const [pressItems, setPressItems] = useState(() =>
    fallbackPress.map(normalizePress).sort(byYearDesc),
  );
  const [exhibitionItems, setExhibitionItems] = useState(() =>
    fallbackExhibitions.map(normalizeExhibition).sort(byYearDesc),
  );

  useEffect(() => {
    let ignore = false;
    fetchSheet()
      .then((next) => {
        if (ignore) return;
        if (next.works.length) setWorks(next.works);
        if (next.press.length) setPressItems(next.press);
        if (next.exhibitions.length) setExhibitionItems(next.exhibitions);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  return { works, pressItems, exhibitionItems };
}

export default function Gallery({ display, filter }) {
  const { works, pressItems, exhibitionItems } = useSheetLists();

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
