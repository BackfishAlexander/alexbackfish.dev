/**
 * Client-side data store — currently backed by localStorage.
 *
 * Every function is async so the interface is identical to a
 * database-backed implementation. To swap to a real DB:
 *
 *   1. Create a new file (e.g. store.db.ts) with the same exports
 *   2. Replace the function bodies with Prisma/Drizzle queries
 *   3. Re-export from this file (or update imports)
 *   4. No component changes needed
 */

import type {
  Project,
  BlogPost,
  CreateProjectInput,
  UpdateProjectInput,
  CreateBlogPostInput,
  UpdateBlogPostInput,
} from "./types";

const PROJECTS_KEY = "portfolio_projects";
const POSTS_KEY = "portfolio_posts";

function isClient(): boolean {
  return typeof window !== "undefined";
}

function generateId(): string {
  return crypto.randomUUID();
}

function now(): string {
  return new Date().toISOString();
}

// ─── Seed data (shown on first visit, delete at will) ────────

const SEED_PROJECTS: Project[] = [
  {
    id: "seed-1",
    title: "Portfolio Site",
    description: "Personal terminal-styled portfolio built with Next.js",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/BackfishAlexander",
    featured: true,
    createdAt: "2024-03-15T00:00:00Z",
    updatedAt: "2024-03-15T00:00:00Z",
  },
  {
    id: "seed-2",
    title: "CLI Task Manager",
    description: "Terminal-based task tracker with SQLite persistence",
    technologies: ["Go", "SQLite", "Cobra"],
    githubUrl: "https://github.com/BackfishAlexander",
    featured: false,
    createdAt: "2024-02-10T00:00:00Z",
    updatedAt: "2024-02-10T00:00:00Z",
  },
  {
    id: "seed-3",
    title: "Weather Dashboard",
    description: "Real-time weather data visualization with charting",
    technologies: ["React", "Chart.js", "OpenWeather API"],
    liveUrl: "https://example.com",
    featured: false,
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-05T00:00:00Z",
  },
];

const SEED_POSTS: BlogPost[] = [
  {
    id: "seed-1",
    title: "Building a Terminal-Styled Portfolio",
    slug: "terminal-portfolio",
    excerpt: "Why I chose a terminal aesthetic and how it came together.",
    content: `Most developer portfolios look the same. A dark gradient hero, some floating cards, maybe an animated blob in the background. I wanted something different — something that felt like *me*.

I spend most of my day in a terminal. Neovim, tmux, git, ssh. The terminal is where I'm most productive and most comfortable. So why not make my portfolio feel the same way?

The idea was simple: **black background, monospace font, terminal colors**. No gradients, no animations, no component libraries. Just text and color, the way a terminal does it.

## The Stack

- **Next.js** with the App Router handles routing and rendering
- **Tailwind CSS** keeps the styles co-located without writing actual CSS files
- **TypeScript** for type safety across the entire codebase

The color palette is borrowed from classic 256-color terminal themes — cyan for links, green for highlights, pink for accents, and a warm peach for body text.

The whole thing is statically generated. No client-side fetching for the homepage, no loading spinners, no layout shift. It loads fast because there's almost nothing to load.

## What I Learned

Constraints are freeing. When you decide "everything is monospace, everything is 13px, the only decoration is color," you stop agonizing over design decisions and start focusing on **content and structure**.

The terminal aesthetic also forces you to care about information hierarchy. Without font sizes or card layouts to lean on, you have to think about what goes where and why. That's a good exercise for any developer.

## What's Next

The blog you're reading right now is stored in \`localStorage\`. That's a placeholder — the plan is to swap in a proper database so posts persist across devices. The store abstraction is already in place, so it's just a matter of writing a new backend:

\`\`\`typescript
// The interface stays the same — just swap the implementation
export async function getBlogPosts(): Promise<BlogPost[]> {
  // localStorage today, Postgres tomorrow
}
\`\`\`

If you're building your own portfolio, my advice: pick an aesthetic that reflects how you actually work. The best portfolios aren't the flashiest — they're the ones that feel **authentic**.`,
    tags: ["design", "web"],
    published: true,
    publishedAt: "2024-03-20T00:00:00Z",
    createdAt: "2024-03-20T00:00:00Z",
    updatedAt: "2024-03-20T00:00:00Z",
  },
  {
    id: "seed-2",
    title: "Why I Switched to Go for CLI Tools",
    slug: "go-cli-tools",
    excerpt: "A look at what makes Go ideal for small, focused command-line programs.",
    content: `I used to write CLI tools in Python. It worked fine until I needed to share them with someone who didn't have Python installed, or had the wrong version, or was missing a dependency. The "it works on my machine" problem, but for scripts.

Go fixes this. You compile once, you get a **single binary**, and it runs anywhere. No runtime, no dependencies, no virtualenv. Just copy the file and run it.

## The Selling Points

1. **Single binary distribution.** Hand someone a Go binary and it just works. No installation step, no PATH issues, no \`pip install\` that breaks their system Python.

2. **Fast startup.** Go programs start in milliseconds. Python scripts can take hundreds of milliseconds just to import their dependencies. For a CLI tool you run dozens of times a day, that adds up.

3. **The standard library is excellent.** HTTP servers, JSON parsing, file I/O, flag parsing, testing — it's all built in. Most CLI tools don't need a single external dependency.

4. **Cross-compilation is trivial.** That's it — build for any platform from any platform:

\`\`\`bash
GOOS=linux GOARCH=amd64 go build
\`\`\`

## The Trade-Offs

- **Verbosity.** A ten-line Python script might be forty lines of Go. But those forty lines are explicit, typed, and easy to read six months later.
- **Error handling.** The \`if err != nil\` pattern gets old. But it forces you to think about every failure mode, which is exactly what you want in a tool that people rely on.
- **No REPL.** You can't just open a Go shell and experiment. For prototyping, I still reach for Python. But once I know what I'm building, I reach for Go.

## My Setup

| Tool | Purpose |
|------|---------|
| **Cobra** | Argument parsing |
| **Bubble Tea** | Terminal UIs |
| **modernc.org/sqlite** | Persistence (pure Go, no CGO) |
| **testing** (stdlib) | Tests — no framework needed |

If you write tools that other people use, or even tools that future-you uses, give Go a try. The upfront investment pays for itself the first time someone says *"it just worked."*`,
    tags: ["go", "tooling"],
    published: true,
    publishedAt: "2024-02-14T00:00:00Z",
    createdAt: "2024-02-14T00:00:00Z",
    updatedAt: "2024-02-14T00:00:00Z",
  },
];

