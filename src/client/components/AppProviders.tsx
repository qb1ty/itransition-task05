"use client"

import { QueryClientProvider } from "@tanstack/react-query"
import { ReactNode, Suspense } from "react"
import { Toaster } from "sonner"
import { TooltipProvider } from "@/client/components/ui/tooltip"
import { queryClient } from "@/client/http/query.client"
import { TOOLTIP_DELAY_MS } from "@/client/providers/constants/providers.constants"
import ApiInterceptorBridge from "./ApiInterceptorBridge"
import VerificationNotice from "./VerificationNotice"

interface IAppProviders {
  children: ReactNode
}

export default function AppProviders({ children }: IAppProviders) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider delayDuration={TOOLTIP_DELAY_MS}>
        <Toaster position="top-right" richColors closeButton />
        <ApiInterceptorBridge />
        <Suspense fallback={null}>
          <VerificationNotice />
        </Suspense>
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  )
}
