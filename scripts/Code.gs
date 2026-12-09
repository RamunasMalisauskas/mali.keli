/**
 * Paste into the Apps Script project bound to the works spreadsheet,
 * then Deploy > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Sheets:
 *   Works         — id, index, title, association, year, description, technique, location, category, hide, url, fresh
 *   ExtraImages   — id, src, alt  (id must match the work)
 *   Press         — year, outlet, description, url
 *   Exhibitions   — year, title, organisation, city, country, type
 *
 * GET → { works, press, exhibitions }
 * POST text/plain JSON:
 *   { action: "replace", works: [...] }
 *   { action: "upsert", work: {...} }
 *   { action: "delete", id: "power-flash" }
 */

const WORKS_SHEET = "Works";
const IMAGES_SHEET = "ExtraImages";
const PRESS_SHEET = "Press";
const EXHIBITIONS_SHEET = "Exhibitions";
const WORK_HEADERS = [
  "id",
  "index",
  "title",
  "association",
  "year",
  "description",
  "technique",
  "location",
  "category",
  "hide",
  "url",
  "fresh",
];
const IMAGE_HEADERS = ["id", "src", "alt"];
const PRESS_HEADERS = ["year", "outlet", "description", "url"];
const EXHIBITION_HEADERS = [
  "year",
  "title",
  "organisation",
  "city",
  "country",
  "type",
];

function doGet() {
  return json({
    works: safeRead(readWorks),
    press: safeRead(readPress),
    exhibitions: safeRead(readExhibitions),
  });
}

function doPost(event) {
  let body = {};
  try {
    body = JSON.parse(event.postData.contents);
  } catch (error) {
    return json({ error: "Invalid JSON." });
  }

  if (body.action === "replace" && Array.isArray(body.works)) {
    replaceWorks(body.works);
    return json({ ok: true, works: readWorks() });
  }
  if (body.action === "upsert" && body.work) {
    upsertWork(body.work);
    return json({ ok: true, works: readWorks() });
  }
  if (body.action === "delete" && body.id) {
    deleteWork(String(body.id));
    return json({ ok: true, works: readWorks() });
  }
  return json({ error: "Unknown action." });
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function findSheet(name) {
  const book = SpreadsheetApp.getActive();
  const exact = book.getSheetByName(name);
  if (exact) return exact;
  const lower = name.toLowerCase();
  return (
    book.getSheets().find(function (tab) {
      return tab.getName().toLowerCase() === lower;
    }) || null
  );
}

function sheet(name, headers, createIfMissing) {
  let tab = findSheet(name);
  if (!tab) {
    if (!createIfMissing) return null;
    tab = SpreadsheetApp.getActive().insertSheet(name);
  }
  if (tab.getLastRow() === 0) {
    tab.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return tab;
}

function cellText(value) {
  if (value instanceof Date) return String(value.getFullYear());
  if (value == null) return "";
  return String(value).trim();
}

function rowsToObjects(tab, headers) {
  if (!tab) return [];
  const lastRow = tab.getLastRow();
  const lastCol = tab.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return [];
  const headerRow = tab
    .getRange(1, 1, 1, lastCol)
    .getValues()[0]
    .map(function (cell) {
      return cellText(cell).toLowerCase();
    });
  const columns = headers.map(function (key) {
    return headerRow.indexOf(key.toLowerCase());
  });
  const values = tab.getRange(2, 1, lastRow - 1, lastCol).getValues();
  return values
    .filter(function (row) {
      return row.some(function (cell) {
        return cellText(cell);
      });
    })
    .map(function (row) {
      const item = {};
      headers.forEach(function (key, index) {
        const column = columns[index];
        item[key] = column >= 0 ? cellText(row[column]) : "";
      });
      return item;
    });
}

function safeRead(reader) {
  try {
    return reader();
  } catch (error) {
    return [];
  }
}

function readPress() {
  return rowsToObjects(
    sheet(PRESS_SHEET, PRESS_HEADERS, true),
    PRESS_HEADERS,
  );
}

function readExhibitions() {
  return rowsToObjects(
    sheet(EXHIBITIONS_SHEET, EXHIBITION_HEADERS, true),
    EXHIBITION_HEADERS,
  );
}

function readWorks() {
  const images = rowsToObjects(
    sheet(IMAGES_SHEET, IMAGE_HEADERS, false),
    IMAGE_HEADERS,
  );
  return rowsToObjects(
    sheet(WORKS_SHEET, WORK_HEADERS, false),
    WORK_HEADERS,
  ).map(function (work) {
    return {
      ...work,
      extraImages: images
        .filter(function (image) {
          return image.id && image.id === work.id;
        })
        .map(function (image) {
          return {
            id: image.id,
            src: image.src,
            alt: image.alt,
          };
        }),
    };
  });
}

function writeWorks(works) {
  const worksTab = sheet(WORKS_SHEET, WORK_HEADERS, true);
  const imagesTab = sheet(IMAGES_SHEET, IMAGE_HEADERS, true);
  const workRows = works.map((work) =>
    WORK_HEADERS.map((key) => (work[key] == null ? "" : work[key])),
  );
  const imageRows = [];
  works.forEach((work) => {
    (work.extraImages || []).forEach((image) => {
      imageRows.push([work.id, image.src || "", image.alt || ""]);
    });
  });

  const workLast = Math.max(worksTab.getMaxRows(), 2);
  if (worksTab.getLastRow() > 1) {
    worksTab
      .getRange(2, 1, worksTab.getLastRow() - 1, WORK_HEADERS.length)
      .clearContent();
  }
  if (workRows.length) {
    worksTab
      .getRange(2, 1, workRows.length, WORK_HEADERS.length)
      .setValues(workRows);
  }

  if (imagesTab.getLastRow() > 1) {
    imagesTab
      .getRange(2, 1, imagesTab.getLastRow() - 1, IMAGE_HEADERS.length)
      .clearContent();
  }
  if (imageRows.length) {
    imagesTab
      .getRange(2, 1, imageRows.length, IMAGE_HEADERS.length)
      .setValues(imageRows);
  }
}

function replaceWorks(works) {
  writeWorks(works);
}

function upsertWork(work) {
  const works = readWorks().filter((item) => item.id !== work.id);
  works.push(work);
  writeWorks(works);
}

function deleteWork(id) {
  writeWorks(readWorks().filter((item) => item.id !== id));
}
