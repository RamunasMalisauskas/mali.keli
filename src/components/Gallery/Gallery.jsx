import { useEffect, useState } from "react";
import { exhibitions as fallbackExhibitions } from "../../data/exhibitions.js";
import { press as fallbackPress } from "../../data/press.js";
import { works as fallbackWorks } from "../../data/works.js";
import { workMatchesFilter } from "../../lib/display.js";
import { workAnchor } from "../../lib/safe.js";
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
import "./Gallery.css";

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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetchSheet()
      .then((next) => {
        if (ignore) return;
        if (next.works.length) setWorks(next.works);
        if (next.press.length) setPressItems(next.press);
        if (next.exhibitions.length) setExhibitionItems(next.exhibitions);
      })
      .catch(() => {})
      .finally(() => {
        if (!ignore) setReady(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return { works, pressItems, exhibitionItems, ready };
}

export default function Gallery({
  display,
  filter,
  workHash = "",
  onOpenWork,
  onCloseWork,
}) {
  const { works, pressItems, exhibitionItems, ready } = useSheetLists();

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

  const hashedWork = workHash
    ? works.find((work) => workAnchor(work.url, work.id) === workHash)
    : null;

  if (workHash && !hashedWork && !ready) {
    return (
      <main>
        <h2 className="works-status">working...</h2>
      </main>
    );
  }

  return (
    <main>
      {works
        .filter(
          (work) =>
            workMatchesFilter(work, filter) ||
            workAnchor(work.url, work.id) === workHash,
        )
        .map((work) => {
          const anchor = workAnchor(work.url, work.id);
          return (
            <GalleryItem
              key={anchor || work.id}
              work={work}
              open={Boolean(anchor) && workHash === anchor}
              onToggle={() =>
                workHash === anchor ? onCloseWork?.() : onOpenWork?.(anchor)
              }
            />
          );
        })}
    </main>
  );
}
