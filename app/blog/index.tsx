import { posts } from "../data/post"
import Link from "next/link"

export function IndexPost() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Blog</h1>
            <ul>
                <li >
                    {posts.map((post) => (
                        <div key={post.id}>
                            <Link href={`/blog/${post.slug}`} className="font-bold">
                                {post.title}
                            </Link>
                            <p>{post.excerpt}</p>
                        </div>
                    ))}
                </li>
            </ul>
        </div>
    )
}