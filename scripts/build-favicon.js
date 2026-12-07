import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const DIR = "public/images/favicon";
const SVG = join(DIR, "favicon.svg");

const png = (size) =>
  sharp(SVG).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const png16 = await png(16);
const png32 = await png(32);

function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map((buf, index) => {
    const size = index === 0 ? 16 : 32;
    const entry = Buffer.alloc(16);
    entry[0] = size;
    entry[1] = size;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += buf.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...pngs]);
}

await writeFile(join(DIR, "favicon.ico"), ico([png16, png32]));
await writeFile(join(DIR, "apple-touch-icon.png"), await png(180));
await writeFile(join(DIR, "web-app-manifest-192x192.png"), await png(192));
await writeFile(join(DIR, "web-app-manifest-512x512.png"), await png(512));
console.log("favicon files written");
