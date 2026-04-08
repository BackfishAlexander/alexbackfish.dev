"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PostEditor from "@/components/PostEditor";
import {
  getBlogPostBySlug,
  updateBlogPost,
  deleteBlogPost,
} from "@/lib/store";
import type { BlogPost } from "@/lib/types";

export default function EditPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPostBySlug(slug).then((p) => {
      if (!p) {
        router.replace("/blog");
        return;
      }
      setPost(p);
      setLoading(false);
    });
  }, [slug, router]);

  if (loading || !post) {
    return (
      <>
        <h1 className="text-[20px]">
          <span className="text-[#666]">&gt;</span> edit post
        </h1>
        <p className="mt-8 text-[#666]">loading...</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> edit post
      </h1>
      <PostEditor
        post={post}
        onSave={(data) => updateBlogPost(post.id, data)}
        onDelete={() => deleteBlogPost(post.id)}
      />
    </>
  );
}
