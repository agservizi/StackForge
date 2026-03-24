import type { MDXComponents } from "mdx/types";
import { CourseCallout } from "@/components/blog/course-callout";

const components: MDXComponents = {
  h1: (props) => <h1 className="mt-10 text-3xl font-bold tracking-tight first:mt-0 sm:text-4xl" {...props} />,
  h2: (props) => <h2 className="mt-10 text-2xl font-semibold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 text-xl font-semibold tracking-tight" {...props} />,
  p: (props) => <p className="mt-4 text-[15px] leading-8 text-muted-foreground" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-8 text-muted-foreground" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-[15px] leading-8 text-muted-foreground" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  a: (props) => <a className="font-medium text-primary underline underline-offset-4" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-6 rounded-r-2xl border-l-4 border-primary/40 bg-primary/5 px-5 py-4 text-[15px] italic text-foreground/85"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded-md bg-slate-950 px-1.5 py-1 font-mono text-[0.9em] text-cyan-200 dark:bg-slate-900"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950 p-5 text-sm text-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.18)]"
      {...props}
    />
  ),
  CourseCallout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
