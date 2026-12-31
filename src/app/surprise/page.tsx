"use client";
import { useEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "600" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400" });

const WIFE_NAME = "Meri Jaan";
const COLORS = ["#f7b6d2", "#fff1f6", "#b9c4ff", "#e3c6ff"];
const START = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 3.7 + (i % 3)) % 100,
  h: `${8 + ((i * 17) % 30)}%`,
  size: 30 + ((i * 13) % 34),
  delay: (i % 9) * 0.25,
}));

export default function Surprise() {
  const router = useRouter();
  const [time, setTime] = useState("");
  const [planted, setPlanted] = useState<typeof START>([]);

  useEffect(() => {
    const tick = () => {
      const s = Math.max(0, Math.floor((new Date(2027, 0, 1).getTime() - Date.now()) / 1000));
      setTime(s ? `${Math.floor(s / 3600)}h ${Math.floor(s / 60) % 60}m ${s % 60}s until 2027` : "Happy New Year! 🎉");
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const plant = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const box = e.currentTarget.getBoundingClientRect();
    const flower = {
      x: ((e.clientX - box.left) / box.width) * 100,
      h: `${box.bottom - e.clientY}px`,
      size: 34 + Math.random() * 26,
      delay: 0,
    };
    setPlanted((list) => [...list, flower]);
  };

  return (
    <main className={`garden ${serif.className}`} onClick={plant}>
      {Array.from({ length: 60 }, (_, i) => (
        <i key={i} className="star" style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 37.3) % 100}%`, animationDelay: `${(i % 7) * 0.4}s` }} />
      ))}

      {[...START, ...planted].map((f, i) => (
        <span key={i} className="stem" style={{ left: `${f.x}%`, height: f.h, animationDelay: `${f.delay}s` }}>
          <span className="bloom" style={{ width: f.size, height: f.size, color: COLORS[i % 4], animationDelay: `${f.delay + 0.8}s` }}>
            {[0, 72, 144, 216, 288].map((r) => (
              <b key={r} style={{ transform: `rotate(${r}deg) translateY(-55%)` }} />
            ))}
          </span>
        </span>
      ))}

      <section>
        <p className={`for ${script.className}`}>For {WIFE_NAME}</p>
        <h1>A garden for our 2027</h1>
        <p>Tap anywhere in the night to plant one more flower.</p>
        <p className="count">{time}</p>
        <button className="soft" onClick={() => router.push("/memories")}>See our memories</button>
      </section>
    </main>
  );
}