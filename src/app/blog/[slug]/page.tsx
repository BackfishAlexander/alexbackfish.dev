"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getBlogPostBySlug } from "@/lib/store";
import Markdown from "@/components/Markdown";
import { useAdmin } from "@/components/AdminProvider";
import type { BlogPost } from "@/lib/types";

export default function BlogPostPage() {
  const { isAdmin } = useAdmin();
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPostBySlug(slug).then((p) => {
      setPost(p);
      setLoading(false);
    });
  }, [slug]);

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

  if (!post) {
    return (
      <>
        <h1 className="text-[20px]">
          <span className="text-[#666]">&gt;</span> 404
        </h1>
        <p className="mt-5">post not found.</p>
        <p className="mt-4">
          <Link href="/blog">&larr; back to blog</Link>
        </p>
      </>
    );
  }

  return (
    <article>
      <p className="text-[#666]">
        <Link href="/blog" className="text-[#666] hover:text-[#5fffff]">
          blog
        </Link>
        {" / "}
        {post.slug}
      </p>

      <h1 className="mt-4 text-[20px] text-[#87ff87]">{post.title}</h1>

      <div className="mt-2 text-[#666]">
        {new Date(post.publishedAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        {post.tags.length > 0 && (
          <>
            {" — "}
            <span className="text-[#ff87af]">{post.tags.join(", ")}</span>
          </>
        )}
      </div>

      <div className="mt-8">
        <Markdown content={post.content} />
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/blog">&larr; back to blog</Link>
        {isAdmin && (
          <Link href={`/blog/${post.slug}/edit`} className="text-[#666] hover:text-[#5fffff]">
            edit
          </Link>
        )}
      </div>
    </article>
  );
}
