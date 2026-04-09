import { verifyAdminToken } from "@/lib/auth";

export async function GET(request: Request) {
  const auth = request.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) {
    return Response.json({ valid: false }, { status: 401 });
  }
  const valid = await verifyAdminToken(auth.slice(7));
  if (!valid) {
    return Response.json({ valid: false }, { status: 401 });
  }
  return Response.json({ valid: true });
}
