"use client";

import { useCallback, useEffect, useRef, useState } from "react";
// @ts-ignore -- gifenc ships without types
import { GIFEncoder, quantize, applyPalette } from "gifenc";
import type { ReactNode } from "react";

import localFont from "next/font/local";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
// Served from the public/ folder.
const GDG_LOGO = "/gdg-logo.png";
const WOC_LOGO = "/woc-logo.png";

const chakra = Chakra_Petch({ subsets: ["latin"], weight: ["400", "500", "700"] });

const code = JetBrains_Mono({ subsets: ["latin"], weight: ["700"] });

const kleemax = localFont({
  src: "../../public/fonts/kleemaxdemo.ttf",
  display: "block",
  adjustFontFallback: false,
});

type Participant = {
  name: string;
  mascot: "female" | "male" | "neutral";
  githubUsername?: string | null;
  languages?: { name: string; percentage: number }[];
};

const GITHUB_ICON =
  "M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.02.75 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z";

const W = 1200, H = 850, LOOP = 6, TAU = Math.PI * 2;
type Ctx = CanvasRenderingContext2D;
type Img = HTMLImageElement | null;
type Assets = { flake: Img; gdg: Img; woc: Img; mascot: Img; title: string; font: string };

const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
// Three depths of snow: 0 far, 1 middle, 2 near and out of focus.
const SNOW = Array.from({ length: 60 }, (_, i) => {
  const z = i < 34 ? 0 : i < 44 ? 1 : 2;
  return { z, x: rand(i) * W, y: rand(i + 999) * H, r: [1.8, 3, 5][z] * (0.6 + rand(i + 5)) };
});

function loadImage(src: string) {
  return new Promise<Img>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function grad(c: Ctx, x0: number, y0: number, x1: number, y1: number, ...colors: string[]) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
  return g;
}

function oval(c: Ctx, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, a = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, a, 0, TAU);
  c.fill();
}

function ball(c: Ctx, x: number, y: number, r: number, light: string, dark: string) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.05, x, y, r * 1.2);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
}

function box(c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], fill?: string | CanvasGradient, line?: string | CanvasGradient) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (line) { c.strokeStyle = line; c.lineWidth = 2; c.stroke(); }
}

// Short strokes following the body shape give a soft, feathered surface.
function feathers(c: Ctx, cx: number, cy: number, rx: number, ry: number, color: string, n: number) {
  c.strokeStyle = color;
  c.lineWidth = 1.3;
  c.lineCap = "round";
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const a = rand(i + rx) * TAU, d = Math.sqrt(rand(i + ry + 40));
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a) * 5, y + 3, x + Math.cos(a) * 7, y + 9);
  }
  c.stroke();
}

