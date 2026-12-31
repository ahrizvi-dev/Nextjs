"use client";
import Link from "next/link";
import { Screen } from "../shared";

export default function Memories() {
  return (
    <Screen at={1}>
      <h1>Little moments, kept</h1>
      <div className="photos">
        {[1, 2, 3, 4].map((n) => (
          <img key={n} src={`/photos/${n}.jpg`} alt={`Yaad ${n}`} style={{ animationDelay: `${n * 0.3}s`, rotate: n % 2 ? "-3deg" : "3deg" }} />
        ))}
      </div>
      <Link className="pill" href="/letter">Read my letter</Link>
    </Screen>
  );
}
