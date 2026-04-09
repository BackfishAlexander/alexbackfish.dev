import { getDb } from "@/lib/db";
import { signAdminToken } from "@/lib/auth";

const MAX_ATTEMPTS = 5;
const WINDOW_MINUTES = 15;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const sql = getDb();
  const ip = getClientIp(request);

  // Clean old attempts and count recent ones
  await sql`DELETE FROM login_attempts WHERE attempted_at < now() - make_interval(mins => ${WINDOW_MINUTES})`;
  const [{ count }] = await sql`
    SELECT COUNT(*)::int AS count FROM login_attempts
    WHERE ip = ${ip} AND attempted_at > now() - make_interval(mins => ${WINDOW_MINUTES})
  `;

  if (count >= MAX_ATTEMPTS) {
    return Response.json(
      { error: "too many attempts — try again later" },
      { status: 429, headers: { "Retry-After": String(WINDOW_MINUTES * 60) } },
    );
  }

  // Record this attempt
  await sql`INSERT INTO login_attempts (ip) VALUES (${ip})`;

  const body = await request.json();
  const { password } = body;

  if (password !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: "invalid password" }, { status: 401 });
  }

  const token = await signAdminToken();
  return Response.json({ token });
}
