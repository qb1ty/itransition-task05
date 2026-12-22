import type { ComponentProps, ReactNode } from "react"
import type { Input } from "@/client/components/ui/input"
import type { SortOrder } from "@/shared/types/user.types"

export type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type">

export interface FormErrorAlertProps {
  message: string | null
  className?: string
}

export interface ActionTooltipButtonProps {
  tooltip: string
  children: ReactNode
  disabled?: boolean
  onClick: () => void
  ariaLabel?: string
  size?: "sm" | "icon"
  className?: string
}

export interface SortableTableHeadProps<TField extends string> {
  field: TField
  label: string
  activeField: TField
  order: SortOrder
  onToggle: (field: TField) => void
}
