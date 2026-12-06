import PortraitView from "@/components/PortraitView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Portrait",
  description: "Every sitting you have made, with a link to each choice sheet and a way to retake.",
  path: "/portrait",
  noindex: true,
});

export default function PortraitPage() { return <PortraitView />; }
