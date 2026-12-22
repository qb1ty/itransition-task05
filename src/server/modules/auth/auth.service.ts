import "server-only"
import { randomUUID } from "node:crypto"
import {
  passwordService as defaultPasswordService,
  type PasswordService,
} from "@/server/modules/auth/services/password.service"
import {
  tokenService as defaultTokenService,
  type TokenService,
} from "@/server/modules/auth/services/token.service"
import { ForbiddenError, UnauthorizedError } from "@/server/http/http.errors"
import {
  usersService as defaultUsersService,
  type UsersService,
} from "@/server/modules/users/users.service"
import type { LoginInput, RegisterInput } from "@/shared/types/auth.types"
import type { PublicUser, VerifyEmailResult } from "@/shared/types/user.types"
import type {
  AuthServiceResult,
  RegisterServiceResult,
} from "./types/auth.types"

export class AuthService {
  public constructor(
    private readonly users: UsersService,
    private readonly passwords: PasswordService,
    private readonly tokens: TokenService,
  ) {}

  public async register(input: RegisterInput): Promise<RegisterServiceResult> {
    const passwordHash = await this.passwords.hash(input.password)
    const verificationToken = randomUUID()

    const user = await this.users.create({
      name: input.name,
      email: input.email,
      passwordHash,
      verificationToken,
    })

    const token = await this.issueToken(user)

    return {
      user,
      token,
      verificationToken,
      message:
        "Registration successful. A confirmation email has been sent to your address.",
    }
  }

  public async login(input: LoginInput): Promise<AuthServiceResult> {
    const candidate = await this.users.findByEmailWithCredentials(input.email)

    if (!candidate) {
      throw new UnauthorizedError("Invalid email or password")
    }

    const passwordValid = await this.passwords.verify(
      input.password,
      candidate.passwordHash,
    )

    if (!passwordValid) {
      throw new UnauthorizedError("Invalid email or password")
    }

    if (candidate.status === "BLOCKED") {
      throw new ForbiddenError("Your account is blocked")
    }

    const user = await this.users.touchLastLogin(candidate.id)
    const token = await this.issueToken(user)

    return {
      user,
      token,
      message: "Signed in successfully",
    }
  }

  public async verifyEmail(token?: string): Promise<VerifyEmailResult> {
    const trimmed = token?.trim()

    if (!trimmed) {
      return "invalid"
    }

    return this.users.verifyByToken(trimmed)
  }

  private issueToken(user: PublicUser): Promise<string> {
    return this.tokens.sign({ sub: user.id, email: user.email })
  }
}

export const authService = new AuthService(
  defaultUsersService,
  defaultPasswordService,
  defaultTokenService,
)
