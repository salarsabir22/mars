import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 1234 -> "1,234" with no locale dependency, so server and client agree. */
export function formatNumber(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** "3.0" -> "3", "2.50" -> "2.5"; leaves non-numeric text untouched. */
export function compactNumber(value: string): string {
  const number = Number(value);
  if (!Number.isFinite(number) || value.trim() === "") return value.trim();
  return String(Math.round(number * 1000) / 1000);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isNumericInput(value: string): boolean {
  return /^\d*[.,]?\d*$/.test(value);
}

export function safeParseInt(value: string | undefined, fallback = 0): number {
  const number = Number.parseInt(value ?? "", 10);
  return Number.isFinite(number) ? number : fallback;
}
