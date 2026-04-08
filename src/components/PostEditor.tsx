"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Markdown from "./Markdown";
import type { BlogPost, CreateBlogPostInput } from "@/lib/types";

interface PostEditorProps {
  post?: BlogPost;
  onSave: (data: CreateBlogPostInput) => Promise<BlogPost>;
  onDelete?: () => Promise<void>;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function PostEditor({ post, onSave, onDelete }: PostEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugManual, setSlugManual] = useState(!!post);
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [tags, setTags] = useState(post?.tags.join(", ") ?? "");
  const [published, setPublished] = useState(post?.published ?? true);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleTitleChange = useCallback(
    (value: string) => {
      setTitle(value);
      if (!slugManual) setSlug(slugify(value));
    },
    [slugManual],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) return;
    setSaving(true);
    try {
      const data: CreateBlogPostInput = {
        title: title.trim(),
        slug: slug.trim(),
        excerpt: excerpt.trim(),
        content,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        published,
        publishedAt: post?.publishedAt ?? new Date().toISOString(),
      };
      const saved = await onSave(data);
      router.push(`/blog/${saved.slug}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    if (!confirm("delete this post?")) return;
    await onDelete();
    router.push("/blog");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1 block text-[#666]">title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Post title"
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">slug</span>
          <input
            type="text"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setSlugManual(true);
            }}
            placeholder="url-friendly-slug"
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">excerpt</span>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief description for the listing"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">
            tags <span className="text-[#444]">(comma-separated)</span>
          </span>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="web, go, design"
          />
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
          <span className="text-[#666]">published</span>
        </label>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[#666]">
              content <span className="text-[#444]">(markdown)</span>
            </span>
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className="px-2 py-1 text-[12px]"
            >
              {preview ? "edit" : "preview"}
            </button>
          </div>
          {preview ? (
            <div className="terminal-box min-h-[300px] leading-[1.75]">
              {content ? (
                <Markdown content={content} />
              ) : (
                <span className="text-[#666]">nothing to preview.</span>
              )}
            </div>
          ) : (
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={24}
              placeholder="Write your post in markdown..."
            />
          )}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={saving}>
          {saving ? "saving..." : post ? "save changes" : "publish"}
        </button>
        <button type="button" onClick={() => router.back()}>
          cancel
        </button>
        {onDelete && (
          <button
            type="button"
            className="danger ml-auto"
            onClick={handleDelete}
          >
            delete
          </button>
        )}
      </div>
    </form>
  );
}
