"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { CHAPTERS, QUESTIONS, clip, displayAnswer, observe } from "@/lib/content";
import { useSittings } from "@/lib/store";
import { fmt } from "@/lib/format";

export default function SheetView() {
  const sittings = useSittings();
  const param = parseInt(useSearchParams().get("sitting") ?? "", 10);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (sittings) title.current?.focus({ preventScroll: true }); }, [sittings]);

  if (!sittings) return <section className="page" aria-busy="true" />;
  if (!sittings.length) {
    return (
      <section className="page">
        <div className="center">
          <h1 className="heading" ref={title} tabIndex={-1}>No sheet yet.</h1>
          <p className="lede">Your choice sheet appears here once you have completed a sitting.</p>
          <Link className="btn" href="/sit">Begin Cadence <span className="arrow">→</span></Link>
        </div>
      </section>
    );
  }
  const idx = Number.isFinite(param) ? Math.min(sittings.length, Math.max(1, param)) - 1 : sittings.length - 1;
  const s = sittings[idx], prev = idx > 0 ? sittings[idx - 1] : null;

  return (
    <section className="page">
      <div className="sheet">
        <h1 className="sheet-title" ref={title} tabIndex={-1}>Your Choice Sheet</h1>
        <p className="sheet-sub">Sitting {idx + 1} · {fmt(s.date)}. Twenty-five choices, and a quiet observation beside those that have one. No score, no advice.</p>
        <div className="note">Observations are template text, not analysis</div>
        <div className="guide">
          <h2>How to read this sheet</h2>
          <p>Each observation is a mirror, not a verdict. Notice which ones you’d argue with; those are usually the most useful. Keep the sheet, and sit again in a few months to see what has moved.</p>
        </div>
        {CHAPTERS.map((c, ci) => (
          <section className="chap" key={c.name} aria-labelledby={`chap-${ci}`}>
            <div className="chap-label">{c.num}</div>
            <h2 className="chap-name" id={`chap-${ci}`}>{c.name}</h2>
            {QUESTIONS.map((q, qi) => {
              if (q.ch !== ci) return null;
              const a1 = displayAnswer(q, s.answers[qi]);
              const o = observe(q, s.answers[qi]);
              const a0 = prev ? displayAnswer(q, prev.answers[qi]) : null;
              return (
                <div className="entry" key={qi}>
                  <div className="q">{q.text}</div>
                  <div className="a">{a1}</div>
                  {o && <div className="o">{o}</div>}
                  {prev && a0 !== null && (
                    <div className="prev">
                      {a0 === a1 ? <><b>Unchanged</b> since sitting {idx}</> : <><b>Changed</b> — sitting {idx}: {clip(a0, 60)}</>}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}
        <div className="actions">
          <Link className="btn ghost" href="/portrait">Portrait</Link>
          <Link className="btn" href="/sit">Retake <span className="arrow">→</span></Link>
        </div>
      </div>
    </section>
  );
}
