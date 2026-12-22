import { format, formatDistanceToNow } from "date-fns"

export const EXACT_TIMESTAMP_FORMAT = "MMMM d, yyyy HH:mm:ss"

export function formatRelativeTime(value: string | Date): string {
  return formatDistanceToNow(new Date(value), { addSuffix: true })
}

export function formatExactTimestamp(value: string | Date): string {
  return format(new Date(value), EXACT_TIMESTAMP_FORMAT)
}
