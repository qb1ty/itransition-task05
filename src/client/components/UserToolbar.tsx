"use client"

import { Eraser, Lock, Trash2, Unlock } from "lucide-react"
import { Button } from "@/client/components/ui/button"
import { Input } from "@/client/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip"
import { TOOLBAR_ACTION_CLASSES } from "../modules/users/constants/users.constants"

interface IUserToolbar {
  selectedCount: number
  hasUnverified: boolean
  isBusy: boolean
  filter: string
  onFilterChange: (value: string) => void
  onBlock: () => void
  onUnblock: () => void
  onDelete: () => void
  onDeleteUnverified: () => void
}

export default function UserToolbar({
  selectedCount,
  hasUnverified,
  isBusy,
  filter,
  onFilterChange,
  onBlock,
  onUnblock,
  onDelete,
  onDeleteUnverified,
}: IUserToolbar) {
  const noneSelected = selectedCount === 0

  return (
    <div className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3">
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="toolbar"
        aria-label="User actions"
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={noneSelected || isBusy}
                onClick={onBlock}
                className={TOOLBAR_ACTION_CLASSES.primary}
              >
                <Lock className="size-3.5" />
                Block
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Block selected users</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={noneSelected || isBusy}
                onClick={onUnblock}
                aria-label="Unblock selected users"
                className={`size-8 ${TOOLBAR_ACTION_CLASSES.primary}`}
              >
                <Unlock className="size-3.5" />
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Unblock selected users</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={noneSelected || isBusy}
                onClick={onDelete}
                aria-label="Delete selected users"
                className={`size-8 ${TOOLBAR_ACTION_CLASSES.danger}`}
              >
                <Trash2 className="size-3.5" />
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Delete selected users</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={!hasUnverified || isBusy}
                onClick={onDeleteUnverified}
                aria-label="Delete all unverified users"
                className={`size-8 ${TOOLBAR_ACTION_CLASSES.danger}`}
              >
                <Eraser className="size-3.5" />
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Delete all unverified users</TooltipContent>
        </Tooltip>
      </div>

      <Input
        type="search"
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Filter"
        aria-label="Filter users"
        className="h-8 w-full sm:w-56"
      />
    </div>
  )
}
