"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import AuthLayout from "@/client/components/layout/AuthLayout"
import { Alert, AlertDescription } from "@/client/components/ui/alert"
import { Button } from "@/client/components/ui/button"
import { Input } from "@/client/components/ui/input"
import { Label } from "@/client/components/ui/label"
import { extractErrorMessage } from "@/client/http/utils/http-error.util"
import { registerSchema } from "@/shared/schemas/auth.schema"
import { validateWithSchema } from "../libs/utils/validation.utils"
import { useRegister } from "../modules/auth/hooks/auth.hook"

export default function RegisterForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)
  const register = useRegister()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidationError(null)

    const result = validateWithSchema(registerSchema, { name, email, password })

    if (!result.success) {
      setValidationError(result.error)
      return
    }

    register.mutate(result.data)
  }

  const errorMessage =
    validationError ??
    (register.isError ? extractErrorMessage(register.error) : null)

  return (
    <AuthLayout
      eyebrow="Create an account"
      title="Get started"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign in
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
          <Label htmlFor="register-name" className="text-xs font-medium">
            Name
          </Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Alex Clare"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email" className="text-xs font-medium">
            E-mail
          </Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-password" className="text-xs font-medium">
            Password
          </Label>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            placeholder="Any non-empty password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-10"
          />
        </div>

        <Button
          type="submit"
          className="w-full h-10 mt-2"
          disabled={register.isPending}
        >
          {register.isPending ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  )
}
