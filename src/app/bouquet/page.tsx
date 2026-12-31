"use client";
import { useEffect, useRef } from "react";

type G = CanvasRenderingContext2D;
const ROSES = [[118, 232, 52], [284, 228, 54], [156, 158, 52], [252, 154, 50], [130, 300, 42], [272, 298, 44], [200, 232, 72]];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function petal(g: G, r: number, angle: number, light: number) {
  g.save();
  g.rotate(angle);
  const fill = g.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.05);
  fill.addColorStop(0, `hsl(340 85% ${light - 22}%)`);
  fill.addColorStop(0.7, `hsl(338 80% ${light}%)`);
  fill.addColorStop(1, `hsl(336 90% ${light + 18}%)`);
  g.fillStyle = fill;
  g.shadowColor = "rgba(40,0,15,.6)";
  g.shadowBlur = 12;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(-r * 0.95, -r * 0.3, -r * 0.8, -r * 1.1, -r * 0.1, -r * 0.98);
  g.quadraticCurveTo(0, -r * 0.9, r * 0.15, -r);
  g.bezierCurveTo(r * 0.85, -r * 1.05, r * 0.95, -r * 0.3, 0, 0);
  g.fill();
  g.shadowBlur = 0;
  g.strokeStyle = "rgba(255,200,220,.35)";
  g.lineWidth = 0.8;
  g.stroke();
  g.restore();
}

function rose(R: number) {
  const c = document.createElement("canvas");
  c.width = c.height = R * 8;
  const g = c.getContext("2d")!;
  g.scale(3, 3);
  g.translate((R * 4) / 3, (R * 4) / 3);
  g.scale(1, 0.9);
  for (let layer = 0; layer < 7; layer++) {
    const n = layer < 2 ? 6 : 5;
    for (let i = 0; i < n; i++)
      petal(g, R * (1.15 - layer * 0.13) * rand(0.92, 1.05), (i / n) * Math.PI * 2 + layer * 0.7 + rand(-0.15, 0.15), 36 + layer * 2);
  }
  for (let i = 0; i < 14; i++) {
    const r = R * (0.34 - i * 0.022), a = i * 2.4;
    g.strokeStyle = i % 2 ? "#ff7aa8" : "#7a0a33";
    g.lineWidth = R * 0.045;
    g.beginPath();
    g.arc(Math.cos(a) * 2, Math.sin(a) * 2, r, a, a + 3.6);
    g.stroke();
  }
  return c;
}

function leaf(g: G, x: number, y: number, a: number, len: number) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  const fill = g.createLinearGradient(0, -len / 3, 0, len / 3);
  fill.addColorStop(0, "#4f9a63");
  fill.addColorStop(1, "#123d27");
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -len * 0.45, len, 0);
  g.quadraticCurveTo(len * 0.5, len * 0.45, 0, 0);
  g.fill();
  g.strokeStyle = "rgba(200,255,210,.35)";
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(len * 0.85, 0);
  g.stroke();
  g.restore();
}

function shape(g: G, path: string, from: string, to: string) {
  const fill = g.createLinearGradient(80, 250, 320, 620);
  fill.addColorStop(0, from);
  fill.addColorStop(1, to);
  g.fillStyle = fill;
  g.fill(new Path2D(path));
}

function base() {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 2160;
  const g = c.getContext("2d")!;
  g.scale(3, 3);
  shape(g, "M55 215 L200 300 L345 215 L245 505 L155 505 Z", "#8d6e7b", "#3b2530");
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2;
    leaf(g, 200 + Math.cos(a) * 75, 225 + Math.sin(a) * 65, a + rand(-0.4, 0.4), rand(35, 62));
  }
  shape(g, "M50 240 Q130 330 232 505 L165 510 Z", "#f4e6ea", "#a8909a");
  shape(g, "M350 240 Q270 330 168 505 L235 510 Z", "#e8d5dc", "#8f7580");
  shape(g, "M165 500 L235 500 L262 635 Q200 615 138 635 Z", "#eadbe0", "#917984");
  shape(g, "M200 502 C130 450 105 530 200 510 C295 530 270 450 200 502 Z", "#ff9ec2", "#b0134f");
  shape(g, "M194 508 L150 600 L172 592 L180 610 L204 512 Z", "#ff8ab5", "#a80f49");
  shape(g, "M206 508 L250 600 L228 592 L220 610 L196 512 Z", "#ff8ab5", "#a80f49");
  shape(g, "M186 494 h28 v24 h-28 Z", "#ffb3d0", "#c2185b");
  return c;
}

export default function Bouquet() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext("2d")!;
    const back = base();
    const heads = ROSES.map(([, , R]) => rose(R));
    const start = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const W = innerWidth, H = innerHeight, q = devicePixelRatio || 1;
      canvas.width = W * q;
      canvas.height = H * q;
      g.scale(q, q);
      const bg = g.createRadialGradient(W / 2, H * 0.4, 20, W / 2, H * 0.4, H * 0.8);
      bg.addColorStop(0, "#3d0a22");
      bg.addColorStop(1, "#0b0106");
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);

      g.fillStyle = "rgba(230,60,120,.75)";
      for (let i = 0; i < 30; i++) {
        g.beginPath();
        g.ellipse((i * 97 + Math.sin(t + i) * 30) % W, (i * 131 + t * (18 + (i % 5) * 9)) % H, 7, 4, t + i, 0, 7);
        g.fill();
      }

      const k = Math.min(W / 400, H / 720);
      g.translate((W - 400 * k) / 2, (H - 720 * k) / 2);
      g.scale(k, k);
      g.globalAlpha = Math.min(1, t);
      g.drawImage(back, 0, 0, 400, 720);
      g.globalAlpha = 1;

      ROSES.forEach(([x, y, R], i) => {
        const p = Math.min(1, Math.max(0, (t - 0.8 - i * 0.5) / 1.6));
        if (!p) return;
        const size = ((R * 8) / 3) * (1 - (1 - p) ** 3);
        g.save();
        g.translate(x + Math.sin(t + i) * 1.5, y);
        g.rotate((1 - p) * -1.2);
        g.drawImage(heads[i], -size / 2, -size / 2, size, size);
        g.restore();
      });

      g.fillStyle = "#fbe4ee";
      g.textAlign = "center";
      g.font = "italic 19px Georgia";
      g.fillText("Yeh phool kabhi nahi murjhayenge.".slice(0, Math.max(0, Math.floor((t - 1) * 14))), 200, 60);
      g.fillText("Sirf tumhara, hamesha ❤".slice(0, Math.max(0, Math.floor((t - 6) * 10))), 200, 675);

      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%" }} />;
}