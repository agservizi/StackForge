declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const metadata: {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    eyebrow: string;
    tags: string[];
    coverImage: string;
    relatedCourses: string[];
    readTime: string;
    publishedAt: string;
    featured: boolean;
  };

  const MDXComponent: ComponentType;
  export default MDXComponent;
}
