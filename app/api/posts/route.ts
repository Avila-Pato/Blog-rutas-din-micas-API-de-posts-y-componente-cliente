import { posts } from "@/app/data/post";

// GET /api/posts -> lista todos los posts (sin el contenido completo)
export async function GET() {
  const lista = posts.map(({ content, ...resto }) => resto);
  return Response.json(lista);
}
