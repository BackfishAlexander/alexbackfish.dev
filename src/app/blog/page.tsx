import { getBlogPosts } from "@/lib/data";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "blog — alexander backfish",
  description: "Writing by Alexander Backfish.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> blog
      </h1>

      <p className="mt-5 max-w-[620px]">
        Thoughts, ideas, and technical writing.
      </p>

      {posts.length > 0 ? (
        <table className="mt-8">
          <thead>
            <tr>
              <th>date</th>
              <th>title</th>
              <th>tags</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="text-[#666] whitespace-nowrap">
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td>
                  <Link href={`/blog/${post.slug}`} className="text-[#87ff87]">
                    {post.title}
                  </Link>
                </td>
                <td className="text-[#ff87af]">{post.tags.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-8 text-[#666]">
          nothing published yet — check back soon.
        </p>
      )}
    </>
  );
}
