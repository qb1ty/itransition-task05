import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/client/components/ui/card"
import { ReactNode } from "react"

interface IAuthLayout {
  eyebrow: string
  title: string
  footer: ReactNode
  children: ReactNode
}

export default function AuthLayout({
  eyebrow,
  title,
  footer,
  children,
}: IAuthLayout) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-100">
        <CardHeader className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {eyebrow}
            </p>
            <CardTitle className="text-xl font-semibold tracking-tight">
              {title}
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent>{children}</CardContent>

        <CardFooter className="justify-center">
          <p className="text-xs text-muted-foreground text-center">{footer}</p>
        </CardFooter>
      </Card>
    </main>
  )
}
