import "server-only"
import type { NextRequest } from "next/server"

export function getRequestOrigin(req: NextRequest): string {
  const configured = process.env.APP_URL?.trim()

  if (configured) {
    return configured.replace(/\/+$/, "")
  }

  const forwardedHost = req.headers.get("x-forwarded-host")
  const forwardedProto = req.headers.get("x-forwarded-proto") ?? "https"

  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`
  }

  return req.nextUrl.origin
}
