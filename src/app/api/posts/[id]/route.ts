import { getDb, toBlogPost } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const { id } = await params;
  const data = await request.json();
  const [row] = await sql`
    UPDATE blog_posts SET
      title = COALESCE(${data.title ?? null}, title),
      slug = COALESCE(${data.slug ?? null}, slug),
      excerpt = COALESCE(${data.excerpt ?? null}, excerpt),
      content = COALESCE(${data.content ?? null}, content),
      tags = COALESCE(${data.tags ?? null}, tags),
      published = COALESCE(${data.published ?? null}, published),
      published_at = COALESCE(${data.publishedAt ?? null}, published_at),
      updated_at = now()
    WHERE id = ${id}
    RETURNING *
  `;
  if (!row) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(toBlogPost(row));
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const { id } = await params;
  await sql`DELETE FROM blog_posts WHERE id = ${id}`;
  return new Response(null, { status: 204 });
}
