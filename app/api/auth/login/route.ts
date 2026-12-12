import { cookies } from "next/headers"
import {
  SESSION_COOKIE, adminConfigured, checkPassword, clearLoginAttempts, clientIp,
  createSessionToken, guestConfigured, loginBlocked, noteFailedLogin, type SessionRole,
} from "@/lib/auth"

export async function POST(req: Request) {
  if (!adminConfigured()) return Response.json({ error: "not_configured" }, { status: 503 })
  const ip = clientIp(req)
  if (loginBlocked(ip)) return Response.json({ error: "too_many_attempts" }, { status: 429 })

  let password = ""
  let role: SessionRole = "admin"
  try {
    const body = await req.json()
    password = typeof body?.password === "string" ? body.password : ""
    if (body?.role !== undefined && body.role !== "admin" && body.role !== "guest") {
      return Response.json({ error: "bad_request" }, { status: 400 })
    }
    role = body?.role ?? "admin"
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 })
  }

  if (role === "guest" && !guestConfigured()) return Response.json({ error: "not_configured" }, { status: 503 })
  if (!checkPassword(password, role)) {
    noteFailedLogin(ip)
    // небольшая пауза делает перебор ещё медленнее
    await new Promise((r) => setTimeout(r, 400))
    return Response.json({ error: "wrong_password" }, { status: 401 })
  }

  clearLoginAttempts(ip)
  const { token, maxAge } = createSessionToken(role)
  const https = req.headers.get("x-forwarded-proto") === "https" || new URL(req.url).protocol === "https:"
  ;(await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: https, path: "/", maxAge })
  return Response.json({ ok: true })
}
