/**
 * Cadence content: chapters and the full 25-question sitting.
 * Source of truth for questions: design/source-design/sit/index.html.
 *
 * `obs` (observations) are PLACEHOLDER TEMPLATE STRINGS carried over from the
 * design demo, not analysis. Only 10 of the 25 questions have one. How
 * production observations are produced is an open owner decision (see
 * docs/HANDOFF.md → "Open decisions").
 */

export type QType = "forced" | "either" | "pick" | "scale" | "open" | "ranked";
/** number = option index or 1–7 scale value; string = open text; string[] = ranked order. */
export type Answer = number | string | string[] | null;

export interface Chapter {
  num: string;
  roman: string;
  name: string;
  sub: string;
  /** Home-page copy. Written from question wording; confirm with owner. */
  look: string;
  sample: string;
}

export interface Question {
  ch: number;
  type: QType;
  text: string;
  options?: string[];
  items?: string[];
  lo?: string;
  hi?: string;
  placeholder?: string;
  obs?: (a: any) => string;
}

const clip = (s: string, n = 90) => (s.length > n ? s.slice(0, n - 1).trim() + "…" : s);

export const CHAPTERS: Chapter[] = [
  { num: "Chapter I", roman: "I", name: "Test of Tempo", sub: "How you move through a day.",
    look: "How you spend and sequence your time: when you start, what you finish, and what pulls you under.",
    sample: "When the morning is yours to spend, you’d rather…" },
  { num: "Chapter II", roman: "II", name: "Test of Threshold", sub: "Where you draw the line.",
    look: "What you accept and what you refuse: your boundaries, and how you sit with other people’s disappointment.",
    sample: "A thing you used to tolerate and no longer will." },
  { num: "Chapter III", roman: "III", name: "Test of Mirror", sub: "What you see when you look.",
    look: "The gap between how you present and how you are seen, and which version of yourself you trust.",
    sample: "One word a stranger has used about you that stuck." },
  { num: "Chapter IV", roman: "IV", name: "Test of Compass", sub: "What you’re pointed at.",
    look: "What you want, what you’d protect first, and how close your life is to the one you imagined.",
    sample: "If you had to choose now: depth, or breadth?" },
  { num: "Chapter V", roman: "V", name: "Test of Cadence", sub: "The shape of your repeating.",
    look: "The habits and rhythms that recur in your week, and the way change tends to arrive for you.",
    sample: "Something you’ve done at least a hundred times this year." },
];

export const TYPE_LABEL: Record<QType, string> = {
  forced: "Forced Choice",
  either: "Either / Or",
  pick: "Pick One",
  scale: "Scale 1–7",
  open: "Open Field",
  ranked: "Ranked Triplet",
};

const pickObs = (pairs: [string, string]) => (a: number) => pairs[a];

