"use client";
import { useState } from "react";
import Link from "next/link";
import { Screen } from "../shared";

const LETTER = `Meri Jaan,

Guzre saal ki sab se achi baat tum thi.
Meri har thakan tumhari ek muskurahat se utar jati hai.
Is naye saal mein zyada waqt aur zyada hansi ka wada.

Happy New Year ❤️`;

export default function Letter() {
  const [open, setOpen] = useState(false);
  return (
    <Screen at={2}>
      <h1>A letter for you</h1>
      {open ? (
        <div className="paper">{LETTER}</div>
      ) : (
        <button className="envelope" aria-label="Khat kholo" onClick={() => setOpen(true)}>♥</button>
      )}
      <Link className="pill" href="/love">One Last Surprise</Link>
    </Screen>
  );
}