"use client";
import Link from "next/link";
import Ticks from "./Ticks";
import { useSittings } from "@/lib/store";
import { fmt, fmtShort } from "@/lib/format";

export default function PortraitView() {
  const sittings = useSittings();
  if (!sittings) return <section className="page" aria-busy="true" />;
  const n = sittings.length;
  return (
    <section className="page">
      <div className="page-head">
        <div><span className="forest">Portrait</span><span className="dot">·</span><span>{n ? `${n} sitting${n > 1 ? "s" : ""}` : "no sittings yet"}</span></div>
        <div>{fmt(new Date().toISOString())}</div>
      </div>
      <div className="center">
        <p className="kicker">Your Portrait <span className="dot">·</span> {n ? "Sitting recorded" : "Awaiting first sitting"}</p>
        {n ? <Ticks filled={25} /> : <Ticks nowIdx={12} />}
        <h1 className="heading">{n ? "Your portrait is taking shape." : "Your portrait starts here."}</h1>
        {n === 0 ? (
          <>
            <p className="lede">Complete Cadence to see your choice sheet. Return in a few months or a year to retake — <em>the comparison between two sheets is where the most important self-knowledge lives.</em></p>
            <Link className="btn" href="/sit">Begin Cadence <span className="arrow">→</span></Link>
            <p className="meta">25 choices <span className="dot">·</span> ~8 minutes <span className="dot">·</span> No score</p>
          </>
        ) : (
          <>
            <p className="lede">{n === 1 ? "One sheet is a snapshot. " : "Two sheets, side by side. "}<em>{n === 1 ? "Retake it later and the comparison begins." : "Open the latest to see what moved."}</em></p>
            <ul className="sittings" style={{ listStyle: "none", paddingLeft: 0 }}>
              {sittings.map((s, k) => (
                <li className="sitting" key={s.id}>
                  <div><div className="n">Sitting {k + 1}</div><div className="d">{fmtShort(s.date)}</div></div>
                  <Link className="linkbtn" href={`/choice-sheet?sitting=${k + 1}`}>View sheet →</Link>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn" href="/choice-sheet">Latest sheet <span className="arrow">→</span></Link>
              <Link className="btn ghost" href="/sit">Retake</Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
