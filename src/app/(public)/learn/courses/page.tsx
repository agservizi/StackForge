import { LearnPage } from "@/components/learn/learn-page";
import { learnPages } from "@/lib/learn-pages";

export const metadata = { title: "Learn Courses – StackForge" };

export default function LearnCoursesPage() {
  return <LearnPage {...learnPages.courses} />;
}
