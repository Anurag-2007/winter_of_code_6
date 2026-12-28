"use client";

import { useCallback, useEffect, useRef, useState } from "react";
// @ts-ignore -- gifenc ships without types
import { GIFEncoder, quantize, applyPalette } from "gifenc";

import localFont from "next/font/local";
import { Chakra_Petch } from "next/font/google";
// Served from the public/ folder.
const GDG_LOGO = "/gdg-logo.png";
const WOC_LOGO = "/woc-logo.png";

const chakra = Chakra_Petch({ subsets: ["latin"], weight: ["400", "500", "700"] });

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

const W = 720, H = 1450, LOOP = 6, TAU = Math.PI * 2;
type Ctx = CanvasRenderingContext2D;
type Img = HTMLImageElement | null;
type Assets = { gdg: Img; woc: Img; mascot: Img; title: string; font: string };

const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
// Three depths of snow: 0 far, 1 middle, 2 near and out of focus.
const SNOW = Array.from({ length: 46 }, (_, i) => {
  const z = i < 34 ? 0 : i < 44 ? 1 : 2;
  return { z, x: rand(i) * W, y: rand(i + 999) * H, r: [1.1, 2, 7][z] * (0.6 + rand(i + 5)) };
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

function lanyard(c: Ctx, font: string) {
  for (const s of [-1, 1]) {
    c.save();
    c.translate(360 + s * 8, 8);
    c.rotate(Math.atan2(-190, s * 175)); // local x runs up the strap
    box(c, 0, -30, 280, 60, 4, grad(c, 0, -30, 0, 30, "#03081A", "#14366F", "#03081A"));
    c.fillStyle = "#63E3FF";
    c.fillRect(0, -25, 280, 2);
    c.fillRect(0, 23, 280, 2);
    if (s < 0) c.rotate(Math.PI); // keep the lettering upright
    c.fillStyle = "#DDF3FF";
    c.font = `700 15px ${font}`;
    c.textAlign = "center";
    c.fillText("WINTER OF CODE 6.0", s * 135, 5);
    c.restore();
  }
  const metal = grad(c, 322, 0, 398, 104, "#FFFFFF", "#71829F", "#E4EEFF", "#46546E");
  box(c, 325, -8, 70, 30, 6, metal);
  c.strokeStyle = metal;
  c.lineWidth = 8;
  c.beginPath(); c.arc(360, 36, 18, 0, TAU); c.stroke();
  box(c, 330, 50, 60, 62, [8, 8, 22, 22], metal);
  box(c, 345, 64, 30, 6, 3, "#63E3FF");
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

function flake(c: Ctx, x: number, y: number, r: number, turn: number, alpha: number) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.strokeStyle = `rgba(170,220,255,${alpha})`;
  c.lineWidth = 1.5;
  c.lineCap = "round";
  c.beginPath();
  for (let i = 0; i < 6; i++) {
    c.rotate(TAU / 6);
    c.moveTo(0, 0); c.lineTo(0, r);
    for (const [at, len] of [[0.45, 0.24], [0.7, 0.16]]) {
      c.moveTo(-r * len, r * (at + len)); c.lineTo(0, r * at); c.lineTo(r * len, r * (at + len));
    }
  }
  c.stroke();
  c.restore();
}

// Centred capitals in Kleemax. Its "6" reads like a "5", so every 6 is drawn by hand.
function write(c: Ctx, value: string, x: number, y: number, size: number, family: string, max = 520, outline = false) {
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
  let at = x - total / 2;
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
}

type Scene = { d: Participant; a: Assets; photo: Img; prev: Img; mix: number; enter: number; hop: number };

function render(c: Ctx, p: number, { d, a, photo, prev, mix, enter, hop }: Scene) {
  const ease = 1 - Math.pow(1 - enter, 3);
  const text = (t: string, y: number, size: number, color: string, max = 500, x = 360) => {
    c.fillStyle = color;
    write(c, t, x, y, size, a.title, max);
  };

  const plain = (t: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "center", weight = 500, max = 500) => {
    do c.font = `${weight} ${size}px ${a.font}`;
    while (c.measureText(t).width > max && --size > 10);
    c.textAlign = align;
    c.fillStyle = color;
    c.fillText(t, x, y);
  };

  c.fillStyle = grad(c, 0, 0, 0, H, "#01030B", "#06122F", "#0A2148");
  c.fillRect(0, 0, W, H);
  snow(c, p, [0]);

  // pendulum sway from the lanyard, with a gentle entrance drop
  c.save();
  c.globalAlpha = ease;
  c.translate(360, -160);
  c.rotate(Math.sin(p * TAU * 2) * 0.017 + (1 - ease) * 0.08);
  c.translate(-360, 160 + 120 - (1 - ease) * 60);

  lanyard(c, a.font);
  const rim = grad(c, 50, 90, 670, 1250, "#D9F6FF", "#2B63C0", "#15295A", "#2B63C0", "#8BEBFF");
  c.shadowColor = "rgba(75,190,255,.55)";
  c.shadowBlur = 34;
  chamfer(c, 50, 90, 620, 1160, 48);
  c.fillStyle = grad(c, 0, 90, 0, 1250, "#0E2152", "#050B1E", "#081833");
  c.fill();
  c.strokeStyle = rim;
  c.lineWidth = 3;
  c.stroke();
  c.shadowBlur = 0;

  // a few large, quiet snowflakes
  c.save();
  c.clip();
  const turn = (p * TAU) / 6;
  flake(c, 62, 430, 120, turn, 0.13);
  flake(c, 668, 800, 150, -turn, 0.11);
  flake(c, 110, 1180, 90, turn, 0.1);
  flake(c, 618, 290, 42, -turn, 0.2);
  c.restore();

  if (a.gdg) c.drawImage(a.gdg, 92, 180 - (200 * a.gdg.height) / a.gdg.width, 400, (400 * a.gdg.height) / a.gdg.width);
  if (a.woc) c.drawImage(a.woc, 628 - (90 * a.woc.width) / a.woc.height, 132, (90 * a.woc.width) / a.woc.height, 90);

  c.shadowColor = "#4C97FF";
  c.shadowBlur = 16;
  c.fillStyle = "#DDEEFF";
  c.strokeStyle = "#6FB2FF";
  c.lineWidth = 2;
  write(c, "Winter", 360, 332, 66, a.title, 500, true);
  write(c, "of Code 6.0", 360, 404, 66, a.title, 500, true);
  c.shadowBlur = 0;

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
  if (mix < 1) portrait(prev, 1);
  portrait(photo, mix);
  for (let i = 0; i < 26; i++) {
    const x = 215 + rand(i + 20) * 290 + Math.sin(p * TAU + i) * 8;
    const y = 472 + ((rand(i + 60) + p) % 1) * 296;
    oval(c, x, y, 1.5 + rand(i) * 2.5, 1.5 + rand(i) * 2.5, "rgba(255,255,255,.75)");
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

  // snow settled on top of the frame, with soft drips
  c.fillStyle = grad(c, 0, 458, 0, 510, "#FFFFFF", "#C4DEFC");
  c.shadowColor = "rgba(190,230,255,.6)";
  c.shadowBlur = 10;
  c.beginPath();
  c.moveTo(206, 514);
  c.quadraticCurveTo(212, 488, 250, 462);
  c.quadraticCurveTo(305, 452, 360, 461);
  c.quadraticCurveTo(420, 451, 470, 462);
  c.quadraticCurveTo(508, 488, 514, 514);
  c.quadraticCurveTo(500, 522, 492, 500);
  c.quadraticCurveTo(478, 478, 450, 478);
  c.quadraticCurveTo(436, 500, 422, 479);
  c.quadraticCurveTo(385, 472, 345, 478);
  c.quadraticCurveTo(330, 508, 314, 480);
  c.quadraticCurveTo(292, 473, 268, 479);
  c.quadraticCurveTo(238, 482, 226, 500);
  c.quadraticCurveTo(220, 522, 206, 514);
  c.fill();
  c.shadowBlur = 0;

  text(d.name, 852, 46, "#FFFFFF");
  chamfer(c, 235, 886, 250, 50, 14);
  c.fillStyle = grad(c, 235, 886, 485, 936, "#F4FCFF", "#9CC4EA");
  c.fill();
  text("Contributor", 920, 22, "#08214D", 210);

  if (d.githubUsername) {
    c.font = `700 25px ${a.font}`;
    const w = Math.min(420, c.measureText(d.githubUsername).width);
    plain(d.githubUsername, 379, 1004, 25, "#E6F2FF", "center", 700, 420);
    c.save();
    c.translate(379 - w / 2 - 40, 983);
    c.scale(1.1, 1.1);
    c.fill(new Path2D(GITHUB_ICON));
    c.restore();
  }
  // tech stack pills, scaled down together if they don't fit
  const names = (d.languages ?? []).map((l) => l.name);
  if (names.length) {
    c.font = `500 19px ${a.font}`;
    const widths = names.map((n) => c.measureText(n).width + 36);
    const total = widths.reduce((sum, w) => sum + w, 0) + 14 * (names.length - 1);
    const k = Math.min(1, 520 / total);
    c.save();
    c.translate(360, 1055);
    c.scale(k, k);
    let x = -total / 2;
    names.forEach((n, i) => {
      c.beginPath();
      c.roundRect(x, -19, widths[i], 38, 19);
      c.fillStyle = "rgba(96,156,255,.16)";
      c.fill();
      c.strokeStyle = "rgba(150,210,255,.55)";
      c.lineWidth = 1.5;
      c.stroke();
      plain(n, x + widths[i] / 2, 7, 19, "#D5EBFF");
      x += widths[i] + 14;
    });
    c.restore();
  }

  // footer, separated by thin lines
  c.fillStyle = "rgba(160,215,255,.25)";
  c.fillRect(100, 1118, 520, 1);
  c.fillRect(360, 1142, 1, 34);
  plain("2027 Edition", 230, 1167, 22, "#FFFFFF");
  plain("✓ Verified", 490, 1167, 22, "#73EBD8", "center", 700);
  c.restore();

  // website sits below the card
  plain("winter-of-code-6.tech", 360, 1426, 22, "#9FD6FF");

  snow(c, p, [1, 2]);
}

function save(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function GetIdPage() {
  const [email, setEmail] = useState("");
  const [participant, setParticipant] = useState<Participant | null>(null);
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const [assets, setAssets] = useState<Assets | null>(null);
  const [fontMissing, setFontMissing] = useState(false);
  const fade = useRef<{ prev: Img; at: number }>({ prev: null, at: -1e9 });
  const born = useRef(0);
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
      const [gdg, woc, mascot] = await Promise.all(
        [GDG_LOGO, WOC_LOGO, `/woc6/mascot-${kind}.png`].map(loadImage)
      );
      const font = chakra.style.fontFamily;
      await Promise.all([500, 700].map((weight) => document.fonts.load(`${weight} 20px ${font}`))).catch(() => {});
      if (!live) return;
      setFontMissing(!title);
      if (!gdg || !woc) setMessage(`Couldn’t load ${!gdg ? GDG_LOGO : WOC_LOGO} from public/.`);
      born.current = performance.now();
      setAssets({ gdg, woc, mascot, font, title: title ? `${title}, ${font}` : font });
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
      hop: Math.sin(Math.PI * Math.min(1, Math.max(0, (t - poked.current) / 700))),
    }),
    [participant, assets, photo]
  );
  const still = () => ({ ...scene(performance.now()), mix: 1, enter: 1, hop: 0 });

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c || !participant || !assets) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const tick = (t: number) => {
      if (reduced) render(c, 0.15, still());
      else render(c, (t / 1000 / LOOP) % 1, scene(t));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [participant, assets, scene]);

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
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) setParticipant(data.participant);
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
      const { el, c } = offscreen(480);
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
    <main className={`${chakra.className} relative min-h-svh overflow-hidden bg-black px-6 pt-24 pb-6 text-white`}>
      {["-left-32 top-24 w-96", "-right-24 -bottom-24 w-[30rem]", "left-[44%] bottom-10 w-24"].map((place) => (
        <svg key={place} viewBox="-50 -50 100 100" aria-hidden="true"
          className={`pointer-events-none absolute ${place} animate-[spin_60s_linear_infinite] fill-none stroke-[#609CFF]/20 motion-reduce:animate-none`}>
          {[0, 60, 120, 180, 240, 300].map((turn) => (
            <path key={turn} transform={`rotate(${turn})`} strokeWidth="0.5"
              d="M0 0V46M-9 30L0 21L9 30M-6 40L0 34L6 40" />
          ))}
        </svg>
      ))}
      <div className={`relative mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-5xl items-center gap-10 ${participant ? "lg:grid-cols-2" : "max-w-xl"}`}>
        <div className="mx-auto w-full max-w-md text-center">
          <h1 className={`${kleemax.className} uppercase text-4xl leading-snug text-[#609CFF] [text-shadow:0_0_20px_#609CFF] md:text-5xl`}>
            Get your ID card
          </h1>
          <p className="mt-4 mb-10 text-sm text-white/55">Your Winter of Code 6.0 contributor pass</p>
          {!participant ? (
            <form onSubmit={verify} className="border border-[#609CFF]/50 p-6 text-left">
            <label htmlFor="email" className="block text-sm mb-3">Your Devfolio email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/20 px-4 py-3 outline-none focus:border-[#609CFF]"
            />
            <button disabled={!!busy} className={`${solid} w-full mt-4`}>
              {busy ? "Verifying…" : "Generate my card"}
            </button>
          </form>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 mt-5">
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
            </div>
            <input ref={fileInput} type="file" accept="image/*" hidden onChange={upload} />
            <button
              className="mt-6 text-sm text-white/50 hover:text-white"
              onClick={() => { setParticipant(null); setPhoto(null); setEmail(""); setMessage(""); }}
            >
              Verify another email
            </button>
            </>
          )}
          {participant && fontMissing && (
          <p className="mt-4 text-sm text-amber-300">
            Your browser couldn’t read kleemaxdemo.ttf. Check the console.
          </p>
        )}
        {message && <p role="alert" className="mt-4 text-sm text-red-400">{message}</p>}
        </div>
        {participant && (
          <div className="order-first lg:order-none">
            <canvas
              ref={canvas}
              width={W}
              height={H}
              role="img"
              aria-label={`Winter of Code 6.0 contributor card for ${participant.name}`}
              className="mx-auto h-[70svh] w-auto max-w-full object-contain transition-transform duration-200 ease-out lg:h-[calc(100svh-8.5rem)]"
              onPointerMove={tilt}
              onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
              onClick={() => (poked.current = performance.now())}
            />
          </div>
        )}
      </div>
    </main>
  );
}