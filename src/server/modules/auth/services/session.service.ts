import "server-only"
import { UnauthorizedError } from "@/server/http/http.errors"
import {
  usersService as defaultUsersService,
  type UsersService,
} from "@/server/modules/users/users.service"
import type { PublicUser } from "@/shared/types/user.types"
import type { SessionResolution } from "../types/auth.types"
import { cookieService, type CookieService } from "./cookie.service"
import { tokenService, type TokenService } from "./token.service"

export class SessionService {
  public constructor(
    private readonly cookies: CookieService,
    private readonly tokens: TokenService,
    private readonly users: UsersService,
  ) {}

  public async getActiveUser(): Promise<PublicUser | null> {
    const { user } = await this.resolve()
    return user
  }

  public async requireActiveUser(): Promise<PublicUser> {
    const { user, error } = await this.resolve()

    if (!user) {
      throw error
    }

    return user
  }

  private async resolve(): Promise<SessionResolution> {
    const token = await this.cookies.read()

    if (!token) {
      return {
        user: null,
        error: new UnauthorizedError("Authentication required"),
      }
    }

    const payload = await this.tokens.verify(token)

    if (!payload) {
      return {
        user: null,
        error: new UnauthorizedError("Invalid or expired session"),
      }
    }

    const user = await this.users.findById(payload.sub)

    if (!user) {
      return {
        user: null,
        error: new UnauthorizedError("Your account has been deleted"),
      }
    }

    if (user.status === "BLOCKED") {
      return {
        user: null,
        error: new UnauthorizedError("Your account is blocked"),
      }
    }

    return { user, error: null }
  }
}

export const sessionService = new SessionService(
  cookieService,
  tokenService,
  defaultUsersService,
)
