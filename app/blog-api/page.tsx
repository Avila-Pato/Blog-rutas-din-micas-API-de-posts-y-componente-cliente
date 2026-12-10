import { PostsClient } from "./PostsClient";

// La página es server component; solo PostsClient corre en el navegador
export default function BlogApiPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <PostsClient />
    </main>
  );
}
