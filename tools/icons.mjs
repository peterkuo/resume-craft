// Pure-Node PNG generator for Resume Craft icons (A4 document emblem on pine green).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function inRoundRect(x, y, rx, ry, rw, rh, rad) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + rad, Math.min(x, rx + rw - rad));
  const cy = Math.max(ry + rad, Math.min(y, ry + rh - rad));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= rad * rad;
}

function blend(bg, fg, alpha) {
  return [
    Math.round(bg[0] * (1 - alpha) + fg[0] * alpha),
    Math.round(bg[1] * (1 - alpha) + fg[1] * alpha),
    Math.round(bg[2] * (1 - alpha) + fg[2] * alpha)
  ];
}

const BG = [0x2d, 0x54, 0x46];        // #2d5446 pine green
const BG_LIGHT = [0x38, 0x67, 0x56];  // subtle diagonal glow
const PAPER = [0xff, 0xfe, 0xf9];     // #fffef9 warm ivory sheet
const FOLD = [0xdf, 0xe7, 0xe3];      // folded corner shadow
const ACCENT = [0x2d, 0x54, 0x46];    // header name bar
const BAR_SOFT = [0x94, 0xaa, 0xa1];  // secondary line
const LINE = [0xc9, 0xd1, 0xcd];      // body text lines

function pixelColor(u, v) {
  const t = Math.max(0, Math.min(1, (1 - u * 0.5 - v * 0.5) * 0.9));
  let col = blend(BG, BG_LIGHT, t * 0.65);

  // Subtle shadow offset behind sheet
  if (inRoundRect(u, v, 0.255, 0.165, 0.52, 0.70, 0.045)) {
    col = blend(col, [0x15, 0x2a, 0x23], 0.35);
  }

  // Main A4 sheet
  const sx = 0.24, sy = 0.15, sw = 0.52, sh = 0.70;
  const foldSize = 0.13;
  if (inRoundRect(u, v, sx, sy, sw, sh, 0.04)) {
    const inCornerCut = (u - (sx + sw - foldSize)) + ((sy + foldSize) - v) > foldSize;
    if (!inCornerCut) {
      col = PAPER;
      // Folded triangle flap
      if (u >= sx + sw - foldSize && v <= sy + foldSize) {
        if ((u - (sx + sw - foldSize)) + (v - sy) <= foldSize) {
          col = FOLD;
        }
      }
      // Resume header bar
      if (inRoundRect(u, v, 0.31, 0.255, 0.25, 0.046, 0.015)) col = ACCENT;
      // Subtitle line
      if (inRoundRect(u, v, 0.31, 0.325, 0.17, 0.022, 0.01)) col = BAR_SOFT;
      // Thin divider
      if (u >= 0.31 && u <= 0.69 && v >= 0.382 && v <= 0.396) col = FOLD;
      // Section 1 heading + bullets
      if (inRoundRect(u, v, 0.31, 0.435, 0.14, 0.024, 0.01)) col = ACCENT;
      if (inRoundRect(u, v, 0.31, 0.482, 0.38, 0.024, 0.01)) col = LINE;
      if (inRoundRect(u, v, 0.31, 0.528, 0.33, 0.024, 0.01)) col = LINE;
      if (inRoundRect(u, v, 0.31, 0.574, 0.36, 0.024, 0.01)) col = LINE;
      // Section 2 heading + bullets
      if (inRoundRect(u, v, 0.31, 0.642, 0.16, 0.024, 0.01)) col = ACCENT;
      if (inRoundRect(u, v, 0.31, 0.689, 0.38, 0.024, 0.01)) col = LINE;
      if (inRoundRect(u, v, 0.31, 0.735, 0.27, 0.024, 0.01)) col = LINE;
    }
  }
  return col;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const rowBytes = n * 3 + 1;
  const data = Buffer.alloc(rowBytes * n);
  const subs = n >= 512 ? [0.5] : [0.25, 0.75]; // 2x2 SSAA on smaller icons
  for (let y = 0; y < n; y++) {
    const rowOff = y * rowBytes;
    data[rowOff] = 0;
    for (let x = 0; x < n; x++) {
      let r = 0, g = 0, b = 0;
      for (const sy of subs) {
        for (const sx of subs) {
          const c = pixelColor((x + sx) / n, (y + sy) / n);
          r += c[0]; g += c[1]; b += c[2];
        }
      }
      const denom = subs.length * subs.length;
      const off = rowOff + 1 + x * 3;
      data[off] = Math.round(r / denom);
      data[off + 1] = Math.round(g / denom);
      data[off + 2] = Math.round(b / denom);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
