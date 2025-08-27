import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseStringToDate(dateString: string, style: "full" | "long" | "medium" | "short" | undefined) {
  const date = Date.parse(dateString)
  const formattedDate = new Intl.DateTimeFormat("it-IT", {
    dateStyle: style
  }).format(date)
  return formattedDate
}
