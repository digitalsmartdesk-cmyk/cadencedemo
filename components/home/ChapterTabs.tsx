"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { CHAPTERS } from "@/lib/content";

export default function ChapterTabs() {
  const [n, setN] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = CHAPTERS[n];
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (n + d + CHAPTERS.length) % CHAPTERS.length;
    setN(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="chap-ui">
      <div className="chap-tabs" role="tablist" aria-label="Chapters" aria-orientation="vertical" onKeyDown={onKey}>
        {CHAPTERS.map((ch, i) => (
          <button
            key={ch.name}
            ref={(el) => { refs.current[i] = el; }}
            type="button" role="tab" id={`chap-tab-${i}`} aria-controls="chap-panel"
            aria-selected={n === i} tabIndex={n === i ? 0 : -1}
            className="chap-tab" onClick={() => setN(i)}
          >
            <span className="r">{ch.roman}</span><span>{ch.name}</span>
          </button>
        ))}
      </div>
      <div className="chap-panel" id="chap-panel" role="tabpanel" aria-labelledby={`chap-tab-${n}`} key={n}>
        <div className="pn">{c.num}</div>
        <h3>{c.name}</h3>
        <p className="sub">{c.sub}</p>
        <p className="look">{c.look}</p>
        <div className="sq"><small>Sample question</small><div>“{c.sample}”</div></div>
      </div>
    </div>
  );
}
