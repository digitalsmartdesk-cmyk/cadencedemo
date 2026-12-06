import { Suspense } from "react";
import SheetView from "@/components/SheetView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Choice Sheet",
  description: "Your answers from a sitting, each with a short observation beside it. Not a score, not a verdict.",
  path: "/choice-sheet",
  noindex: true,
});

export default function ChoiceSheetPage() {
  return <Suspense fallback={<section className="page" aria-busy="true" />}><SheetView /></Suspense>;
}
