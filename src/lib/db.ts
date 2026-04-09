import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import type { Project, BlogPost } from "./types";

let _sql: NeonQueryFunction<false, false> | null = null;

export function getDb() {
  if (!_sql) _sql = neon(process.env.DATABASE_URL!);
  return _sql;
}

export function toProject(row: Record<string, unknown>): Project {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description ?? ""),
    longDescription: row.long_description ? String(row.long_description) : undefined,
    technologies: (row.technologies as string[]) ?? [],
    githubUrl: row.github_url ? String(row.github_url) : undefined,
    liveUrl: row.live_url ? String(row.live_url) : undefined,
    imageUrl: row.image_url ? String(row.image_url) : undefined,
    featured: Boolean(row.featured),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function toBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    tags: (row.tags as string[]) ?? [],
    published: Boolean(row.published),
    publishedAt: String(row.published_at),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}
