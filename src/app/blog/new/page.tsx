"use client";

import PostEditor from "@/components/PostEditor";
import { createBlogPost } from "@/lib/store";

export default function NewPostPage() {
  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> new post
      </h1>
      <PostEditor onSave={createBlogPost} />
    </>
  );
}
