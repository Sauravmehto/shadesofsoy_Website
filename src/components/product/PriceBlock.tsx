import { site } from "@/config/site";
import { formatAmount } from "@/lib/format";
import type { Product } from "@/types/product";

/**
 * Retail price only. Bulk prices are not shown on products (client, Dec 2026): bulk buyers use the
 * Bulk Orders page and are quoted on WhatsApp. Products with no price yet say so plainly.
 * `compact` is for cards, default is the detail page.
 */
export function PriceBlock({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { retail } = product;

  if (compact) {
    return (
      <div className="border-y border-gold/30 py-2.5 text-sm">
        {product.launchingSoon ? (
          <p className="font-medium text-forest">Launching Soon</p>
        ) : retail ? (
          <>
            <p className="font-medium">
              {formatAmount(retail.amount)}
              <span className="text-xs font-normal text-charcoal/70"> /{retail.unit}</span>
            </p>
            <p className="mt-0.5 text-xs text-charcoal/70">+ delivery charges</p>
          </>
        ) : (
          <p className="text-sm text-charcoal/75">Price on request</p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="border border-gold/40 bg-ivory p-5">
        <p className="eyebrow !text-charcoal/70">Price</p>
        {product.launchingSoon ? (
          <p className="mt-2 font-heading text-3xl text-forest">Launching Soon</p>
        ) : retail ? (
          <>
            <p className="mt-2 font-heading text-4xl text-charcoal">
              {formatAmount(retail.amount)}
              <span className="font-sans text-sm text-charcoal/70"> per {retail.unit}</span>
            </p>
            <p className="mt-1 text-xs text-charcoal/70">+ delivery charges</p>
          </>
        ) : (
          <p className="mt-2 font-heading text-3xl text-forest">Price on request</p>
        )}
      </div>
      {retail && !product.launchingSoon && (
        <div className="mt-3 space-y-1 text-sm text-charcoal/75">
          <p data-testid="pdp-delivery">
            Price {site.deliveryChargeNote}. Delivery &amp; shipping: <strong className="font-medium text-charcoal">{site.delivery.toLowerCase()}</strong>.
          </p>
          <p>Order updates and tracking are shared on WhatsApp.</p>
          <p>No cancellation or refund once the order is shipped.</p>
        </div>
      )}
    </div>
  );
}