// ─── Internal helpers ────────────────────────────────────────

function readProjects(): Project[] {
  if (!isClient()) return [];
  const raw = localStorage.getItem(PROJECTS_KEY);
  if (raw === null) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(SEED_PROJECTS));
    return SEED_PROJECTS;
  }
  return JSON.parse(raw);
}

function writeProjects(projects: Project[]): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

function readPosts(): BlogPost[] {
  if (!isClient()) return [];
  const raw = localStorage.getItem(POSTS_KEY);
  if (raw === null) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(SEED_POSTS));
    return SEED_POSTS;
  }
  return JSON.parse(raw);
}

function writePosts(posts: BlogPost[]): void {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

// ─── Projects ────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  return readProjects().sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export async function getProjectById(id: string): Promise<Project | null> {
  return readProjects().find((p) => p.id === id) ?? null;
}

export async function createProject(
  data: CreateProjectInput,
): Promise<Project> {
  const projects = readProjects();
  const project: Project = {
    ...data,
    id: generateId(),
    createdAt: now(),
    updatedAt: now(),
  };
  projects.unshift(project);
  writeProjects(projects);
  return project;
}

export async function updateProject(
  id: string,
  data: UpdateProjectInput,
): Promise<Project> {
  const projects = readProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error(`Project ${id} not found`);
  projects[idx] = { ...projects[idx], ...data, updatedAt: now() };
  writeProjects(projects);
  return projects[idx];
}

export async function deleteProject(id: string): Promise<void> {
  writeProjects(readProjects().filter((p) => p.id !== id));
}

// ─── Blog Posts ──────────────────────────────────────────────

export async function getBlogPosts(): Promise<BlogPost[]> {
  return readPosts()
    .filter((p) => p.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  return readPosts().find((p) => p.slug === slug) ?? null;
}

export async function createBlogPost(
  data: CreateBlogPostInput,
): Promise<BlogPost> {
  const posts = readPosts();
  const post: BlogPost = {
    ...data,
    id: generateId(),
    createdAt: now(),
    updatedAt: now(),
  };
  posts.unshift(post);
  writePosts(posts);
  return post;
}

export async function updateBlogPost(
  id: string,
  data: UpdateBlogPostInput,
): Promise<BlogPost> {
  const posts = readPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error(`Blog post ${id} not found`);
  posts[idx] = { ...posts[idx], ...data, updatedAt: now() };
  writePosts(posts);
  return posts[idx];
}

export async function deleteBlogPost(id: string): Promise<void> {
  writePosts(readPosts().filter((p) => p.id !== id));
}
