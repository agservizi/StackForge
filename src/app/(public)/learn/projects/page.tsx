import { LearnPage } from "@/components/learn/learn-page";
import { learnPages } from "@/lib/learn-pages";

export const metadata = { title: "Learn Projects – StackForge" };

export default function LearnProjectsPage() {
  return <LearnPage {...learnPages.projects} />;
}
