import { formatMoney } from "@/lib/commerce/money";
import type { Money } from "@/lib/commerce/types";

export function Price({
  price,
  compareAt,
  className = "",
}: {
  price: Money;
  compareAt?: Money | null;
  className?: string;
}) {
  const onSale =
    compareAt !== null &&
    compareAt !== undefined &&
    Number(compareAt.amount) > Number(price.amount);

  return (
    <p className={`flex flex-wrap items-baseline gap-2 ${className}`}>
      {onSale ? <span className="sr-only">Sale price </span> : null}
      <span>{formatMoney(price)}</span>
      {onSale && compareAt ? (
        <>
          <span className="sr-only">Original price </span>
          <s className="text-sm text-muted">{formatMoney(compareAt)}</s>
        </>
      ) : null}
    </p>
  );
}
