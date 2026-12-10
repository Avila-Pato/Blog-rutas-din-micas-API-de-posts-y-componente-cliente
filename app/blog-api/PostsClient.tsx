"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/app/data/post";

type PostResumen = Omit<Post, "content">;

export function PostsClient() {
  const [posts, setPosts] = useState<PostResumen[]>([]);
  const [seleccionado, setSeleccionado] = useState<Post | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carga la lista al montar el componente
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/posts", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json() as Promise<PostResumen[]>;
      })
      .then(setPosts)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setCargando(false));

    return () => controller.abort();
  }, []);

  // Carga el detalle de un post al hacer clic
  async function verPost(slug: string) {
    setError(null);
    const res = await fetch(`/api/posts/${slug}`);
    if (!res.ok) {
      setError(res.status === 404 ? "Post no encontrado" : `Error ${res.status}`);
      return;
    }
    setSeleccionado(await res.json());
  }

  if (cargando) return <p>Cargando posts...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Blog (vía API)</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <ul className="mb-8">
        {posts.map((post) => (
          <li key={post.id} className="mb-3">
            <button
              onClick={() => verPost(post.slug)}
              className="font-bold underline text-left"
            >
              {post.title}
            </button>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>

      {seleccionado && (
        <article className="border-t pt-4">
          <h2 className="text-2xl font-bold mb-2">{seleccionado.title}</h2>
          <p className="text-sm text-zinc-500 mb-2">{seleccionado.date}</p>
          <p>{seleccionado.content}</p>
        </article>
      )}
    </div>
  );
}
