"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const WIFE_NAME = "Fajar"; // wife ka naam
const BIRTHDAY = "2604"; // din + mahina (DDMM), 5 March = "0503"
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "⌫"];

export default function Home() {
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [open, setOpen] = useState(false);
const router = useRouter();

  const press = (k: string) => {
    setWrong(false);
    setCode((c) =>
      k === "Clear" ? "" : k === "⌫" ? c.slice(0, -1) : (c + k).slice(0, BIRTHDAY.length)
    );
  };

  const unlock = () => {
    if (code === BIRTHDAY) return router.push("/surprise");
    setWrong(true);
    setCode("");
  };

  return (
    <main>
      {Array.from({ length: 60 }, (_, i) => (
        <i
          key={i}
          className="star"
          style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 37.3) % 100}%`, animationDelay: `${(i % 7) * 0.4}s` }}
        />
      ))}

      {open ? (
        <section>{/* Agla page yahan banega */}</section>
      ) : (
        <section className="arch">
          <h1>Happy New Year, {WIFE_NAME}</h1>
          <p>Tumhara birthday kab hai? (din aur mahina)</p>
          <div className="display">{"•".repeat(code.length)}</div>
          <p className="error" role="alert">{wrong ? "Yeh sahi nahi, dobara try karo" : ""}</p>
          <div className="keys">
            {KEYS.map((k) => (
              <button key={k} onClick={() => press(k)}>{k}</button>
            ))}
          </div>
          <button onClick={unlock}>Unlock my surprise</button>
        </section>
      )}
    </main>
  );
}