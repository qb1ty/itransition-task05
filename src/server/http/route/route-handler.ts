import "server-only"
import { NextRequest, NextResponse } from "next/server"
import type { z } from "zod"
import { cookieService } from "@/server/modules/auth/services/cookie.service"
import { sessionService } from "@/server/modules/auth/services/session.service"
import { HTTP_STATUS } from "../http.constants"
import { AppError, BadRequestError } from "../http.errors"
import type {
  ApiHandlerOptions,
  AuthMode,
  HandlerContext,
  InferSchema,
} from "../http.types"
import { mapPrismaError } from "../mapper/prisma-error.mapper"

function parseWithSchema<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const parsed = schema.safeParse(input)

  if (!parsed.success) {
    throw new BadRequestError(
      parsed.error.issues[0]?.message ?? "Validation failed",
    )
  }

  return parsed.data
}

async function readJsonBody(req: NextRequest): Promise<unknown> {
  try {
    return await req.json()
  } catch {
    throw new BadRequestError("Invalid JSON payload")
  }
}

export function createApiHandler<
  TAuth extends AuthMode = "required",
  TBodySchema extends z.ZodType | undefined = undefined,
  TQuerySchema extends z.ZodType | undefined = undefined,
  TResult = unknown,
>(options: ApiHandlerOptions<TAuth, TBodySchema, TQuerySchema, TResult>) {
  const authMode = (options.auth ?? "required") as TAuth

  return async (req: NextRequest): Promise<NextResponse> => {
    try {
      const user =
        authMode === "required"
          ? await sessionService.requireActiveUser()
          : null

      const body = options.bodySchema
        ? parseWithSchema(options.bodySchema, await readJsonBody(req))
        : undefined

      const query = options.querySchema
        ? parseWithSchema(
            options.querySchema,
            Object.fromEntries(req.nextUrl.searchParams.entries()),
          )
        : undefined

      const result = await options.handler({
        req,
        user: user as HandlerContext<TAuth, unknown, unknown>["user"],
        body: body as InferSchema<TBodySchema>,
        query: query as InferSchema<TQuerySchema>,
      })

      if (result instanceof NextResponse) {
        return result
      }

      return NextResponse.json(result, {
        status: options.status ?? HTTP_STATUS.OK,
      })
    } catch (error) {
      const appError = error instanceof AppError ? error : mapPrismaError(error)

      if (appError) {
        if (
          appError.statusCode === HTTP_STATUS.UNAUTHORIZED &&
          authMode === "required"
        ) {
          await cookieService.clear()
        }

        return NextResponse.json(
          { message: appError.message },
          { status: appError.statusCode },
        )
      }

      console.error("Unhandled API error:", error)

      return NextResponse.json(
        { message: "Internal server error" },
        { status: HTTP_STATUS.INTERNAL_SERVER_ERROR },
      )
    }
  }
}
