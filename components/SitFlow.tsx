"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Ticks from "./Ticks";
import { CHAPTERS, QUESTIONS, TYPE_LABEL, type Answer, type Question } from "@/lib/content";
import { loadDraft, saveDraft, submitSitting, type Draft } from "@/lib/store";

type Stage = "loading" | "intro" | "chapter" | "question" | "finish";
const N = QUESTIONS.length;

export default function SitFlow() {
  const [stage, setStage] = useState<Stage>("loading");
  const [answers, setAnswers] = useState<Answer[]>(() => new Array(N).fill(null));
  const [i, setI] = useState(0);
  const [resume, setResume] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);

  // Restore an in-progress sitting so a refresh doesn't lose answers.
  useEffect(() => {
    const d = loadDraft();
    if (d && d.answers.length === N && d.answers.some((a) => a !== null)) setResume(d);
    setStage("intro");
  }, []);

  // Persist progress on every change once the sitting has begun.
  useEffect(() => {
    if (stage === "chapter" || stage === "question") saveDraft({ answers, i, stage });
  }, [stage, answers, i]);

  // Move focus to the new screen's heading on every screen change.
  useEffect(() => {
    if (stage === "loading") return;
    head.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [stage, i]);

  const done = answers.filter((a) => a !== null).length;
  const progress = stage === "finish" ? 1 : stage === "intro" || stage === "loading" ? 0 : done / N;

  const begin = () => { setAnswers(new Array(N).fill(null)); setI(0); setResume(null); setStage("chapter"); };
  const resumeSitting = () => {
    if (!resume) return;
    setAnswers(resume.answers); setI(resume.i); setStage(resume.stage); setResume(null);
  };
  const setAnswer = useCallback((idx: number, a: Answer) => setAnswers((p) => { const c = [...p]; c[idx] = a; return c; }), []);

  const advance = async () => {
    if (answers[i] === null || saving) return;
    const n = i + 1;
    if (n >= N) {
      setSaving(true);
      await submitSitting(answers);
      setSaving(false);
      setStage("finish");
      return;
    }
    setI(n);
    setStage(QUESTIONS[n].ch !== QUESTIONS[i].ch ? "chapter" : "question");
  };
  const back = () => { if (i > 0) { setI(i - 1); setStage("question"); } };

  let body: React.ReactNode = null;
  if (stage === "intro") {
    const at = resume ? resume.answers.filter((a) => a !== null).length : 0;
    body = (
      <>
        <p className="kicker" style={{ textAlign: "left" }}>The Choice Sheet · Twenty-five questions</p>
        <h1 className="heading" tabIndex={-1} ref={head} style={{ margin: "0 0 22px", maxWidth: "16ch" }}>What your choices say about you.</h1>
        <p className="lede" style={{ margin: "0 0 32px" }}>Twenty-five questions across five chapters. No score. No advice. Only your answers — and what they quietly observe. It takes around eight minutes.</p>
        {resume && (
          <div className="resume" role="group" aria-label="Resume your sitting">
            You’re {at} of {N} through a sitting.
            <div className="row-actions">
              <button type="button" className="btn" onClick={resumeSitting}>Resume <span className="arrow">→</span></button>
              <button type="button" className="linkbtn" onClick={begin}>Start over</button>
            </div>
          </div>
        )}
        <h2 className="tips-h">How to sit</h2>
        <ul className="tips">
          {["Answer as you are now, not as you’d like to be.", "Trust the first instinct. It is usually the honest one.", "Do it alone, and don’t look anything up. There are no right answers.", "You’ll get your answers back as a choice sheet, to compare with a later sitting."].map((t) => <li key={t}>{t}</li>)}
        </ul>
        {!resume && <button type="button" className="btn" onClick={begin}>Begin <span className="arrow">→</span></button>}
      </>
    );
  } else if (stage === "chapter") {
    const c = CHAPTERS[QUESTIONS[i].ch];
    body = (
      <>
        <div className="chapter-num">{c.num}</div>
        <div className="chapter-rule" />
        <h2 className="chapter-h" tabIndex={-1} ref={head}>{c.name}</h2>
        <p className="chapter-sub">{c.sub}</p>
        <button type="button" className="btn" onClick={() => setStage("question")}>Continue <span className="arrow">→</span></button>
      </>
    );
  } else if (stage === "question") {
    const q = QUESTIONS[i], c = CHAPTERS[q.ch], last = i === N - 1;
    body = (
      <>
        <div className="q-top"><span>{c.num} · {c.name}</span><span>{TYPE_LABEL[q.type]}</span></div>
        <h2 className="q-text" tabIndex={-1} ref={head} id="q-text">{q.text}</h2>
        <QuestionInput key={i} q={q} value={answers[i]} onChange={(a) => setAnswer(i, a)} onSubmit={advance} />
        <div className="q-nav">
          <button type="button" className="btn" disabled={answers[i] === null || saving} onClick={advance}>{last ? "Finish" : "Continue"} <span className="arrow">→</span></button>
          {i > 0 && <button type="button" className="linkbtn" onClick={back}>← Back</button>}
          <span className="spacer" />
          <span className="meta" style={{ margin: 0 }}>{i + 1} of {N}</span>
        </div>
      </>
    );
  } else if (stage === "finish") {
    body = (
      <div style={{ textAlign: "center" }}>
        <Ticks filled={N} />
        <h1 className="heading" tabIndex={-1} ref={head}>Your sitting is complete.</h1>
        <p className="lede">Your choice sheet is ready, and saved on this device. <em>Return in a few months or a year to retake — the comparison between two sheets is where the most important self-knowledge lives.</em></p>
        <div className="actions">
          <Link className="btn" href="/choice-sheet">See your sheet <span className="arrow">→</span></Link>
          <Link className="btn ghost" href="/portrait">Portrait</Link>
        </div>
        <p className="meta">25 choices <span className="dot">·</span> No score <span className="dot">·</span> No grade</p>
      </div>
    );
  }

  return (
    <>
      <div className="progress" role="progressbar" aria-label="Sitting progress" aria-valuemin={0} aria-valuemax={N} aria-valuenow={done}>
        <div className="fill" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <section className="sit" aria-label="Sitting">
        <div className="sit-inner" key={stage + ":" + i}>{body}</div>
      </section>
    </>
  );
}

