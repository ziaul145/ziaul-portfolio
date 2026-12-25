import { clsx, type ClassValue } from "clsx";
import type { CSSProperties } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Shared easing curve used by CSS transitions and Framer Motion. */
export const EASE_SOFT: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

/** Inline style helper that feeds the `--d` animation-delay variable to `.kin`. */
export function delayVar(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}
