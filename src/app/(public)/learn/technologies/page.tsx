import { LearnPage } from "@/components/learn/learn-page";
import { learnPages } from "@/lib/learn-pages";

export const metadata = { title: "Learn Technologies – StackForge" };

export default function LearnTechnologiesPage() {
  return <LearnPage {...learnPages.technologies} />;
}
