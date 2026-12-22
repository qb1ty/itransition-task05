import "server-only"
import { Prisma, UserStatus as PrismaUserStatus } from "@orm/generated/client"
import { prisma } from "@/server/db/prisma"
import type {
  CreateUserInput,
  PublicUser,
  UsersQuery,
  UserWithCredentials,
  VerifyEmailResult,
} from "@/shared/types/user.types"
import { PUBLIC_USER_SELECT } from "./constants/users.constants"

export class UsersRepository {
  public findAll(params: UsersQuery): Promise<PublicUser[]> {
    const where: Prisma.UserWhereInput = params.filter
      ? {
          OR: [
            { name: { contains: params.filter, mode: "insensitive" } },
            { email: { contains: params.filter, mode: "insensitive" } },
          ],
        }
      : {}

    return prisma.user.findMany({
      where,
      orderBy: { [params.sortBy]: params.order },
      select: PUBLIC_USER_SELECT,
    })
  }

  public findById(id: string): Promise<PublicUser | null> {
    return prisma.user.findUnique({
      where: { id },
      select: PUBLIC_USER_SELECT,
    })
  }

  public findByEmailWithCredentials(
    email: string,
  ): Promise<UserWithCredentials | null> {
    return prisma.user.findUnique({
      where: { email },
      select: {
        ...PUBLIC_USER_SELECT,
        passwordHash: true,
      },
    })
  }

  public create(input: CreateUserInput): Promise<PublicUser> {
    return prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        passwordHash: input.passwordHash,
        verificationToken: input.verificationToken,
        status: PrismaUserStatus.UNVERIFIED,
        lastLoginAt: new Date(),
      },
      select: PUBLIC_USER_SELECT,
    })
  }

  public updateLastLogin(id: string): Promise<PublicUser> {
    return prisma.user.update({
      where: { id },
      data: { lastLoginAt: new Date() },
      select: PUBLIC_USER_SELECT,
    })
  }

  public async verifyByToken(token: string): Promise<VerifyEmailResult> {
    const updated = await prisma.user.updateMany({
      where: {
        verificationToken: token,
        status: PrismaUserStatus.UNVERIFIED,
      },
      data: {
        status: PrismaUserStatus.ACTIVE,
        verificationToken: null,
      },
    })

    if (updated.count === 1) {
      return "success"
    }

    const existing = await prisma.user.findUnique({
      where: { verificationToken: token },
      select: { status: true },
    })

    return existing?.status === PrismaUserStatus.BLOCKED ? "blocked" : "invalid"
  }

  public async blockMany(ids: string[]): Promise<number> {
    const result = await prisma.user.updateMany({
      where: { id: { in: ids } },
      data: { status: PrismaUserStatus.BLOCKED },
    })
    return result.count
  }

  public async unblockMany(ids: string[]): Promise<number> {
    const [activated, revertedToUnverified] = await prisma.$transaction([
      prisma.user.updateMany({
        where: {
          id: { in: ids },
          status: PrismaUserStatus.BLOCKED,
          verificationToken: null,
        },
        data: { status: PrismaUserStatus.ACTIVE },
      }),
      prisma.user.updateMany({
        where: {
          id: { in: ids },
          status: PrismaUserStatus.BLOCKED,
          verificationToken: { not: null },
        },
        data: { status: PrismaUserStatus.UNVERIFIED },
      }),
    ])

    return activated.count + revertedToUnverified.count
  }

  public async deleteMany(ids: string[]): Promise<number> {
    const result = await prisma.user.deleteMany({
      where: { id: { in: ids } },
    })
    return result.count
  }

  public async deleteAllUnverified(): Promise<number> {
    const result = await prisma.user.deleteMany({
      where: { status: PrismaUserStatus.UNVERIFIED },
    })
    return result.count
  }
}

export const usersRepository = new UsersRepository()
