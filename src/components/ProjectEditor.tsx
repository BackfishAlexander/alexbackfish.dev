"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Project, CreateProjectInput } from "@/lib/types";

interface ProjectEditorProps {
  project?: Project;
  onSave: (data: CreateProjectInput) => Promise<Project>;
  onDelete?: () => Promise<void>;
}

export default function ProjectEditor({ project, onSave, onDelete }: ProjectEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [technologies, setTechnologies] = useState(project?.technologies.join(", ") ?? "");
  const [githubUrl, setGithubUrl] = useState(project?.githubUrl ?? "");
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl ?? "");
  const [featured, setFeatured] = useState(project?.featured ?? false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const data: CreateProjectInput = {
        title: title.trim(),
        description: description.trim(),
        technologies: technologies
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        githubUrl: githubUrl.trim() || undefined,
        liveUrl: liveUrl.trim() || undefined,
        featured,
      };
      await onSave(data);
      router.push("/projects");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    if (!confirm("delete this project?")) return;
    await onDelete();
    router.push("/projects");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1 block text-[#666]">title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project name"
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">description</span>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the project"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">
            technologies <span className="text-[#444]">(comma-separated)</span>
          </span>
          <input
            type="text"
            value={technologies}
            onChange={(e) => setTechnologies(e.target.value)}
            placeholder="Go, React, SQLite"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">github url</span>
          <input
            type="text"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/..."
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[#666]">live url</span>
          <input
            type="text"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://..."
          />
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          <span className="text-[#666]">featured</span>
        </label>
      </div>

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={saving}>
          {saving ? "saving..." : project ? "save changes" : "add project"}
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
