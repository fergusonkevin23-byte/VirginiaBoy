import type { Money } from "@/lib/commerce/types";

export function formatMoney(money: Money): string {
  const amount = Number(money.amount);
  if (!Number.isFinite(amount)) return money.amount;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: money.currencyCode,
    }).format(amount);
  } catch {
    return `${money.currencyCode} ${amount.toFixed(2)}`;
  }
}

export function money(amount: number, currencyCode: string): Money {
  return {
    amount: amount.toFixed(2),
    currencyCode,
  };
}

export function addMoney(values: Money[], currencyCode: string): Money {
  const total = values.reduce((sum, value) => sum + Number(value.amount), 0);
  return money(total, currencyCode);
}
