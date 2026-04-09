import { getDb, toProject } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const sql = getDb();
  const { id } = await params;
  const [row] = await sql`SELECT * FROM projects WHERE id = ${id}`;
  if (!row) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(toProject(row));
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const { id } = await params;
  const data = await request.json();
  const [row] = await sql`
    UPDATE projects SET
      title = COALESCE(${data.title ?? null}, title),
      description = COALESCE(${data.description ?? null}, description),
      long_description = ${data.longDescription ?? null},
      technologies = COALESCE(${data.technologies ?? null}, technologies),
      github_url = ${data.githubUrl ?? null},
      live_url = ${data.liveUrl ?? null},
      image_url = ${data.imageUrl ?? null},
      featured = COALESCE(${data.featured ?? null}, featured),
      updated_at = now()
    WHERE id = ${id}
    RETURNING *
  `;
  if (!row) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(toProject(row));
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const { id } = await params;
  await sql`DELETE FROM projects WHERE id = ${id}`;
  return new Response(null, { status: 204 });
}
