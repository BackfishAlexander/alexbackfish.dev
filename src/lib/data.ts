/**
 * Data access layer.
 *
 * All data fetching goes through these async functions. Currently they
 * return static data. To connect a database (Prisma, Drizzle, etc.):
 *
 * 1. Set up your ORM and database connection
 * 2. Replace the function bodies with database queries
 * 3. The typed interfaces stay the same — no component changes needed
 */

import type { Profile, Project, BlogPost } from "./types";

export async function getProfile(): Promise<Profile> {
  return {
    name: "Alexander Backfish",
    role: "Software Engineer",
    email: "backfish.alexander@gmail.com",
    phone: "(812) 564 4319",
    location: "Raleigh, NC",
    bio: "I build things for the web with an emphasis on getting the details right. Always looking for the next interesting problem to solve.",
    aboutParagraphs: [
      "I'm a software engineer based in Raleigh, NC. I focus on building software that is thoughtfully designed, thoroughly tested, and built to last. I believe the best code is code that's easy to understand and satisfying to maintain.",
      "My work spans across the stack — I'm as comfortable wiring up a REST API as I am fine-tuning a component's layout and interaction design. I'm drawn to problems that sit at the intersection of engineering and user experience.",
      "Outside of work, I spend my time exploring new technologies, contributing to open source, and constantly learning. If something's broken, I want to understand why — and then fix it properly.",
    ],
    linkedinUrl: "https://www.linkedin.com/in/alexander-backfish/",
    githubUrl: "https://github.com/BackfishAlexander",
  };
}

export async function getProjects(): Promise<Project[]> {
  // Replace with database query, e.g.:
  // return db.project.findMany({ orderBy: { createdAt: 'desc' } });
  return [];
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.featured);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.id === id) ?? null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  // Replace with database query, e.g.:
  // return db.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: 'desc' } });
  return [];
}

export async function getRecentBlogPosts(limit: number = 3): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  return posts.slice(0, limit);
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}
