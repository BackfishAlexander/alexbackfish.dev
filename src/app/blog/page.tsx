"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBlogPosts } from "@/lib/store";
import { useAdmin } from "@/components/AdminProvider";
import type { BlogPost } from "@/lib/types";

export default function BlogPage() {
  const { isAdmin } = useAdmin();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPosts().then((p) => {
      setPosts(p);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <>
        <h1 className="text-[20px]">
          <span className="text-[#666]">&gt;</span> blog
        </h1>
        <p className="mt-8 text-[#666]">loading...</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> blog
      </h1>

      <div className="mt-5 flex items-center justify-between max-w-[620px]">
        <p>Thoughts, ideas, and technical writing.</p>
        {isAdmin && (
          <Link href="/blog/new" className="text-[#87ff87]">
            + new post
          </Link>
        )}
      </div>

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
                <td className="whitespace-nowrap text-[#666]">
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[#87ff87]"
                  >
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
