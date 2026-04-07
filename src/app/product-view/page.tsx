import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner, Container, PageShell } from "@/components/ui";
import { buildWhatsAppBuyLink } from "@/components/whatsapp";
import { formatPriceINR, getProductById, siteData } from "@/data/siteData";

export default function ProductViewPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const idRaw = searchParams["id"];
  const id = Array.isArray(idRaw) ? idRaw[0] : idRaw;
  if (!id) return notFound();

  const product = getProductById(id);
  if (!product) return notFound();

  const displayPrice = product.offerPrice ?? product.price;
  const hasDiscount =
    product.discount.enabled &&
    typeof product.offerPrice === "number" &&
    product.offerPrice < product.price;

  const waLink = buildWhatsAppBuyLink({
    text: "Hi Sanware Collection! I want to buy this product.",
    productId: product.id,
    productTitle: product.title,
    productUrl: `/product-view?id=${encodeURIComponent(product.id)}`,
  });

  return (
    <PageShell>
      <Header />
      <main className="py-10">
        <Container>
          <Banner
            eyebrow={`${siteData.shop.hindiName} ${siteData.shop.name}`}
            headline={product.title}
            subhead={product.hindiTitle ? `(${product.hindiTitle})` : product.description}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div
                className={[
                  "h-72 rounded-3xl border border-[color:var(--color-card-border)]",
                  "bg-[color:var(--color-card)] bg-gradient-to-br",
                  product.image.gradient ?? "from-amber-500/10 via-white/5 to-sky-500/10",
                ].join(" ")}
              />
              <div className="mt-4 rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6">
                <div className="text-sm font-semibold">Product details</div>
                <div className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">
                  {product.description}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/40 px-3 py-1 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6">
              <div className="text-xs text-[color:var(--color-muted)]">Price</div>
              <div className="mt-1 text-2xl font-semibold">
                {formatPriceINR(displayPrice)}
              </div>
              {hasDiscount ? (
                <div className="mt-2 text-sm text-[color:var(--color-muted)] line-through">
                  {formatPriceINR(product.price)}
                </div>
              ) : null}

              <div className="mt-4 grid gap-2 text-sm text-[color:var(--color-muted)]">
                <div>
                  <span className="font-semibold text-[color:var(--color-foreground)]">
                    Discount:
                  </span>{" "}
                  {product.discount.enabled ? "Yes" : "No"}
                </div>
                <div>
                  <span className="font-semibold text-[color:var(--color-foreground)]">
                    Coupon allowed:
                  </span>{" "}
                  {product.discount.couponAllowed ? "Yes" : "No"}
                </div>
                {product.discount.couponAllowed && product.discount.couponCode ? (
                  <div>
                    <span className="font-semibold text-[color:var(--color-foreground)]">
                      Coupon:
                    </span>{" "}
                    {product.discount.couponCode}
                  </div>
                ) : null}
              </div>

              <div className="mt-6 grid gap-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[color:var(--color-accent)] px-5 text-sm font-semibold text-zinc-950 hover:opacity-95"
                >
                  Buy on WhatsApp
                </a>
                <Link
                  href="/categories"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/40 px-5 text-sm font-semibold hover:opacity-95"
                >
                  Back to categories
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </PageShell>
  );
}