function penguin(c: Ctx, kind: Participant["mascot"], p: number, hop: number) {
  const [light, dark] = kind === "female" ? ["#FFB9DC", "#D9468F"] : kind === "male" ? ["#8CC4FF", "#1F5FD0"] : ["#9BF2DE", "#158F86"];
  const breathe = Math.sin(p * TAU * 2);
  c.save();
  c.translate(0, -hop * 28);
  c.rotate(Math.sin(p * TAU) * 0.025);
  c.scale(1 - breathe * 0.006, 1 + breathe * 0.01);
  const coat = ball(c, 0, 10, 130, "#5576B8", "#0B1430");
  for (const s of [-1, 1]) {
    oval(c, s * 45, 135, 30, 13, ball(c, s * 45, 135, 30, "#FFD27A", "#E5761A"));
    const lift = s > 0 ? hop * 0.9 + Math.max(0, Math.sin(p * TAU * 3)) * 0.2 : 0;
    oval(c, s * 100, 48 - lift * 30, 21, 62, coat, s * (0.5 + lift));
  }
  oval(c, 0, 45, 105, 98, coat);
  oval(c, 0, 62, 76, 74, ball(c, 0, 62, 80, "#FFFFFF", "#B9CFF2"));
  feathers(c, 0, 66, 70, 66, "rgba(130,160,215,.25)", 130);
  oval(c, 0, -45, 100, 90, coat);
  feathers(c, 0, -45, 94, 84, "rgba(160,190,255,.16)", 180);
  const face = ball(c, 0, -30, 90, "#FFFFFF", "#CFE0FA");
  oval(c, -34, -36, 47, 52, face);
  oval(c, 34, -36, 47, 52, face);
  oval(c, 0, -10, 62, 42, face);
  const blink = (p > 0.3 && p < 0.33) || (p > 0.8 && p < 0.83);
  for (const s of [-1, 1]) {
    const x = s * 36;
    if (blink) {
      c.strokeStyle = "#0A1126"; c.lineWidth = 5;
      c.beginPath(); c.arc(x, -42, 17, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    } else {
      oval(c, x, -36, 23, 27, ball(c, x, -18, 30, "#3F7BD9", "#050A1C"));
      oval(c, x, -36, 13, 16, "#050A1C");
      oval(c, x - 8, -47, 8, 9, "#FFFFFF");
      oval(c, x + 8, -24, 4, 4, "rgba(255,255,255,.85)");
      if (kind === "female") {
        c.strokeStyle = "#0A1126"; c.lineWidth = 4;
        c.beginPath(); c.moveTo(x + s * 18, -54); c.lineTo(x + s * 31, -63); c.stroke();
      }
    }
    oval(c, s * 61, -6, 16, 9, "rgba(255,110,160,.4)");
  }
  oval(c, 0, -2, 20, 13, ball(c, 0, -2, 20, "#FFE09A", "#EE8020"));
  c.strokeStyle = "rgba(140,60,10,.6)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-14, -1); c.quadraticCurveTo(0, 7, 14, -1); c.stroke();
  // knitted scarf
  const wool = grad(c, 0, 25, 0, 68, light, dark);
  box(c, -86, 28, 172, 36, 18, wool);
  box(c, 34, 50, 36, 74 + breathe * 3, 12, wool);
  c.fillStyle = "rgba(255,255,255,.35)";
  for (let x = -74; x < 80; x += 14) c.fillRect(x, 33, 4, 26);
  c.fillRect(34, 100, 36, 7);
  if (kind === "female") {
    c.strokeStyle = dark; c.lineWidth = 11;
    c.beginPath(); c.arc(0, -48, 100, Math.PI, TAU); c.stroke();
    for (const s of [-1, 1]) {
      oval(c, s * 99, -42, 25, 34, ball(c, s * 99, -42, 34, "#FFE3F1", light));
      oval(c, 50 + s * 24, -124, 27, 18, ball(c, 50 + s * 24, -124, 28, light, dark), s * 0.45);
    }
    oval(c, 50, -124, 12, 12, ball(c, 50, -124, 12, "#FFFFFF", light));
  } else {
    c.fillStyle = grad(c, 0, -170, 0, -85, light, dark);
    c.beginPath(); c.ellipse(0, -96, 82, 66, 0, Math.PI, TAU); c.fill();
    box(c, -90, -108, 180, 28, 14, "#DDEFFF");
    for (let i = 0; i < 26; i++) {
      const a = rand(i) * TAU, d = rand(i + 3) * 20;
      oval(c, Math.cos(a) * d, -168 + Math.sin(a) * d, 9, 9, "#F4FAFF");
    }
  }
  c.restore();
}

function chamfer(c: Ctx, x: number, y: number, w: number, h: number, n: number) {
  c.beginPath();
  [[x + n, y], [x + w - n, y], [x + w, y + n], [x + w, y + h - n], [x + w - n, y + h],
   [x + n, y + h], [x, y + h - n], [x, y + n]].forEach(([px, py]) => c.lineTo(px, py));
  c.closePath();
}

// Your circuit snowflake, used for every flake on the card.
function flake(c: Ctx, img: Img, x: number, y: number, size: number, turn: number, alpha: number) {
  if (!img) return;
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.globalAlpha *= alpha;
  c.drawImage(img, -size / 2, -size / 2, size, (size * img.height) / img.width);
  c.restore();
}

function lanyard(c: Ctx, font: string, p: number) {
  for (const s of [-1, 1]) {
    c.save();
    c.translate(600 + s * 14, 100);
    c.rotate(Math.atan2(-200, s * 230));
    box(c, 0, -34, 380, 68, 0, "#2457D6");
    c.fillStyle = "#04102A";
    c.fillRect(0, -26, 380, 52);
    c.beginPath(); c.rect(0, -26, 380, 52); c.clip();
    if (s < 0) c.rotate(Math.PI);
    c.font = `700 17px ${font}`;
    c.fillStyle = "#9FE8FF";
    c.textAlign = "center";
    for (let i = -3; i <= 3; i++) c.fillText("WOC 6.0  //", i * 130 + ((p * 130) % 130), 6);
    c.restore();
  }
  const metal = grad(c, 560, 70, 640, 190, "#FFFFFF", "#6F7F9C", "#EAF2FF", "#3E4A62");
  box(c, 562, 76, 76, 34, 4, metal, "#000");
  c.strokeStyle = metal; c.lineWidth = 10;
  c.beginPath(); c.arc(600, 128, 20, 0, TAU); c.stroke();
  box(c, 582, 142, 36, 46, [4, 4, 18, 18], metal, "#000");
}

function snow(c: Ctx, p: number, layers: number[]) {
  const gust = Math.pow(Math.max(0, Math.sin(p * TAU)), 3);
  for (const f of SNOW) {
    if (!layers.includes(f.z)) continue;
    // Whole screen crossings per loop keep the GIF seamless.
    const x = (f.x + p * W * (f.z === 2 ? 2 : 1) + gust * 22 * (f.z + 1) + Math.sin(p * TAU * 2 + f.y) * 18) % W;
    const y = (f.y + p * H * (f.z === 2 ? 2 : 1) + Math.cos(p * TAU + f.x) * 12) % H;
    if (f.z === 2) {
      const g = c.createRadialGradient(x, y, 0, x, y, f.r);
      g.addColorStop(0, "rgba(200,235,255,.45)");
      g.addColorStop(1, "rgba(200,235,255,0)");
      oval(c, x, y, f.r, f.r, g);
    } else oval(c, x, y, f.r, f.r, f.z ? "rgba(220,242,255,.7)" : "rgba(150,195,255,.35)");
  }
}

// Centred capitals in Kleemax. Its "6" reads like a "5", so every 6 is drawn by hand.
function write(c: Ctx, value: string, x: number, y: number, size: number, family: string, max = 520, outline = false, left = false) {
  const t = value.toUpperCase();
  let h = 0, six = 0, gap = 0, total = 0;
  const parts = t.split("6");
  do {
    c.font = `${size}px ${family}`;
    const zero = c.measureText("0");
    h = zero.actualBoundingBoxAscent;
    six = zero.width * 0.9;
    gap = size * 0.06;
    total = parts.reduce((sum, s) => sum + c.measureText(s).width, 0) + (parts.length - 1) * (six + gap * 2);
  } while (total > max && --size > 9);
  const paint = () => {
    c.fill("evenodd");
    if (outline) c.stroke();
  };
  c.textAlign = "left";
  let at = left ? x : x - total / 2;
  parts.forEach((s, i) => {
    if (i) {
      const l = at + gap, top = y - h, w = six, k = h * 0.22, n = h * 0.22, mid = top + h * 0.4;
      c.beginPath();
      [[l + n, top], [l + w, top], [l + w, top + k], [l + k, top + k], [l + k, mid], [l + w - n, mid],
       [l + w, mid + n], [l + w, y - n], [l + w - n, y], [l + n, y], [l, y - n], [l, top + n]]
        .forEach(([px, py]) => c.lineTo(px, py));
      c.closePath();
      c.rect(l + k, mid + k, w - 2 * k, y - mid - 2 * k);
      paint();
      at += six + gap * 2;
    }
    c.fillText(s, at, y);
    if (outline) c.strokeText(s, at, y);
    at += c.measureText(s).width;
  });
  return total;
}

// Hand-built six-arm ice crystal.
function crystal(c: Ctx, x: number, y: number, r: number, color: string | CanvasGradient) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = color;
  c.lineCap = "round";
  c.lineWidth = Math.max(1, r * 0.09);
  c.beginPath();
  for (let i = 0; i < 6; i++) {
    c.moveTo(0, 0); c.lineTo(0, -r);
    for (const [at, len] of [[0.48, 0.3], [0.74, 0.2]]) {
      for (const s of [-1, 1]) { c.moveTo(0, -r * at); c.lineTo(s * r * len * 0.8, -r * (at + len * 0.65)); }
    }
    c.rotate(TAU / 6);
  }
  c.stroke();
  c.beginPath();
  for (let i = 0; i < 6; i++) c.lineTo(Math.cos((i * TAU) / 6) * r * 0.26, Math.sin((i * TAU) / 6) * r * 0.26);
  c.closePath();
  c.stroke();
  c.restore();
}

