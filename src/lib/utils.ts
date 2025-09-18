import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseStringToDate(dateString?: string, style: "full" | "long" | "medium" | "short" = "medium") {
  if (!dateString) return ""
  const date = Date.parse(dateString)
  const formattedDate = new Intl.DateTimeFormat("it-IT", {
    dateStyle: style
  }).format(date)
  return formattedDate
}

export function formatDateString(dateString?: string | Date, timeStyle: "full" | "long" | "medium" | "short" = "short", dateStyle: "full" | "long" | "medium" | "short" = "medium") {
  if (!dateString) return ""
  const date = new Date(dateString)
  return Intl.DateTimeFormat("it-IT", {
    dateStyle: dateStyle,
    timeStyle: timeStyle,
  }
  ).format(date)
}

