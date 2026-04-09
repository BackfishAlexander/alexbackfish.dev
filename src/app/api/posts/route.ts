import { getDb, toBlogPost } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  const sql = getDb();
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const [row] = await sql`SELECT * FROM blog_posts WHERE slug = ${slug}`;
    if (!row) return Response.json({ error: "not found" }, { status: 404 });
    return Response.json(toBlogPost(row));
  }

  const rows = await sql`
    SELECT * FROM blog_posts WHERE published = true ORDER BY published_at DESC
  `;
  return Response.json(rows.map(toBlogPost));
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const data = await request.json();
  const [row] = await sql`
    INSERT INTO blog_posts (title, slug, excerpt, content, tags, published, published_at)
    VALUES (${data.title}, ${data.slug}, ${data.excerpt ?? ""},
            ${data.content ?? ""}, ${data.tags ?? []},
            ${data.published ?? false}, ${data.publishedAt ?? new Date().toISOString()})
    RETURNING *
  `;
  return Response.json(toBlogPost(row), { status: 201 });
}
