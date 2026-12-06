"use client";
import Link from "next/link";
import { useState } from "react";
import { QUESTIONS, CHAPTERS, TYPE_LABEL, observe } from "@/lib/content";

export default function TryOne() {
  const q = QUESTIONS[0];
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="try-card">
      <div className="q-top"><span>{CHAPTERS[0].num} · {CHAPTERS[0].name}</span><span>{TYPE_LABEL[q.type]}</span></div>
      <h3 className="q-text" style={{ marginTop: 0 }}>{q.text}</h3>
      <div className="choices" role="group" aria-label="Choose one">
        {q.options!.map((o, k) => (
          <button key={o} type="button" className="choice" aria-pressed={sel === k} onClick={() => setSel(k)}>{o}</button>
        ))}
      </div>
      <div aria-live="polite">
        {sel !== null && <div className="try-obs">{observe(q, sel)}</div>}
      </div>
      <div className="try-foot">
        <span>1 of 25 · about twenty seconds each</span>
        <Link className="linkbtn" href="/sit">Begin the full sitting →</Link>
      </div>
    </div>
  );
}