export const QUESTIONS: Question[] = [
  /* Chapter I */
  { ch: 0, type: "forced", text: "When the morning is yours to spend, you’d rather…",
    options: ["Begin slowly and finish late.", "Begin early and close everything before noon."],
    obs: pickObs([
      "You protect the slow start, and pay for it at the other end of the day. That is a trade, not a flaw.",
      "You buy calm by closing things early. The morning is where you do your deciding.",
    ]) },
  { ch: 0, type: "scale", text: "How often do you finish what you started this week?", lo: "almost never", hi: "always" },
  { ch: 0, type: "open", text: "The last thing that made you lose track of time.", placeholder: "Answer honestly.",
    obs: (a: string) => `“${clip(a)}” asked nothing of you except attention. The hours that vanish are often the ones you’d choose again.` },
  { ch: 0, type: "either", text: "A long task — you’d prefer to do it…",
    options: ["In one uninterrupted sitting.", "In planned segments, spread over days."] },
  { ch: 0, type: "ranked", text: "Order these by how you’d rather spend a quiet hour: read, walk, write.", items: ["Read", "Walk", "Write"] },

  /* Chapter II */
  { ch: 1, type: "forced", text: "Asked for a favour you can’t do well, you’d rather…",
    options: ["Say no, and explain nothing.", "Say yes, and improvise."] },
  { ch: 1, type: "scale", text: "How comfortable are you sitting with someone else’s disappointment?", lo: "it undoes me", hi: "it doesn’t move me",
    obs: (v: number) =>
      v <= 2 ? "Other people’s disappointment lands in you first. It is information; it needn’t be an instruction."
      : v <= 5 ? "You can sit with it for a while, though not indefinitely. Most people can."
      : "Disappointment passes through you quickly. Worth asking whether it also passes too quickly to learn from." },
  { ch: 1, type: "open", text: "A thing you used to tolerate and no longer will.", placeholder: "Be specific." },
  { ch: 1, type: "either", text: "A boundary works best when it’s…",
    options: ["Quiet and consistent.", "Named and defended."],
    obs: pickObs([
      "Consistency does your talking for you. People learn your limits without a speech.",
      "You prefer a boundary that can be seen. Naming it costs you something, and you pay it.",
    ]) },
  { ch: 1, type: "pick", text: "Which costs you most?",
    options: ["Being misunderstood by someone close.", "Being wrong in public.", "Wasting a good hour.", "Leaving something unfinished."] },

  /* Chapter III */
  { ch: 2, type: "open", text: "One word a stranger has used about you that stuck.", placeholder: "One word.",
    obs: (a: string) => `A stranger had only a few minutes. “${clip(a, 40)}” is what survived that short a look.` },
  { ch: 2, type: "forced", text: "You’d rather be seen as…",
    options: ["Interesting, not impressive.", "Impressive, not interesting."],
    obs: pickObs([
      "You’d trade applause for curiosity. That tends to age well.",
      "You’d rather be hard to ignore than easy to wonder about. Ask which audience that serves.",
    ]) },
  { ch: 2, type: "scale", text: "How accurately does your inner monologue match what you say out loud?",
    lo: "almost nothing makes it through", hi: "I say exactly what I think" },
  { ch: 2, type: "either", text: "The version of yourself you trust most is the one…",
    options: ["Alone at the end of the day.", "In the company of someone who knows you."] },
  { ch: 2, type: "open", text: "A compliment you’ve never quite believed.", placeholder: "What do people say?" },

  /* Chapter IV */
  { ch: 3, type: "forced", text: "If you had to choose now: depth, or breadth?", options: ["Depth.", "Breadth."] },
  { ch: 3, type: "open", text: "A thing you want that you don’t usually admit to.", placeholder: "Be honest." },
  { ch: 3, type: "scale", text: "How close is your life now to what you imagined at twenty?", lo: "completely different", hi: "exactly as planned",
    obs: (v: number) =>
      v <= 2 ? "Your life has outrun the plan. Nothing here says that is a loss."
      : v <= 5 ? "Parts of the plan held and parts were revised. That is the usual shape."
      : "You are living close to what you drew up at twenty. Rare, and worth checking that you still want it." },
  { ch: 3, type: "either", text: "A good life is closer to…",
    options: ["A few rooms, fully lived in.", "A grand tour of many rooms."] },
  { ch: 3, type: "ranked", text: "Order these by what you’d protect first: time, attention, reputation.",
    items: ["Time", "Attention", "Reputation"],
    obs: (o: string[]) => `You’d protect ${o[0].toLowerCase()} first and ${o[2].toLowerCase()} last. Your week probably already shows this.` },

  /* Chapter V */
  { ch: 4, type: "open", text: "Something you’ve done at least a hundred times this year.", placeholder: "A repeated act, however small.",
    obs: (a: string) => `“${clip(a)}” — a hundred small repetitions say more about you than any single decision.` },
  { ch: 4, type: "pick", text: "A habit you’d defend in court…",
    options: ["Walking somewhere the long way.", "Reading the same book twice.", "Never answering calls without warning.", "Keeping a strict morning sequence."] },
  { ch: 4, type: "scale", text: "How easily do you change your mind when given good reason?", lo: "I dig in hard", hi: "immediately — evidence always wins" },
  { ch: 4, type: "either", text: "Change, for you, tends to come…",
    options: ["Slowly, and then all at once.", "Steadily and deliberately."],
    obs: pickObs([
      "You may feel nothing for a long time, then everything. The quiet stretch is part of the work.",
      "You distrust sudden change, including your own. It makes you reliable, and sometimes late.",
    ]) },
  { ch: 4, type: "open", text: "Where, in your week, are you most recognisably yourself?", placeholder: "Day, time, place." },
];

/** Plain-text rendering of an answer, for the sheet and for comparisons. */
export function displayAnswer(q: Question, a: Answer): string {
  if (a === null || a === undefined) return "";
  if (q.type === "scale") return `${a} / 7`;
  if (q.type === "open") return String(a);
  if (q.type === "ranked") return (a as string[]).map((x, i) => `${i + 1} ${x}`).join("  ·  ");
  return q.options![a as number];
}

export function observe(q: Question, a: Answer): string | null {
  if (!q.obs || a === null) return null;
  return q.obs(a);
}

export { clip };
