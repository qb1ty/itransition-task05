import "server-only"
import type {
  BulkActionResult,
  CreateUserInput,
  PublicUser,
  UsersQuery,
  UserWithCredentials,
  VerifyEmailResult,
} from "@/shared/types/user.types"
import { usersRepository, type UsersRepository } from "./users.repository"

export class UsersService {
  public constructor(private readonly repository: UsersRepository) {}

  public findAll(query: UsersQuery): Promise<PublicUser[]> {
    return this.repository.findAll(query)
  }

  public findById(id: string): Promise<PublicUser | null> {
    return this.repository.findById(id)
  }

  public findByEmailWithCredentials(
    email: string,
  ): Promise<UserWithCredentials | null> {
    return this.repository.findByEmailWithCredentials(email)
  }

  public create(input: CreateUserInput): Promise<PublicUser> {
    return this.repository.create(input)
  }

  public touchLastLogin(id: string): Promise<PublicUser> {
    return this.repository.updateLastLogin(id)
  }

  public verifyByToken(token: string): Promise<VerifyEmailResult> {
    return this.repository.verifyByToken(token)
  }

  public blockUsers(
    ids: string[],
    currentUser: PublicUser,
  ): Promise<BulkActionResult> {
    return this.runBulkAction(
      this.repository.blockMany(ids),
      ids.includes(currentUser.id),
    )
  }

  public unblockUsers(ids: string[]): Promise<BulkActionResult> {
    return this.runBulkAction(this.repository.unblockMany(ids), false)
  }

  public deleteUsers(
    ids: string[],
    currentUser: PublicUser,
  ): Promise<BulkActionResult> {
    return this.runBulkAction(
      this.repository.deleteMany(ids),
      ids.includes(currentUser.id),
    )
  }

  public deleteUnverified(currentUser: PublicUser): Promise<BulkActionResult> {
    return this.runBulkAction(
      this.repository.deleteAllUnverified(),
      currentUser.status === "UNVERIFIED",
    )
  }

  private async runBulkAction(
    countPromise: Promise<number>,
    selfAffected: boolean,
  ): Promise<BulkActionResult> {
    const count = await countPromise
    return { count, selfAffected }
  }
}

export const usersService = new UsersService(usersRepository)
