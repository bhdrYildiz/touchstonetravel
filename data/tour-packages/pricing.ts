import type { Locale } from "@/i18n/locales";

export const packagePrices = {
  beauties: { amount: 4500, currency: "EUR" },
  istanbulCappadocia: { amount: 1500, currency: "EUR" },
  magnificent: { amount: 3000, currency: "EUR" },
} as const;

export function formatPrice({ amount, currency }: { amount: number; currency: string }, locale: Locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
