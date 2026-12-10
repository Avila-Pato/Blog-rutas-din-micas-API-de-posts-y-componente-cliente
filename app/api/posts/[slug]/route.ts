import { getPostBySlug } from "@/app/data/post";

type Context = { params: Promise<{ slug: string }> };

// GET /api/posts/:slug -> devuelve un post o 404
export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return Response.json({ error: "Post no encontrado" }, { status: 404 });
  }

  return Response.json(post);
}
