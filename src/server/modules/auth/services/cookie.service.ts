import "server-only"
import { cookies } from "next/headers"
import { SESSION_COOKIE_NAME } from "../constants/auth.constants"
import { tokenService, type TokenService } from "./token.service"

export class CookieService {
  public constructor(private readonly tokens: TokenService) {}

  public async set(token: string): Promise<void> {
    const store = await cookies()
    store.set(SESSION_COOKIE_NAME, token, {
      ...this.getBaseOptions(),
      maxAge: this.tokens.getMaxAgeSeconds(),
    })
  }

  public async read(): Promise<string | null> {
    const store = await cookies()
    return store.get(SESSION_COOKIE_NAME)?.value ?? null
  }

  public async clear(): Promise<void> {
    const store = await cookies()
    store.set(SESSION_COOKIE_NAME, "", {
      ...this.getBaseOptions(),
      maxAge: 0,
    })
  }

  private getBaseOptions() {
    return {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    }
  }
}

export const cookieService = new CookieService(tokenService)
