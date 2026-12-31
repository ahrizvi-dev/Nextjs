"use client";
import Link from "next/link";
import { Screen } from "../shared";
const PHOTOS = [
  "/WhatsApp Image 2026-12-31 at 6.58.17 PM.jpeg",
  "/WhatsApp Image 2026-12-31 at 6.58.35 PM.jpeg",
  "/WhatsApp Image 2026-12-31 at 6.58.36 PM (1).jpeg",
  "/WhatsApp Image 2026-12-31 at 6.58.36 PM.jpeg",
];
export default function Memories() {
  return (
    <Screen at={1}>
      <h1>Little moments, kept</h1>
      <div className="photos">
        {PHOTOS.map((src, i) => (
          <img key={src} src={src} alt={`Yaad ${i + 1}`} style={{ animationDelay: `${i * 0.3}s`, rotate: i % 2 ? "3deg" : "-3deg" }} />
        ))}
      </div>
      <Link className="pill" href="/letter">Read my letter</Link>
    </Screen>
  );
}
