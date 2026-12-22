import type { NextRequest } from "next/server"
import type { z } from "zod"
import type { PublicUser } from "@/shared/types/user.types"

export type AuthMode = "required" | "none"

export type InferSchema<TSchema extends z.ZodType | undefined> =
  TSchema extends z.ZodType ? z.infer<TSchema> : undefined

export interface HandlerContext<TAuth extends AuthMode, TBody, TQuery> {
  req: NextRequest
  user: TAuth extends "required" ? PublicUser : null
  body: TBody
  query: TQuery
}

export interface ApiHandlerOptions<
  TAuth extends AuthMode = "required",
  TBodySchema extends z.ZodType | undefined = undefined,
  TQuerySchema extends z.ZodType | undefined = undefined,
  TResult = unknown,
> {
  auth?: TAuth
  bodySchema?: TBodySchema
  querySchema?: TQuerySchema
  status?: number
  handler: (
    ctx: HandlerContext<
      TAuth,
      InferSchema<TBodySchema>,
      InferSchema<TQuerySchema>
    >,
  ) => Promise<TResult> | TResult
}
