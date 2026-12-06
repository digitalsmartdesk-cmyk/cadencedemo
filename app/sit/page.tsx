import SitFlow from "@/components/SitFlow";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Begin",
  description: "Twenty-five questions across five chapters. No score, no advice: your own choices and what they quietly observe. About eight minutes.",
  path: "/sit",
});

export default function SitPage() { return <SitFlow />; }
