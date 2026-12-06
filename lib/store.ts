"use client";
import { useCallback, useEffect, useState } from "react";
import type { Answer } from "./content";

/**
 * Persistence for sittings and the in-progress draft.
 *
 * This is the ONLY place that touches storage. It currently uses the browser's
 * localStorage, so nothing leaves the device. Where sittings really live
 * (database/provider), auth, retention and the email that delivers the sheet
 * are open owner decisions: swap this module's functions (and `submitSitting`)
 * for the real backend, keeping the signatures.
 */

export interface Sitting { id: string; date: string; answers: Answer[] }
export interface Draft { answers: Answer[]; i: number; stage: "intro" | "chapter" | "question" }

const SITTINGS_KEY = "cadence.sittings.v1";
const DRAFT_KEY = "cadence.draft.v1";
const EVENT = "cadence:store";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function write(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage unavailable (private mode / quota): degrade to in-memory only */ }
  window.dispatchEvent(new Event(EVENT));
}

export const loadSittings = () => read<Sitting[]>(SITTINGS_KEY, []);
export const loadDraft = () => read<Draft | null>(DRAFT_KEY, null);
export const saveDraft = (d: Draft | null) => write(DRAFT_KEY, d);

/** Persist a completed sitting and clear the draft. Replace with a real submit + email trigger. */
export async function submitSitting(answers: Answer[]): Promise<Sitting> {
  const s: Sitting = { id: crypto.randomUUID(), date: new Date().toISOString(), answers };
  write(SITTINGS_KEY, [...loadSittings(), s]);
  write(DRAFT_KEY, null);
  return s;
}

/** Sittings, or `null` until the client has read storage (avoids hydration mismatch). */
export function useSittings(): Sitting[] | null {
  const [s, setS] = useState<Sitting[] | null>(null);
  const refresh = useCallback(() => setS(loadSittings()), []);
  useEffect(() => {
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => { window.removeEventListener(EVENT, refresh); window.removeEventListener("storage", refresh); };
  }, [refresh]);
  return s;
}
