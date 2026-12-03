/**
 * Profile pictures: only small WebP or JPEG files, and their metadata (EXIF: place, camera,
 * date; XMP; comments) is removed here, whatever the app sent. No image library needed: the
 * pixels are kept as they are, only the metadata blocks are dropped.
 */
export const PHOTO_MAX_BYTES = 200 * 1024;

export type PhotoType = "webp" | "jpg";

export function photoTypeOf(b: Buffer): PhotoType | null {
  if (b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  return null;
}

/** JPEG: keeps the image segments, drops APP1-APP15 (EXIF, XMP...) and comments. */
function cleanJpeg(b: Buffer): Buffer | null {
  const out: Buffer[] = [b.subarray(0, 2)];
  let i = 2;
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1]!;
    if (marker === 0xda) {
      out.push(b.subarray(i)); // start of scan: the image data up to the end
      return Buffer.concat(out);
    }
    const len = b.readUInt16BE(i + 2);
    if (len < 2 || i + 2 + len > b.length) return null;
    const metadata = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
    if (!metadata) out.push(b.subarray(i, i + 2 + len));
    i += 2 + len;
  }
  return null;
}

/** WebP: rebuilds the RIFF file without its EXIF and XMP chunks, and clears their flags. */
function cleanWebp(b: Buffer): Buffer | null {
  const chunks: Buffer[] = [];
  let i = 12;
  while (i + 8 <= b.length) {
    const id = b.toString("ascii", i, i + 4);
    const size = b.readUInt32LE(i + 4);
    const end = i + 8 + size + (size % 2);
    if (end > b.length + 1) return null;
    const chunk = Buffer.from(b.subarray(i, Math.min(end, b.length)));
    if (id === "VP8X" && chunk.length > 8) chunk[8] = chunk[8]! & ~0x0c; // no EXIF, no XMP
    if (id !== "EXIF" && id !== "XMP ") chunks.push(chunk);
    i = end;
  }
  if (!chunks.length) return null;
  const body = Buffer.concat(chunks);
  const head = Buffer.alloc(12);
  head.write("RIFF", 0, "ascii");
  head.writeUInt32LE(body.length + 4, 4);
  head.write("WEBP", 8, "ascii");
  return Buffer.concat([head, body]);
}

/** The cleaned picture, or null if it is not an accepted image. */
export function cleanPhoto(b: Buffer): { type: PhotoType; bytes: Buffer } | null {
  if (b.length === 0 || b.length > PHOTO_MAX_BYTES) return null;
  const type = photoTypeOf(b);
  const bytes = type === "jpg" ? cleanJpeg(b) : type === "webp" ? cleanWebp(b) : null;
  return type && bytes ? { type, bytes } : null;
}