function decor(c: Ctx) {
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = `rgba(120,185,255,${0.12 - i * 0.015})`;
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(60, 640 + i * 14);
    c.bezierCurveTo(360, 540 + i * 18, 760, 760 + i * 6, 1140, 480 + i * 22);
    c.stroke();
  }
  crystal(c, 1085, 390, 120, "rgba(150,200,255,.07)");
  crystal(c, 975, 560, 42, "rgba(150,200,255,.09)");
  crystal(c, 420, 270, 20, "rgba(150,200,255,.12)");
}

function badge(c: Ctx, family: string, p: number) {
  const x = 456, y = 506, w = 344, h = 66, mid = y + h / 2;
  const edge = grad(c, x, y, x + w, y + h, "#EAF8FF", "#609CFF", "rgba(96,156,255,.25)", "#9FE8FF");
  c.save();
  c.shadowColor = "rgba(96,156,255,.45)"; c.shadowBlur = 20;
  box(c, x, y, w, h, h / 2, "#071335");
  c.shadowColor = "transparent";
  box(c, x, y, w, h, h / 2, grad(c, 0, y, 0, y + h, "rgba(159,232,255,.2)", "rgba(96,156,255,.04)", "rgba(96,156,255,.14)"), edge);
  c.clip();
  const sx = x - 120 + p * (w + 240);
  c.fillStyle = grad(c, sx, 0, sx + 90, 0, "rgba(255,255,255,0)", "rgba(255,255,255,.14)", "rgba(255,255,255,0)");
  c.fillRect(sx, y, 90, h);
  c.shadowColor = "#9FE8FF"; c.shadowBlur = 10;
  crystal(c, x + 39, mid, 20, "#EAF8FF");
  c.shadowBlur = 0;
  c.fillStyle = "rgba(159,232,255,.35)";
  c.fillRect(x + 72, y + 18, 1, h - 36);
  c.letterSpacing = "4px";
  c.fillStyle = grad(c, 0, mid - 12, 0, mid + 12, "#FFFFFF", "#AFCBFF");
  write(c, "Contributor", x + 204, mid + 10, 27, family, 236);
  c.restore();
}

type Scene = { d: Participant; a: Assets; photo: Img; prev: Img; mix: number; enter: number; hop: number; typed: number; bg?: boolean; flat?: boolean };

