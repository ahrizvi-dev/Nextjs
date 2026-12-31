"use client";
import { useState } from "react";
import Link from "next/link";
import { Screen } from "../shared";

const LETTER = `Dear Fajar,
Another year is here, and before it begins I wanted to say thank you.
Thank you for the laughs, the long talks and the quiet moments that needed no words. You made ordinary days feel special, and even the hard ones felt lighter with you around.
I hope 2027 brings you big smiles, good health and every dream you are working for. And I hope I get to be there to cheer for each one.
Happy New Year, my love 💗`;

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