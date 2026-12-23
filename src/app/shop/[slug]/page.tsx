import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductEnquiry } from "@/components/product/ProductEnquiry";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PriceBlock } from "@/components/product/PriceBlock";
import { Accordion } from "@/components/ui/Accordion";
import { site } from "@/config/site";
import { categoryLabel } from "@/data/categories";
import { getProduct, getRelated, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const desc =
    p.description?.replace(/\s+/g, " ").slice(0, 155) ??
    `${p.name} (${p.code}) — handcrafted by Shades of Soy. View price and details.`;
  return {
    title: `${p.name} (${p.code})`,
    description: desc,
    openGraph: {
      title: `${p.name} | ${site.name}`,
      description: desc,
      images: p.images[0] ? [{ url: p.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = getRelated(p);
  const designCodes = p.images.length > 1
    ? p.images.map((_, i) => p.variantCodes?.[i] ?? `${p.code}-${p.imageCodes?.[i] ?? String(i + 1).padStart(2, "0")}`)
    : [];
  const designNames = p.images.length > 1 ? p.variantNames ?? [] : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    brand: { "@type": "Brand", name: site.name },
    description: p.description ?? undefined,
    image: p.images.length ? p.images.map((i) => `${site.url}${i}`) : undefined,
    category: categoryLabel(p.category),
    ...(p.retail && !p.launchingSoon
      ? {
          offers: {
            "@type": "Offer",
            price: p.retail.amount,
            priceCurrency: site.currency.code,
            url: `${site.url}/shop/${p.slug}`,
          },
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-ivory">
        <div className="container-x pt-8">
          <nav aria-label="Breadcrumb" className="text-xs tracking-wider text-charcoal/70">
            <Link href="/shop" className="hover:text-forest">Shop</Link>
            <span className="mx-2">/</span>
            <Link
              href={`/shop?category=${
                p.category === "diya" ? "festive" : p.category === "add-on" ? "add-ons" : p.category
              }`}
              className="hover:text-forest"
            >
              {categoryLabel(p.category)}
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page" className="text-forest">{p.name}</span>
          </nav>
        </div>

        <section className="container-x grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery product={p} />
          </div>

          <div>
            <p className="eyebrow">{p.code}</p>
            <h1 className="mt-3 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] text-forest">{p.name}</h1>
            <p className="mt-3 text-sm text-charcoal/65">
              {categoryLabel(p.category)} ·{" "}
              {p.customizable ? "Customization available" : "Customization not available"}
            </p>
            {(p.fragrance || p.weight || p.container) && (
              <p className="mt-2 text-sm text-charcoal/75" data-testid="pdp-specs">
                {p.fragrance && <>Fragrance: <strong className="font-medium text-charcoal">{p.fragrance}</strong></>}
                {p.fragrance && (p.weight || p.container) && " · "}
                {p.weight && <>Weight: <strong className="font-medium text-charcoal">{p.weight}</strong></>}
                {(p.fragrance || p.weight) && p.container && " · "}
                {p.container && <>Container: <strong className="font-medium text-charcoal">{p.container}</strong></>}
              </p>
            )}

            <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-charcoal/80">
              {p.description ?? "Full product details are coming soon. Message us on WhatsApp for more information."}
            </p>

            <div className="mt-8">
              <PriceBlock product={p} />
            </div>

            <div className="mt-8">
              <ProductEnquiry product={p} />
            </div>
          </div>
        </section>

        <section className="container-x pb-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="sr-only">Product details</h2>
            <Accordion
              defaultOpen="desc"
              items={[
                {
                  id: "desc",
                  title: "Description",
                  content: p.description ?? "Description coming soon.",
                },
                {
                  id: "info",
                  title: "Product information",
                  content: (
                    <ul className="list-disc space-y-1.5 pl-5">
                      <li>Product code: {p.code}</li>
                      <li>Category: {categoryLabel(p.category)}</li>
                      {p.fragrance && <li>Fragrance: {p.fragrance}</li>}
                      {p.weight && <li>Weight: {p.weight}</li>}
                      {p.container && <li>Container: {p.container}</li>}
                      {designCodes.length ? <li>Design codes: {designCodes.join(", ")}</li> : null}
                      {designNames.length ? (
                        <li>
                          Design names:{" "}
                          {designNames.map((name, i) => `${designCodes[i] ?? `${p.code}-${String(i + 1).padStart(2, "0")}`} (${name})`).join(", ")}
                        </li>
                      ) : null}
                      <li>
                        Bulk orders: <Link href="/bulk-gifting#enquiry" className="underline decoration-gold underline-offset-2">send a bulk enquiry</Link>
                      </li>
                      {p.details?.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                  ),
                },
                {
                  id: "custom",
                  title: "Customization",
                  content: p.customizable
                    ? "Customization is available for this product. Share your preferred colours, theme and occasion when you enquire on WhatsApp, or use our custom orders page."
                    : "Customization is not available for this product.",
                },
              ]}
            />
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-champagne py-16 md:py-20" aria-labelledby="rel-h">
            <div className="container-x">
              <h2 id="rel-h" className="h2 text-center text-forest">You may also like</h2>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {related.map((r) => (
                  <ProductCard key={r.code} product={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