function render(c: Ctx, p: number, { d, a, photo, prev, mix, enter, hop, typed, bg, flat }: Scene) {
  const ease = 1 - Math.pow(1 - enter, 3);
  const plain = (t: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "left", weight = 500, max = 500) => {
    do c.font = `${weight} ${size}px ${a.font}`;
    while (c.measureText(t).width > max && --size > 10);
    c.textAlign = align;
    c.fillStyle = color;
    c.fillText(t, x, y);
  };
  const head = (t: string, x: number, y: number, size: number, color: string, max: number, left = true) => {
    c.fillStyle = color;
    return write(c, t, x, y, size, a.title, max, false, left);
  };
  const turn = (p * TAU) / 6; // the flake is sixfold, so this loops cleanly

  // The on-page preview is transparent so it blends into the site.
  c.clearRect(0, 0, W, H);
  if (bg) {
    c.fillStyle = grad(c, 0, 0, 0, H, "#000000", "#07163A");
    c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(96,156,255,.09)";
    for (let x = 0; x < W; x += 50) c.fillRect(x, 0, 1, H);
    for (let y = 0; y < H; y += 50) c.fillRect(0, y, W, 1);
    flake(c, a.flake, 60, 110, 300, turn, 0.3);
    flake(c, a.flake, 1150, 790, 340, -turn, 0.3);
  }
  snow(c, p, [0]);

  c.save();
  c.globalAlpha = ease;
  c.translate(600, -300);
  c.rotate(flat ? 0 : Math.sin(p * TAU * 2) * 0.012 + (1 - ease) * 0.12);
  c.translate(-600, 300 - (1 - ease) * 120);
  lanyard(c, a.font, p);

  // offset frame, then a frosted glass window
  c.strokeStyle = "rgba(96,156,255,.75)"; c.lineWidth = 3;
  c.strokeRect(78, 188, 1080, 580);
  box(c, 60, 170, 1080, 580, 0, grad(c, 60, 170, 1140, 750, "rgba(12,28,70,.92)", "rgba(2,7,22,.95)", "rgba(7,22,58,.92)"));
  c.save();
  c.beginPath(); c.rect(60, 170, 1080, 580); c.clip();
  decor(c);
  c.fillStyle = grad(c, 60, 170, 700, 750, "rgba(255,255,255,.07)", "rgba(255,255,255,.015)", "rgba(255,255,255,0)");
  c.beginPath(); c.moveTo(60, 170); c.lineTo(620, 170); c.lineTo(250, 750); c.lineTo(60, 750); c.fill();
  c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 1;
  c.strokeRect(68, 230, 1064, 472);
  c.restore();
  box(c, 60, 170, 1080, 52, 0, grad(c, 60, 0, 1140, 0, "#1E49C4", "#609CFF", "#9FE8FF"));
  plain("woc_contributor_idcard.exe", 84, 204, 21, "#FFFFFF", "left", 700);
  ["_", "□", "×"].forEach((sign, i) => {
    box(c, 1005 + i * 42, 180, 32, 32, 0, "#EAF4FF", "#000");
    plain(sign, 1021 + i * 42, 203, 20, "#04102A", "center", 700);
  });
  box(c, 582, 162, 36, 24, 0, "#000", "#9FE8FF"); // strap slot
  c.strokeStyle = "#EAF4FF"; c.lineWidth = 4;
  c.strokeRect(60, 170, 1080, 580);

  c.save();
  c.translate(-108, -206); // portrait code below is laid out around (360, 620)
  const rim = grad(c, 208, 468, 512, 772, "#FFFFFF", "#609CFF", "#9FE8FF");
  // portrait
  chamfer(c, 208, 468, 304, 304, 44);
  c.fillStyle = rim;
  c.fill();
  c.save();
  chamfer(c, 212, 472, 296, 296, 41);
  c.fillStyle = grad(c, 0, 472, 0, 768, "#2D66BC", "#081430");
  c.fill();
  c.clip();
  oval(c, 360, 782, 200, 48, "#DCEBFF");
  const portrait = (img: Img, alpha: number) => {
    c.save();
    c.globalAlpha = ease * alpha;
    if (img) {
      const s = 296 / Math.min(img.width, img.height);
      c.drawImage(img, 360 - (img.width * s) / 2, 620 - (img.height * s) / 2, img.width * s, img.height * s);
    } else if (a.mascot) {
      c.drawImage(a.mascot, 222, 482 - hop * 20, 276, 276);
    } else {
      c.translate(360, 646);
      c.scale(0.9, 0.9);
      penguin(c, d.mascot, p, hop);
    }
    c.restore();
  };
  // contribution graph behind the mascot only, fading out for an uploaded photo
  const graph = photo ? (prev ? 0 : 1 - mix) : prev ? mix : 1;
  if (graph > 0) {
    const shades = ["rgba(159,232,255,.1)", "rgba(96,156,255,.35)", "rgba(96,156,255,.7)", "rgba(159,232,255,.85)"];
    c.save();
    c.globalAlpha *= graph;
    for (let col = 0; col < 18; col++) {
      for (let row = 0; row < 7; row++) {
        const level = Math.floor(rand(col * 7 + row + 31) * 4);
        box(c, 214 + col * 16.4, 622 + row * 16, 13, 13, 3, shades[level]);
      }
    }
    c.restore();
  }
  if (mix < 1) portrait(prev, 1);
  portrait(photo, mix);
  for (let i = 0; i < 14; i++) {
    const x = 215 + rand(i + 20) * 290 + Math.sin(p * TAU + i) * 8;
    const y = 472 + ((rand(i + 60) + p) % 1) * 296;
    oval(c, x, y, 1 + rand(i) * 1.8, 1 + rand(i) * 1.8, "rgba(255,255,255,.75)");
  }
  // drift at the bottom of the window
  c.fillStyle = grad(c, 0, 735, 0, 768, "#FFFFFF", "#BBD8FA");
  c.beginPath();
  c.moveTo(212, 768);
  c.lineTo(212, 728);
  c.quadraticCurveTo(245, 738, 272, 758);
  c.quadraticCurveTo(360, 775, 448, 756);
  c.quadraticCurveTo(478, 730, 508, 724);
  c.lineTo(508, 768);
  c.fill();
  c.restore();

  // an even layer of fresh snow resting on the frame
  c.save();
  c.fillStyle = grad(c, 0, 452, 0, 500, "#FFFFFF", "#D3E8FF");
  c.shadowColor = "rgba(2,10,34,.45)"; c.shadowBlur = 8; c.shadowOffsetY = 4;
  c.beginPath();
  c.moveTo(212, 504);
  c.bezierCurveTo(212, 488, 232, 474, 246, 465);
  c.bezierCurveTo(262, 453, 300, 458, 326, 459);
  c.bezierCurveTo(350, 452, 392, 453, 412, 459);
  c.bezierCurveTo(438, 455, 462, 454, 474, 465);
  c.bezierCurveTo(490, 476, 508, 488, 508, 504);
  c.bezierCurveTo(498, 500, 486, 483, 466, 478);
  c.bezierCurveTo(440, 472, 424, 483, 398, 478);
  c.bezierCurveTo(372, 473, 346, 484, 318, 479);
  c.bezierCurveTo(294, 475, 276, 483, 254, 478);
  c.bezierCurveTo(234, 482, 222, 500, 212, 504);
  c.fill();
  c.restore();

  c.restore();

  // terminal strip: types `git status` once, then prints the output
  // c.fillStyle = "#000000";
  // c.fillRect(100, 596, 304, 80);
  const cmd = "$ git status";
  const typedCmd = cmd.slice(0, Math.ceil(Math.min(1, typed / 0.7) * cmd.length));
  const output = typed === 1 ? ">> into open source" : "";
  c.font = `700 15px ${code.style.fontFamily}, monospace`;
  c.textAlign = "left";
  c.textBaseline = "middle";
  c.fillStyle = "#FF6B6B";
  c.fillText(typedCmd, 145, 622);
  c.fillStyle = "#5EE6A8";
  c.fillText(output, 145, 650);
  if ((p * 12) % 1 < 0.5) c.fillRect(148 + c.measureText(output || typedCmd).width, output ? 642 : 614, 7, 16);
  c.textBaseline = "alphabetic";

  if (a.gdg) c.drawImage(a.gdg, 456, 256, 370, (370 * a.gdg.height) / a.gdg.width);
  if (a.woc) c.drawImage(a.woc, 1096 - (70 * a.woc.width) / a.woc.height, 250, (70 * a.woc.width) / a.woc.height, 70);
  head("Winter of Code 6.0", 456, 376, 56, "#8CC4FF", 640);
  c.fillStyle = "#609CFF";
  c.fillRect(456, 398, 640, 3);
  head(d.name, 456, 472, 46, "#FFFFFF", 640);
  badge(c, a.title, p);

  // GitHub handle and languages, in one row
  const names = (d.languages ?? []).map((l) => l.name).filter(Boolean);
  const user = d.githubUsername?.trim();
  const handle = user || (names.length ? "" : "Open source rookie"); // no GitHub
  const pills = names.length ? names : ["Hello, World!"]; // no repos or languages
  c.font = `700 24px ${a.font}`;
  const handleWidth = handle ? 38 + Math.min(230, c.measureText(handle).width) : 0;
  c.font = `700 18px ${a.font}`;
  const widths = pills.map((n) => c.measureText(n).width + 28);
  const sizes = handle ? [handleWidth, ...widths] : widths;
  const used = sizes.reduce((sum, w) => sum + w, 0);
  const gap = 15; // between tech stack pills
  const handleGap = 32; // between GitHub and tech stack, line sits in the middle
  const extra = handle ? handleGap - gap : 0;
  const k = Math.min(1, 640 / (used + gap * (sizes.length - 1) + extra));
  c.save();
  c.translate(456, 636);
  c.scale(k, k);
  let at = 0;
  if (handle) {
    c.save();
    c.translate(0, -14);
    c.scale(1.15, 1.15);
    c.fillStyle = "#EAF4FF";
    c.fill(new Path2D(GITHUB_ICON));
    c.restore();
    plain(handle, 38, 8, 24, "#EAF4FF", "left", 700, 230);
    c.fillStyle = "rgba(159,232,255,.5)";
    c.fillRect(handleWidth + handleGap / 2 - 1, -16, 2, 32);
    at = handleWidth + handleGap;
  }
  pills.forEach((n, i) => {
    box(c, at, -19, widths[i], 38, 19, "rgba(13,40,104,.85)", "#9FE8FF");
    plain(n, at + widths[i] / 2, 6, 18, "#EAF4FF", "center", 700);
    at += widths[i] + gap;
  });
  c.restore();

  // scrolling ticker
  box(c, 62, 710, 1076, 38, 0, "#609CFF");
  c.save();
  c.beginPath(); c.rect(62, 710, 1076, 38); c.clip();
  c.font = `700 19px ${a.font}`;
  const phrase = "WINTER OF CODE 6.0  ✦  OPEN SOURCE  ✦  GDG ON CAMPUS IIIT KALYANI  ✦  ";
  const span = c.measureText(phrase).width;
  for (let x = 62 - p * span; x < 1140; x += span) plain(phrase, x, 736, 19, "#04102A", "left", 700, 2000);
  c.restore();
  c.restore();

  plain("winter-of-code-6.tech", 600, 815, 24, "#9FD6FF", "center", 700);

  snow(c, p, [1, 2]);
}

