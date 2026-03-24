import { LearnPage } from "@/components/learn/learn-page";
import { learnPages } from "@/lib/learn-pages";

export const metadata = { title: "Learn Exercises – StackForge" };

export default function LearnExercisesPage() {
  return <LearnPage {...learnPages.exercises} />;
}
