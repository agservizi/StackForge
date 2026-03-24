import { LearnPage } from "@/components/learn/learn-page";
import { learnPages } from "@/lib/learn-pages";

export const metadata = { title: "Learn Roadmap – StackForge" };

export default function LearnRoadmapPage() {
  return <LearnPage {...learnPages.roadmap} />;
}
