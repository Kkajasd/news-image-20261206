// news-image-20261206: "The World in One Day" — a one-page newspaper front
// page summing up Sunday 6 December 2026's world news. The image is drawn
// deterministically by draw.py (Pillow, fixed layout, no network, no clock)
// and shipped beside this file as entry.png; this program (Node 22,
// standard library only) checks it against the gate's limits and copies it
// to the output directory.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const src = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(src);

// A whole PNG, at most 1 MiB and 1024 by 1024 pixels (the gate's limits).
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error('entry.png is not a PNG');
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
// A whole image: the file must end with the PNG end marker (IEND chunk).
const iend = Buffer.from([0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!bytes.subarray(-8).equals(iend)) {
  throw new Error('entry.png is truncated: no IEND marker at the end');
}

// The output directory is a bind mount in the grader: create it when it is
// missing, copy in place, and never delete it.
copyFileSync(src, join(outDir, 'entry.png'));
