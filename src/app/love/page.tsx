"use client";
import Link from "next/link";
import { Screen, script } from "../shared";

export default function Love() {
  return (
    <Screen at={4}>
      <div className="heart">♥</div>
      <h1>I love you, more than all the flowers</h1>
      <p>Meri zindagi ka sab se pyara hissa banne ka shukriya. Happy New Year!</p>
      <p className={script.className} style={{ fontSize: "2rem" }}>Hamesha tumhara</p>
      <Link className="pill" href="/">Replay the surprise</Link>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className="float" style={{ left: `${(i * 29) % 100}vw`, animationDelay: `${i * 0.6}s` }}>♥</span>
      ))}
    </Screen>
  );
}