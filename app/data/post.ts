// data/posts.ts
export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
};

export const posts: Post[] = [
  {
    id: 1,
    slug: "bancaseguros-2026",
    title: "Tendencias en bancaseguros 2026",
    excerpt: "Lo que viene para el sector.",
    content: "Contenido completo del post sobre bancaseguros...",
    date: "2026-11-01",
  },
  {
    id: 2,
    slug: "telecom-5g",
    title: "5G y la nueva conectividad",
    excerpt: "Cómo cambia el mercado telco.",
    content: "Contenido completo del post sobre 5G...",
    date: "2026-11-20",
  },
];

export const getPostBySlug = (slug: string) =>
  posts.find((p) => p.slug === slug);