import { site } from "@/config/site";
import { formatAmount, formatQty } from "@/lib/format";
import { isQuote, type Product } from "@/types/product";

/**
 * Retail and bulk are always rendered as two separate, labelled cells so they
 * can never be confused. `compact` is for cards, default is the detail page.
 */
export function PriceBlock({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { bulk } = product;
  const quote = isQuote(bulk);
  const moqText = formatQty(product.moq.qty, product.moq.unit);

  if (compact) {
    return (
      <div className="border-y border-gold/30 text-sm">
      <dl className="grid grid-cols-2 divide-x divide-gold/30">
        <div className="py-2.5 pr-3">
          <dt className="text-[0.6rem] tracking-[0.22em] text-charcoal/70 uppercase">Retail</dt>
          <dd className="mt-0.5 font-medium">
            {formatAmount(product.retail.amount)}
            <span className="text-xs font-normal text-charcoal/70"> /{product.retail.unit}</span>
          </dd>
        </div>
        <div className="py-2.5 pl-3">
          <dt className="text-[0.6rem] tracking-[0.22em] text-charcoal/70 uppercase">Bulk</dt>
          <dd className="mt-0.5 font-medium text-forest">
            {quote ? (
              <span className="text-xs leading-tight">Request a quote</span>
            ) : (
              <>
                {formatAmount(bulk.amount)}
                <span className="text-xs font-normal text-charcoal/70"> /{bulk.unit}</span>
              </>
            )}
          </dd>
        </div>
      </dl>
      <p className="border-t border-gold/30 py-2 text-xs text-charcoal/70">Bulk from {moqText} · + delivery</p>
      </div>
    );
  }

  return (
    <div>
      <dl className="grid grid-cols-1 gap-px bg-gold/40 sm:grid-cols-2">
        <div className="bg-ivory p-5">
          <dt className="eyebrow !text-charcoal/70">Retail price</dt>
          <dd className="mt-2 font-heading text-4xl text-charcoal">
            {formatAmount(product.retail.amount)}
            <span className="font-sans text-sm text-charcoal/70"> per {product.retail.unit}</span>
          </dd>
          <dd className="mt-1 text-xs text-charcoal/70">+ delivery charges</dd>
        </div>
        <div className="bg-ivory p-5">
          <dt className="eyebrow">Bulk price</dt>
          <dd className="mt-2 font-heading text-4xl text-forest">
            {quote ? (
              <span className="text-2xl">Request a bulk quote</span>
            ) : (
              <>
                {formatAmount(bulk.amount)}
                <span className="font-sans text-sm text-charcoal/70"> per {bulk.unit}</span>
              </>
            )}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-charcoal/75">
        Minimum for bulk pricing: <strong className="font-medium text-charcoal">{moqText}</strong>
      </p>
      <p className="mt-1 text-sm text-charcoal/75" data-testid="pdp-delivery">
        Price {site.deliveryChargeNote}. Delivery &amp; shipping: <strong className="font-medium text-charcoal">{site.delivery.toLowerCase()}</strong>.
      </p>
      {product.priceVariesByDesign && (
        <p className="mt-1 text-sm text-charcoal/65">Bulk price is subject to change based on the design.</p>
      )}
    </div>
  );
}