function save(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Hills() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-60">
      <path d="M0 150Q240 60 480 140T960 120T1440 100V260H0Z" fill="#0b1f52" />
      {[60, 110, 165, 1260, 1320, 1385].map((x, i) => (
        <path key={x} transform={`translate(${x} ${200 - (i % 3) * 12})`} fill="#1f55a8"
          d="M0-90L22-48H10L32-12H18L40 30H-40L-18-12H-32L-10-48H-22Z" />
      ))}
      <path d="M0 215Q300 150 640 220T1440 195V260H0Z" fill="#14346f" />
      <path d="M0 245Q360 215 720 245T1440 235V260H0Z" fill="#bbd8fa" opacity=".5" />
    </svg>
  );
}

export default function GetIdPage() {
  const [email, setEmail] = useState("");
  const [participant, setParticipant] = useState<Participant | null>(null);
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [message, setMessage] = useState("");
  const [rsvp, setRsvp] = useState(false);
  const [busy, setBusy] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const [assets, setAssets] = useState<Assets | null>(null);
  const [fontMissing, setFontMissing] = useState(false);
  const fade = useRef<{ prev: Img; at: number }>({ prev: null, at: -1e9 });
  const born = useRef(0);
  const panel = useRef<HTMLElement>(null);
  const poked = useRef(-1e9);
  const kind = participant?.mascot;

  useEffect(() => {
    if (!kind) return;
    let live = true;
    setAssets(null);
    (async () => {
      const family = kleemax.style.fontFamily;
      const title = await document.fonts
        .load(`70px ${family}`)
        .then((faces) => (faces.length ? family : ""))
        .catch((error) => { console.error("Kleemax failed to load:", error); return ""; });
      const [flakeImage, gdg, woc, mascot] = await Promise.all(
        ["/flake.png", GDG_LOGO, WOC_LOGO, `/woc6/mascot-${kind}.png`].map(loadImage)
      );
      const font = chakra.style.fontFamily;
      await Promise.all([500, 700].map((weight) => document.fonts.load(`${weight} 20px ${font}`))).catch(() => {});
      await document.fonts.load(`700 15px ${code.style.fontFamily}`).catch(() => {});
      if (!live) return;
      setFontMissing(!title);
      if (!gdg || !woc) setMessage(`Couldn’t load ${!gdg ? GDG_LOGO : WOC_LOGO} from public/.`);
      born.current = performance.now();
      setAssets({ flake: flakeImage, gdg, woc, mascot, font, title: title ? `${title}, ${font}` : font });
    })();
    return () => { live = false; };
  }, [kind]);

  const scene = useCallback(
    (t: number): Scene => ({
      d: participant!,
      a: assets!,
      photo,
      prev: fade.current.prev,
      mix: Math.min(1, (t - fade.current.at) / 500),
      enter: Math.min(1, Math.max(0, (t - born.current) / 1400)),
      typed: Math.min(1, Math.max(0, (t - born.current - 600) / 2000)), // types once after load
      hop: Math.sin(Math.PI * Math.min(1, Math.max(0, (t - poked.current) / 700))),
    }),
    [participant, assets, photo]
  );
  const still = () => ({ ...scene(performance.now()), mix: 1, enter: 1, typed: 1, hop: 0, bg: true, flat: true });

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c || !participant || !assets) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const tick = (t: number) => {
      if (reduced) render(c, 0.15, { ...still(), bg: false });
      else render(c, (t / 1000 / LOOP) % 1, scene(t));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [participant, assets, scene]);

  useEffect(() => {
    if (participant || (!rsvp && !message) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    panel.current?.animate(
      [0, -14, 12, -9, 7, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 500, easing: "ease-in-out" }
    );
  }, [participant, rsvp, message]);

  function changePhoto(next: Img) {
    fade.current = { prev: photo, at: performance.now() };
    setPhoto(next);
  }

  function tilt(e: React.PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy("verify");
    setMessage("");
    setRsvp(false);
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) setParticipant(data.participant);
      else if (data.rsvp) setRsvp(true);
      else setMessage(data.message || "Verification failed. Please try again.");
    } catch {
      setMessage("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy("");
    }
  }

  function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { changePhoto(img); setMessage(""); URL.revokeObjectURL(url); };
    img.onerror = () => { setMessage("That image couldn't be opened. Try a JPG or PNG."); URL.revokeObjectURL(url); };
    img.src = url;
  }

  // Draw on a separate canvas so the live preview doesn't interfere.
  function offscreen(width: number) {
    const el = document.createElement("canvas");
    el.width = width;
    el.height = (width * H) / W;
    const c = el.getContext("2d", { willReadFrequently: true })!;
    c.scale(width / W, width / W);
    return { el, c };
  }

  function downloadPNG() {
    const { el, c } = offscreen(W * 2);
    render(c, 0.15, still());
    el.toBlob((b) => b && save(b, "woc6-id-card.png"), "image/png");
  }

  async function downloadGIF() {
    setBusy("gif");
    try {
      const { el, c } = offscreen(720);
      const gif = GIFEncoder();
      const frames = 60;
      let palette: number[][] | undefined;
      for (let i = 0; i < frames; i++) {
        render(c, i / frames, still());
        const { data } = c.getImageData(0, 0, el.width, el.height);
        const first = !palette;
        palette ??= quantize(data, 256) as number[][];
        gif.writeFrame(applyPalette(data, palette), el.width, el.height, {
          palette: first ? palette : undefined,
          delay: 1000 * (LOOP / frames),
        });
        await new Promise((r) => setTimeout(r)); // keep the page responsive
      }
      gif.finish();
      save(new Blob([gif.bytes()], { type: "image/gif" }), "woc6-id-card.gif");
    } catch {
      setMessage("Couldn't make the GIF. Try downloading the PNG.");
    } finally {
      setBusy("");
    }
  }

  const btn = "border border-[#609CFF] py-3 px-4 text-sm font-bold disabled:opacity-40 hover:bg-[#609CFF]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  const solid = `${btn} bg-[#609CFF] text-black hover:!bg-[#8ab6ff]`;

  return (
    <main className={`${chakra.className} relative min-h-svh overflow-hidden bg-black px-5 pt-20 text-white ${participant ? "pb-4" : "pb-10"}`}>
      <style>{`@keyframes fall { from { transform: translateY(-10vh) rotate(0) } to { transform: translateY(110vh) rotate(360deg) } }`}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,transparent_18%),radial-gradient(ellipse_at_80%_20%,#0d2b6b_0%,transparent_65%),linear-gradient(#609cff14_1px,transparent_1px),linear-gradient(90deg,#609cff14_1px,transparent_1px)] bg-[size:100%_100%,100%_100%,48px_48px,48px_48px]" />
      {Array.from({ length: 14 }, (_, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src="/flake.png" alt="" className="pointer-events-none fixed top-0 motion-reduce:hidden"
          style={{ left: `${(i * 37) % 100}%`, width: 12 + (i % 4) * 9, opacity: 0.25 + (i % 3) * 0.15,
            animation: `fall ${11 + (i % 5) * 3}s linear -${i * 1.7}s infinite` }} />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/flake.png" alt="" className="pointer-events-none absolute -left-40 top-24 w-[34rem] animate-[spin_80s_linear_infinite] opacity-20 motion-reduce:animate-none" />

      {!participant && <Hills />}

      <div className={`relative mx-auto ${participant ? "max-w-7xl" : "max-w-6xl"}`}>
        {participant ? (
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <canvas
              ref={canvas}
              width={W}
              height={H}
              role="img"
              aria-label={`Winter of Code 6.0 contributor card for ${participant.name}`}
              className="mx-auto h-auto max-h-[calc(100svh-7rem)] w-full object-contain transition-transform duration-200 ease-out"
              onPointerMove={tilt}
              onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
              onClick={() => (poked.current = performance.now())}
            />
            <div className="mx-auto flex w-full max-w-sm flex-col gap-3 text-center lg:max-w-none lg:text-left">
              <h1 className={`${kleemax.className} mb-3 text-3xl uppercase leading-snug text-[#609CFF]`}>Your WOC 6.0 ID CARD is ready</h1>
              <button className={btn} onClick={() => fileInput.current?.click()}>
                {photo ? "Change photo" : "Use my photo"}
              </button>
              <button className={btn} disabled={!photo} onClick={() => changePhoto(null)}>
                Reset to mascot
              </button>
              <button className={solid} disabled={!assets} onClick={downloadPNG}>Download PNG</button>
              <button className={solid} disabled={!assets || busy === "gif"} onClick={downloadGIF}>
                {busy === "gif" ? "Making GIF…" : "Download GIF"}
              </button>
                        <a
              href="https://gdgiiitk.bio.link/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block -rotate-1 rounded-full bg-white px-5 py-3 text-center text-[#04102A] shadow-[5px_5px_0_#9FE8FF] transition-transform hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#609CFF]"
            >
              <span className="block text-sm font-bold">Share it and tag us ↗</span>
              <span className="block text-xs text-[#1E49C4]">GDG IIIT Kalyani socials</span>
            </a>
            <input ref={fileInput} type="file" accept="image/*" hidden onChange={upload} />
            <button
              className="mt-3 text-center lg:text-left text-sm text-white/50 hover:text-white"
              onClick={() => { setParticipant(null); setPhoto(null); setEmail(""); setMessage(""); }}
            >
              Verify another email
            </button>
            </div>
          </div>
        ) : (
          <div className="grid items-start pt-2 gap-10 lg:grid-cols-2 lg:gap-16">
            <section className="contents lg:order-none lg:block">
              <div className="order-1 text-center lg:text-left">
                <p className="inline-block bg-[#609CFF] px-3 py-1 text-sm font-bold text-black">Winter Of Code 6.0</p>
                <h1 className={`${kleemax.className} mt-4 text-4xl uppercase leading-snug text-[#609CFF] [text-shadow:0_0_20px_#609CFF] md:text-6xl`}>
                  Get your ID card
                </h1>
                <p className="mt-4 text-white/70">
                  Your Winter of Code 6.0 ID Card, with your name, GitHub handle and top tech stacks.
                </p>
              </div>
              <ol className="order-3 mt-6 space-y-3">
                {([
                  [
                    "Register",
                    <>
                      Sign up for Winter of Code 6.0 on{" "}
                      <a
                        href="https://woc6.devfolio.co"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#9FE8FF] underline underline-offset-2 hover:text-white"
                      >
                        Devfolio ↗
                      </a>.
                    </>,
                  ],
                  ["RSVP",
                    <>
                      Get accepted into WoC,{" "}
                      <a
                        href="https://woc6.devfolio.co/dashboard"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#9FE8FF] underline underline-offset-2 hover:text-white"
                      >
                        RSVP ↗
                      </a> to confirm your position.
                    </>,],
                  ["Verify details",
                    <>
                      Fill out the{" "}
                      <a
                        href="https://forms.gle/ywSv95oPrFf2LrGw8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#9FE8FF] underline underline-offset-2 hover:text-white"
                      >
                        mandatory verification form
                      </a> to verify details for WoC.
                    </>,],
                  ["Generate ID card", "If you have completed all these steps, you can generate your WoC ID Card."],
                ] as [string, ReactNode][]).map(([title, detail], i) => (
                  <li key={title} className="flex items-start gap-3 rounded-2xl border border-white/20 bg-white/[0.07] px-4 py-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_8px_28px_rgba(0,0,0,.35)] backdrop-blur-md lg:gap-4 lg:px-5 lg:py-4">
                    <span className="font-bold text-[#9FE8FF]">0{i + 1}</span>
                    <span className="min-w-0"><b className="block">{title}</b><span className="text-sm text-white/60">{detail}</span></span>
                  </li>
                ))}
              </ol>
            </section>
            <section ref={panel} className="order-1 w-full max-w-lg justify-self-center border-2 border-white bg-[#050D24] shadow-[10px_10px_0_#609CFF] lg:order-none lg:mt-[3.75rem] lg:justify-self-end">
              <p className="bg-gradient-to-r from-[#1E49C4] to-[#609CFF] px-4 py-2 text-sm font-bold">verify email.exe</p>
              <form onSubmit={verify} className="p-6 text-center lg:text-left">
            <label htmlFor="email" className="block text-sm mb-3">Your Devfolio email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full text-center lg:text-left bg-black border border-white/20 px-4 py-3 outline-none focus:border-[#609CFF]"
            />
            <button disabled={!!busy} className={`${solid} w-full mt-4`}>
              {busy ? "Verifying…" : "Generate my WoC 6.0 ID card"}
            </button>
          </form>
              {(rsvp || message) && (
                <div role="alert" className="mx-6 mb-6 flex flex-col gap-3 border border-partner/60 bg-partner/10 p-4 text-left text-sm text-white/90 sm:flex-row sm:items-start">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 shrink-0 fill-partner">
                    <path d="M12 2 1 21h22L12 2Z" />
                    <path d="M11 9h2v6h-2zM11 17h2v2h-2z" fill="#fff" />
                  </svg>
                  {rsvp ? (
                    <div className="min-w-0 flex-1 space-y-3">
                      <div>
                        <p>
                          <span className="inline-flex rounded border border-partner/40 bg-partner/15 px-2 py-1 text-xs font-bold uppercase tracking-wide text-partner">
                            Record not found
                          </span>
                        </p>
                        <p className="mt-2">
                          RSVP’d? Please complete the{" "}
                          <a href="https://forms.gle/ywSv95oPrFf2LrGw8" target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-2 hover:text-partner">
                            mandatory verification form
                          </a>.
                        </p>
                      </div>
                      <p className="border-t border-partner/25 pt-3 text-white/70">
                        Already submitted it? Our records update every 24 hours, so please try again later.
                      </p>
                    </div>
                  ) : (
                    <p className="min-w-0 flex-1">{message}</p>
                  )}
                </div>
              )}
            </section>
          </div>
        )}
        <div className="text-center">
          {participant && fontMissing && (
          <p className="mt-4 text-sm text-amber-300">
            Your browser couldn’t read kleemaxdemo.ttf. Check the console.
          </p>
        )}
        {participant && message && <p role="alert" className="mt-4 text-sm text-partner">{message}</p>}
        </div>
      </div>
    </main>
  );
}