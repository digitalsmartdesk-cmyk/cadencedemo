import Link from "next/link";
import TryOne from "@/components/home/TryOne";
import ChapterTabs from "@/components/home/ChapterTabs";

const FAQ: [string, string][] = [
  ["Is there a right answer?", "No. Answer as you are now, not as you’d like to be. The first instinct is usually the honest one."],
  ["Do I get a score or a type?", "No. Cadence gives you neither. You get your own answers back, each with a short observation, so there is nothing to pass or fail."],
  ["Is this a psychological test?", "It is a reflective tool, not a psychometric one. It doesn’t claim to measure fixed traits. It records your choices so you can compare them over time, and it shouldn’t be used for hiring or clinical decisions."],
  ["When should I sit again?", "In a few months, or a year. Sooner than that and little will have moved. The comparison between two sheets is where most of the value is."],
  ["Who sees my answers?", "In this build, no one: answers are saved in your browser on this device and are not sent anywhere. A full statement of how answers are stored, kept and deleted is still to be written before launch."],
];

export default function Home() {
  return (
    <>
      {/* hero */}
      <section className="band forest hero2" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="hero2-grid">
            <div>
              <p className="eyebrow">A reflective instrument for working life</p>
              <h1 className="display h-xl">What your working life reveals about who you <em>actually</em> are.</h1>
              <p className="copy">Cadence is a twenty-five-question sitting for people who have worked long enough to suspect they’ve changed, and want to see how. No score. No type. Your own choices, handed back with a quiet observation beside each.</p>
              <div className="row-actions">
                <Link className="btn light" href="/sit">Begin Cadence <span className="arrow">→</span></Link>
                <a className="btn ghost-light" href="#try">Try one question</a>
              </div>
            </div>
            <div className="rhythm" aria-hidden="true">
              {Array.from({ length: 25 }, (_, k) =>
                k === 12 ? <i key={k} className="now" /> : <i key={k} style={{ animationDelay: `${(k % 5) * 0.2 + Math.floor(k / 5) * 0.07}s` }} />
              )}
            </div>
          </div>
          <div className="stats">
            {[["25", "Choices"], ["~8", "Minutes"], ["5", "Chapters"], ["0", "Scores"]].map(([n, l]) => (
              <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* try one */}
      <section className="band" id="try" aria-labelledby="try-h">
        <div className="wrap try-grid">
          <div>
            <p className="eyebrow">Try one</p>
            <h2 className="display h-lg" id="try-h">Feel it before you commit.</h2>
            <p className="copy" style={{ marginTop: 26 }}>This is the first question of the real thing. Choose one. Your sheet would carry what you picked, with a short observation beside it.</p>
          </div>
          <TryOne />
        </div>
      </section>

      {/* idea */}
      <section className="band sand" id="why" aria-labelledby="why-h">
        <div className="wrap">
          <p className="eyebrow"><b>01</b> The idea</p>
          <h2 className="display h-xl statement" id="why-h">Quizzes tell you what you <em>are</em>. Cadence shows you what you <em>choose</em>.</h2>
          <div className="two-copy">
            <p className="copy">A personality quiz hands you a type: a label you can carry into a meeting but can’t do much with. Cadence works the other way. It asks you to choose between two kinds of morning, two kinds of boundary, two ways of being seen.</p>
            <p className="copy">The premise is that choices cost something, so they are harder to flatter than ratings of yourself. What you pick, and what you leave behind, becomes a record you can read back, and read again a year later.</p>
          </div>
          <table className="compare">
            <caption className="sr-only">A typical personality quiz compared with Cadence</caption>
            <thead><tr className="cmp-row head"><th scope="col"><span className="sr-only">Aspect</span></th><th scope="col" className="them">A typical personality quiz</th><th scope="col" className="us">Cadence</th></tr></thead>
            <tbody>
              {[
                ["It asks", "How you’d describe yourself", "What you’d actually choose"],
                ["You get", "A type or a score", "Your own answers, with an observation each"],
                ["It’s for", "Once, to be labelled", "Again, to see what moved"],
                ["It tells you", "Who you are", "What your choices might be buying you, or costing you"],
              ].map(([k, a, b]) => (
                <tr className="cmp-row" key={k}><th scope="row" className="k">{k}</th><td className="them">{a}</td><td className="us">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* who */}
      <section className="band" id="who" aria-labelledby="who-h">
        <div className="wrap">
          <p className="eyebrow"><b>02</b> Who it’s for</p>
          <h2 className="display h-lg" id="who-h" style={{ maxWidth: "20ch" }}>Made for people with some history.</h2>
          <p className="copy" style={{ marginTop: 24 }}>Working adults past the first rungs, with enough years to have habits and enough doubt to question them. If you’ve outgrown quizzes that sort you into four colours, this is for you.</p>
          <div className="persona"><span className="who">Mid-career</span><span className="say">You’re good at the job and no longer sure it’s yours.</span><span className="gives">Get a calmer read than a bad Sunday evening gives you.</span></div>
          <div className="persona"><span className="who">New leaders</span><span className="say">You manage people now, and you’re meeting habits you didn’t know you had.</span><span className="gives">Keep a sheet from before the promotion. You’ll want to compare it later.</span></div>
          <div className="persona"><span className="who">At a turning point</span><span className="say">You’re weighing a change of job, city or direction.</span><span className="gives">See what you choose when something has to give, then decide with that in view.</span></div>
          <div className="notfor"><span className="lab">Cadence is</span><span className="n">not a score.</span><span className="n">not a type.</span><span className="n">not a hiring tool.</span><span className="n">not clinical.</span></div>
        </div>
      </section>

      {/* how */}
      <section className="band sand" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <p className="eyebrow"><b>03</b> How it works</p>
          <h2 className="display h-lg" id="how-h" style={{ maxWidth: "16ch" }}>Sit once. Read it back. Return later.</h2>
          <ol className="timeline">
            <li className="tl now"><div className="when">Day one · about 8 minutes</div><h3>Sit</h3><p>Twenty-five choices across five chapters. Do it alone, without looking anything up. There are no right answers.</p></li>
            <li className="tl"><div className="when">When you finish</div><h3>Receive</h3><p>Your choice sheet: each of your answers with a short observation beside it. Nothing is scored or graded.</p></li>
            <li className="tl"><div className="when">In a few months, or a year</div><h3>Return</h3><p>Sit again. Your Portrait keeps every sitting, and sheets from two dates sit side by side so you can see what moved.</p></li>
          </ol>
        </div>
      </section>

      {/* chapters */}
      <section className="band forest" id="chapters" aria-labelledby="chapters-h">
        <div className="wrap">
          <p className="eyebrow"><b>04</b> What it asks</p>
          <h2 className="display h-lg" id="chapters-h" style={{ maxWidth: "20ch" }}>Five chapters. Each looks at one side of how you work and live.</h2>
          <ChapterTabs />
          <ul className="formats" aria-label="Question formats">
            {["Forced choice", "Either / or", "Scale 1–7", "Open field", "Ranked triplet"].map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </section>

      {/* receive */}
      <section className="band" id="receive" aria-labelledby="receive-h">
        <div className="wrap">
          <p className="eyebrow"><b>05</b> What you receive</p>
          <h2 className="display h-lg" id="receive-h" style={{ maxWidth: "22ch" }}>A sheet of your own answers. Then, a year on, a second one.</h2>
          <p className="copy" style={{ marginTop: 24 }}>Each observation is a mirror, not a verdict. It won’t tell you what to do. The second sheet is where it pays off: the difference between the two is the self-knowledge.</p>
          <div className="duo">
            <div className="panel">
              <span className="ptag">Your sheet · sample</span>
              <div className="entry">
                <div className="q">Chapter I · Test of Tempo · When the morning is yours to spend, you’d rather…</div>
                <div className="a">Begin slowly and finish late.</div>
                <div className="o">You protect the slow start, and pay for it at the other end of the day. That is a trade, not a flaw.</div>
              </div>
            </div>
            <div className="panel">
              <span className="ptag">Two sittings · illustrative</span>
              <div className="pair-head"><span>Sitting 1 · Mar 2026</span><span>Sitting 2 · Dec 2026</span></div>
              <div className="pair-item"><div className="pq">The morning</div><div className="pair"><div className="cell">Begin early and close everything before noon.</div><div className="cell chg">Begin slowly and finish late.</div></div></div>
              <div className="pair-item"><div className="pq">Life now vs. what you imagined at twenty</div><div className="pair"><div className="cell">3 / 7</div><div className="cell chg">5 / 7</div></div></div>
              <div className="pair-item"><div className="pq">Change tends to come…</div><div className="pair"><div className="cell">Steadily and deliberately.</div><div className="cell">Steadily and deliberately.</div></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="band sand" id="faq" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow"><b>06</b> Questions</p>
            <h2 className="display h-lg" id="faq-h">Before you begin.</h2>
          </div>
          <div>
            {FAQ.map(([q, a]) => (
              <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* closer */}
      <section className="band deep closer2" aria-labelledby="close-h">
        <div className="wrap">
          <div className="mini" aria-hidden="true">{Array.from({ length: 10 }, (_, k) => <i key={k} />)}</div>
          <h2 className="display h-xl" id="close-h">Twenty-five choices. About eight minutes.</h2>
          <p className="copy">No score, no type. Just your own answers, kept so you can read them again.</p>
          <Link className="btn light" href="/sit">Begin Cadence <span className="arrow">→</span></Link>
        </div>
      </section>
    </>
  );
}
