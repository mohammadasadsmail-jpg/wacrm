
/**
 * Currency configuration and formatting.
 * Customized for INTIRX CRM with GCC currency support.
 */

import { getT } from "@/lib/i18n/translate";

export const DEFAULT_CURRENCY = "USD";

export interface CurrencyOption {
  code: string;
  label: string;
  symbol: string;
}

const t = getT("Currency");

export const CURRENCIES: CurrencyOption[] = [
  { code: "OMR", label: "Omani Rial", symbol: "RO " },
  { code: "USD", label: t("USD"), symbol: "$" },
  { code: "EUR", label: t("EUR"), symbol: "€" },
  { code: "GBP", label: t("GBP"), symbol: "£" },
  { code: "INR", label: t("INR"), symbol: "₹" },
  { code: "AUD", label: t("AUD"), symbol: "A$" },
  { code: "CAD", label: t("CAD"), symbol: "C$" },
  { code: "BRL", label: t("BRL"), symbol: "R$" },
  { code: "JPY", label: t("JPY"), symbol: "¥" },
  { code: "CNY", label: t("CNY"), symbol: "¥" },
  { code: "AED", label: t("AED"), symbol: "د.إ" },
  { code: "SAR", label: "Saudi Riyal", symbol: "SAR " },
  { code: "QAR", label: "Qatari Riyal", symbol: "QAR " },
  { code: "KWD", label: "Kuwaiti Dinar", symbol: "KD " },
  { code: "BHD", label: "Bahraini Dinar", symbol: "BD " },
  { code: "ZAR", label: t("ZAR"), symbol: "R" },
  { code: "NGN", label: t("NGN"), symbol: "₦" },
  { code: "SGD", label: t("SGD"), symbol: "S$" },
  { code: "MXN", label: t("MXN"), symbol: "$" },
  { code: "COP", label: t("COP"), symbol: "$" },
];

function currencyDecimals(code: string): number {
  if (["OMR", "KWD", "BHD"].includes(code)) return 3;
  if (["AED", "SAR", "QAR"].includes(code)) return 2;
  return 0;
}

export function formatCurrency(
  value: number,
  currency: string = DEFAULT_CURRENCY,
): string {
  const code = (currency || DEFAULT_CURRENCY).trim();
  const amount = Number(value) || 0;
  const decimals = currencyDecimals(code);

  try {
    if (code === "OMR") {
      return `RO ${new Intl.NumberFormat("en-OM", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      }).format(amount)}`;
    }

    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  } catch {
    return `${code} ${new Intl.NumberFormat(undefined, {
      maximumFractionDigits: decimals,
    }).format(amount)}`;
  }
}

export function formatCurrencyShort(
  value: number,
  currency: string = DEFAULT_CURRENCY,
): string {
  const code = currency || DEFAULT_CURRENCY;
  const symbol =
    CURRENCIES.find((c) => c.code === code)?.symbol ??
    `${code} `;

  const amount = Number(value) || 0;
  const decimals = currencyDecimals(code);

  if (Math.abs(amount) < 1000 && decimals > 0) {
    return `${symbol}${amount.toFixed(decimals)}`;
  }

  return `${symbol}${formatCompactNumber(amount)}`;
}

export function formatCompactNumber(value: number): string {
  const v = Number(value || 0);
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}k`;
  return v.toFixed(0);
}