/* ── Inputs ───────────────────────────────────────────────── */

function QuestionInput({ q, value, onChange, onSubmit }: { q: Question; value: Answer; onChange: (a: Answer) => void; onSubmit: () => void }) {
  if (q.type === "scale") {
    return (
      <div role="group" aria-labelledby="q-text">
        <div className="scale-labels"><span>{q.lo}</span><span>{q.hi}</span></div>
        <div className="scale-btns">
          {[1, 2, 3, 4, 5, 6, 7].map((v) => (
            <button key={v} type="button" className="scale-btn" aria-pressed={value === v} aria-label={`${v} of 7${v === 1 ? `, ${q.lo}` : v === 7 ? `, ${q.hi}` : ""}`} onClick={() => onChange(v)}>{v}</button>
          ))}
        </div>
      </div>
    );
  }
  if (q.type === "open") return <OpenField q={q} value={value as string | null} onChange={onChange} onSubmit={onSubmit} />;
  if (q.type === "ranked") return <Ranked q={q} value={value as string[] | null} onChange={onChange} />;
  return (
    <div className="choices" role="group" aria-labelledby="q-text">
      {q.options!.map((o, k) => (
        <button key={o} type="button" className="choice" aria-pressed={value === k} onClick={() => onChange(k)}>{o}</button>
      ))}
    </div>
  );
}

function OpenField({ q, value, onChange, onSubmit }: { q: Question; value: string | null; onChange: (a: Answer) => void; onSubmit: () => void }) {
  const [text, setText] = useState(value ?? "");
  return (
    <textarea
      className="open" rows={3} maxLength={300} value={text} placeholder={q.placeholder} aria-labelledby="q-text"
      onChange={(e) => { setText(e.target.value); onChange(e.target.value.trim() || null); }}
      onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) onSubmit(); }}
    />
  );
}

/** Ranking needs a deliberate act: move something, or explicitly keep the order. */
function Ranked({ q, value, onChange }: { q: Question; value: string[] | null; onChange: (a: Answer) => void }) {
  const [order, setOrder] = useState<string[]>(() => value ?? q.items!);
  const set = (o: string[]) => { setOrder(o); onChange([...o]); };
  const move = (pos: number, d: -1 | 1) => { const o = [...order]; [o[pos], o[pos + d]] = [o[pos + d], o[pos]]; set(o); };
  const live = useMemo(() => (value ? `Order set: ${order.join(", ")}.` : ""), [value, order]);
  return (
    <div role="group" aria-labelledby="q-text">
      <p className="rank-hint">Use the arrows to reorder — first is most preferred</p>
      <div className="rank">
        {order.map((lab, pos) => (
          <div className="rank-item" key={lab}>
            <span className="pos">{pos + 1}</span>
            <span className="lab">{lab}</span>
            <button type="button" disabled={pos === 0} aria-label={`Move ${lab} up`} onClick={() => move(pos, -1)}>↑</button>
            <button type="button" disabled={pos === order.length - 1} aria-label={`Move ${lab} down`} onClick={() => move(pos, 1)}>↓</button>
          </div>
        ))}
      </div>
      <div className="rank-keep">
        {value ? <span className="rank-hint" style={{ margin: 0 }}>Order set</span> : <button type="button" className="linkbtn" onClick={() => set(order)}>Keep this order</button>}
      </div>
      <span className="sr-only" aria-live="polite">{live}</span>
    </div>
  );
}
