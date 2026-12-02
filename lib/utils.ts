import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const fmtMoney = (n: number, digits = 0) =>
  n.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: digits, minimumFractionDigits: digits })

export const fmtNum = (n: number, digits = 0) =>
  n.toLocaleString("en-CA", { maximumFractionDigits: digits, minimumFractionDigits: digits })

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
