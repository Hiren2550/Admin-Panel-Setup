import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tw-merge';
import { tv, type VariantProps } from 'tailwind-variants';

/**
 * Merge class names safely with Tailwind
 * Use this ONLY when composing classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Tailwind Variants helper
 * Use inside base UI components ONLY
 */
export { tv };
export type { VariantProps };
