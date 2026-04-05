import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

export function getDiscountPercentage(price: number, mrp: number | null): number {
  if (mrp && mrp > price) {
    return Math.round(((mrp - price) / mrp) * 100);
  }
  return 0;
}
