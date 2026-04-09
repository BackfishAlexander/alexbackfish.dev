-- Portfolio database schema
-- Run this against your Neon database to set up tables

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  long_description TEXT,
  technologies TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  github_url TEXT,
  live_url TEXT,
  image_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id SERIAL PRIMARY KEY,
  ip TEXT NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_time
  ON login_attempts (ip, attempted_at);

-- Seed data (delete if you don't want demo content)

INSERT INTO projects (title, description, technologies, github_url, featured, created_at, updated_at)
VALUES
  ('Portfolio Site', 'Personal terminal-styled portfolio built with Next.js',
   ARRAY['Next.js', 'TypeScript', 'Tailwind CSS'],
   'https://github.com/BackfishAlexander', true,
   '2024-03-15T00:00:00Z', '2024-03-15T00:00:00Z'),
  ('CLI Task Manager', 'Terminal-based task tracker with SQLite persistence',
   ARRAY['Go', 'SQLite', 'Cobra'],
   'https://github.com/BackfishAlexander', false,
   '2024-02-10T00:00:00Z', '2024-02-10T00:00:00Z'),
  ('Weather Dashboard', 'Real-time weather data visualization with charting',
   ARRAY['React', 'Chart.js', 'OpenWeather API'],
   NULL, false,
   '2024-01-05T00:00:00Z', '2024-01-05T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO blog_posts (title, slug, excerpt, content, tags, published, published_at, created_at, updated_at)
VALUES
  ('Building a Terminal-Styled Portfolio', 'terminal-portfolio',
   'Why I chose a terminal aesthetic and how it came together.',
   E'Most developer portfolios look the same. A dark gradient hero, some floating cards, maybe an animated blob in the background. I wanted something different \u2014 something that felt like *me*.\n\nI spend most of my day in a terminal. Neovim, tmux, git, ssh. The terminal is where I''m most productive and most comfortable. So why not make my portfolio feel the same way?\n\nThe idea was simple: **black background, monospace font, terminal colors**. No gradients, no animations, no component libraries. Just text and color, the way a terminal does it.\n\n## The Stack\n\n- **Next.js** with the App Router handles routing and rendering\n- **Tailwind CSS** keeps the styles co-located without writing actual CSS files\n- **TypeScript** for type safety across the entire codebase\n\nThe color palette is borrowed from classic 256-color terminal themes \u2014 cyan for links, green for highlights, pink for accents, and a warm peach for body text.\n\nThe whole thing is statically generated. No client-side fetching for the homepage, no loading spinners, no layout shift. It loads fast because there''s almost nothing to load.\n\n## What I Learned\n\nConstraints are freeing. When you decide \"everything is monospace, everything is 13px, the only decoration is color,\" you stop agonizing over design decisions and start focusing on **content and structure**.\n\nThe terminal aesthetic also forces you to care about information hierarchy. Without font sizes or card layouts to lean on, you have to think about what goes where and why. That''s a good exercise for any developer.\n\n## What''s Next\n\nThe blog you''re reading right now is stored in `localStorage`. That''s a placeholder \u2014 the plan is to swap in a proper database so posts persist across devices. The store abstraction is already in place, so it''s just a matter of writing a new backend:\n\n```typescript\n// The interface stays the same \u2014 just swap the implementation\nexport async function getBlogPosts(): Promise<BlogPost[]> {\n  // localStorage today, Postgres tomorrow\n}\n```\n\nIf you''re building your own portfolio, my advice: pick an aesthetic that reflects how you actually work. The best portfolios aren''t the flashiest \u2014 they''re the ones that feel **authentic**.',
   ARRAY['design', 'web'], true,
   '2024-03-20T00:00:00Z', '2024-03-20T00:00:00Z', '2024-03-20T00:00:00Z'),
  ('Why I Switched to Go for CLI Tools', 'go-cli-tools',
   'A look at what makes Go ideal for small, focused command-line programs.',
   E'I used to write CLI tools in Python. It worked fine until I needed to share them with someone who didn''t have Python installed, or had the wrong version, or was missing a dependency. The \"it works on my machine\" problem, but for scripts.\n\nGo fixes this. You compile once, you get a **single binary**, and it runs anywhere. No runtime, no dependencies, no virtualenv. Just copy the file and run it.\n\n## The Selling Points\n\n1. **Single binary distribution.** Hand someone a Go binary and it just works. No installation step, no PATH issues, no `pip install` that breaks their system Python.\n\n2. **Fast startup.** Go programs start in milliseconds. Python scripts can take hundreds of milliseconds just to import their dependencies. For a CLI tool you run dozens of times a day, that adds up.\n\n3. **The standard library is excellent.** HTTP servers, JSON parsing, file I/O, flag parsing, testing \u2014 it''s all built in. Most CLI tools don''t need a single external dependency.\n\n4. **Cross-compilation is trivial.** That''s it \u2014 build for any platform from any platform:\n\n```bash\nGOOS=linux GOARCH=amd64 go build\n```\n\n## The Trade-Offs\n\n- **Verbosity.** A ten-line Python script might be forty lines of Go. But those forty lines are explicit, typed, and easy to read six months later.\n- **Error handling.** The `if err != nil` pattern gets old. But it forces you to think about every failure mode, which is exactly what you want in a tool that people rely on.\n- **No REPL.** You can''t just open a Go shell and experiment. For prototyping, I still reach for Python. But once I know what I''m building, I reach for Go.\n\n## My Setup\n\n| Tool | Purpose |\n|------|---------|\n| **Cobra** | Argument parsing |\n| **Bubble Tea** | Terminal UIs |\n| **modernc.org/sqlite** | Persistence (pure Go, no CGO) |\n| **testing** (stdlib) | Tests \u2014 no framework needed |\n\nIf you write tools that other people use, or even tools that future-you uses, give Go a try. The upfront investment pays for itself the first time someone says *\"it just worked.\"*',
   ARRAY['go', 'tooling'], true,
   '2024-02-14T00:00:00Z', '2024-02-14T00:00:00Z', '2024-02-14T00:00:00Z')
ON CONFLICT (slug) DO NOTHING;
