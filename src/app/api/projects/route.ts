import { getDb, toProject } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const sql = getDb();
  const rows = await sql`SELECT * FROM projects ORDER BY created_at DESC`;
  return Response.json(rows.map(toProject));
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const sql = getDb();
  const data = await request.json();
  const [row] = await sql`
    INSERT INTO projects (title, description, long_description, technologies, github_url, live_url, image_url, featured)
    VALUES (${data.title}, ${data.description ?? ""}, ${data.longDescription ?? null},
            ${data.technologies ?? []}, ${data.githubUrl ?? null}, ${data.liveUrl ?? null},
            ${data.imageUrl ?? null}, ${data.featured ?? false})
    RETURNING *
  `;
  return Response.json(toProject(row), { status: 201 });
}
