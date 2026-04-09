import { SignJWT, jwtVerify } from "jose";

function secret() {
  return new TextEncoder().encode(process.env.JWT_SECRET);
}

export async function signAdminToken(): Promise<string> {
  return new SignJWT({ admin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.admin === true;
  } catch {
    return false;
  }
}

/** Returns a 401 Response if the request is not from an admin, or null if authorized. */
export async function requireAdmin(request: Request): Promise<Response | null> {
  const auth = request.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const valid = await verifyAdminToken(auth.slice(7));
  if (!valid) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  return null;
}
