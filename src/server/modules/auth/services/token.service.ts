import "server-only"
import { SignJWT, jwtVerify } from "jose"
import { DEFAULT_SESSION_MAX_AGE_SECONDS } from "../constants/auth.constants"
import type { SessionPayload } from "../types/auth.types"

export class TokenService {
  public getMaxAgeSeconds(): number {
    const raw = Number(process.env.JWT_EXPIRES_IN_SECONDS)
    return Number.isFinite(raw) && raw > 0
      ? raw
      : DEFAULT_SESSION_MAX_AGE_SECONDS
  }

  public sign(payload: SessionPayload): Promise<string> {
    return new SignJWT({ email: payload.email })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(payload.sub)
      .setIssuedAt()
      .setExpirationTime(`${this.getMaxAgeSeconds()}s`)
      .sign(this.getSecretKey())
  }

  public async verify(token: string): Promise<SessionPayload | null> {
    try {
      const { payload } = await jwtVerify(token, this.getSecretKey())
      if (
        typeof payload.sub !== "string" ||
        typeof payload.email !== "string"
      ) {
        return null
      }
      return { sub: payload.sub, email: payload.email }
    } catch {
      return null
    }
  }

  private getSecretKey(): Uint8Array {
    const secret = process.env.JWT_SECRET
    if (!secret) {
      throw new Error("JWT_SECRET is not configured")
    }
    return new TextEncoder().encode(secret)
  }
}

export const tokenService = new TokenService()
