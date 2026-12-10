import { getPostBySlug, posts } from "@/app/data/post";

type  Props = { params: Promise<{slug: string;}> };

//Predenreiza cada slug en build (equivale a getStaticPaths)
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}


export async  function generateMetadata({params}: Props) {
    const {slug} = await params;
    const post = getPostBySlug(slug);
    return {
        title: post?.title ?? "Post no encontrado"
    }

}


export default async function PostPage({params}: Props) {
    const {slug} = await params;
    const post = getPostBySlug(slug); 
    
    if (!post) {
        return <div>Post no encontrado</div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
            <p className="mb-4">{post.excerpt}</p>
            <div>{post.content}</div>
        </div>
    )
}
