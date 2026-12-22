"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import AuthLayout from "@/client/components/layout/AuthLayout"
import { Alert, AlertDescription } from "@/client/components/ui/alert"
import { Button } from "@/client/components/ui/button"
import { Input } from "@/client/components/ui/input"
import { Label } from "@/client/components/ui/label"
import { extractErrorMessage } from "@/client/http/utils/http-error.util"
import { validateWithSchema } from "../libs/utils/validation.utils"
import { loginSchema } from "@/shared/schemas/auth.schema"
import { useLogin } from "../modules/auth/hooks/auth.hook"

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)
  const login = useLogin()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidationError(null)

    const result = validateWithSchema(loginSchema, { email, password })

    if (!result.success) {
      setValidationError(result.error)
      return
    }

    login.mutate(result.data)
  }

  const errorMessage =
    validationError ?? (login.isError ? extractErrorMessage(login.error) : null)

  return (
    <AuthLayout
      eyebrow="Start your journey"
      title="Sign in to qb1ty application"
      footer={
        <>
          Don{"'"}t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign up
          </Link>
        </>
      }
    >
      {errorMessage && (
        <Alert variant="destructive" className="mb-5">
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email" className="text-xs font-medium">
            E-mail
          </Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="login-password" className="text-xs font-medium">
            Password
          </Label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-10"
          />
        </div>

        <Button
          type="submit"
          className="w-full h-10 mt-2"
          disabled={login.isPending}
        >
          {login.isPending ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </AuthLayout>
  )
}
