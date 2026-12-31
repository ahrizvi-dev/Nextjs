"use client";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

export const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "600" });
export const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const PAGES = ["/surprise", "/memories", "/letter", "/love"];

export function Nav({ at }: { at: number }) {
  const router = useRouter();
  return (
    <nav className="bar">
      <button onClick={() => router.push(PAGES[at - 1] ?? "/")}>Back</button>
      {PAGES.map((p, i) => <i key={p} className={i === at ? "dot on" : "dot"} />)}
      <button disabled={at === 4} onClick={() => router.push(PAGES[at + 1])}>Next</button>
    </nav>
  );
}

export function Screen({ at, children }: { at: number; children: React.ReactNode }) {
  return (
    <main className={`page ${serif.className}`}>
      {Array.from({ length: 60 }, (_, i) => (
        <i key={i} className="star" style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 37.3) % 100}%`, animationDelay: `${(i % 7) * 0.4}s` }} />
      ))}
      <section>{children}</section>
      <Nav at={at} />
    </main>
  );
}