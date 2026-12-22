"use client"

import { LogOut } from "lucide-react"
import { Button } from "@/client/components/ui/button"
import {
  useCurrentUser,
  useLogout,
} from "@/client/modules/auth/hooks/auth.hook"

export default function Header() {
  const { data: user } = useCurrentUser()
  const logout = useLogout()

  return (
    <header className="bg-background border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <span className="font-semibold text-sm tracking-tight">
          User Management
        </span>

        <div className="flex items-center gap-3 min-w-0">
          {user && (
            <span className="text-xs sm:text-sm text-muted-foreground truncate">
              {user.name} · {user.email}
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            <LogOut className="size-3.5" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
