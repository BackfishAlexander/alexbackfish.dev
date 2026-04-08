export interface Profile {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  aboutParagraphs: string[];
  linkedinUrl: string;
  githubUrl: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

// Input types for create/update operations.
// When swapping to a database, these stay the same.
export type CreateProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt">;
export type UpdateProjectInput = Partial<CreateProjectInput>;
export type CreateBlogPostInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt">;
export type UpdateBlogPostInput = Partial<CreateBlogPostInput>;
