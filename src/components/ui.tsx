import Link from "next/link";
import { ArrowUpDown, BadgePercent, Ticket, MessageCircle, ShoppingCart } from "lucide-react";
import { formatPriceINR, type Product, type CategorySortKey } from "@/data/siteData";
import { buildWhatsAppBuyLink } from "@/components/whatsapp";

export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[color:var(--color-background)] text-[color:var(--color-foreground)]">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[color:var(--color-accent)]/15 blur-3xl" />
        <div className="absolute -bottom-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(244,63,94,0.06),transparent_45%),radial-gradient(1200px_circle_at_80%_20%,rgba(245,158,11,0.08),transparent_45%)] dark:bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(244,63,94,0.10),transparent_45%),radial-gradient(1200px_circle_at_80%_20%,rgba(245,158,11,0.12),transparent_45%)]" />
      </div>
      {children}
    </div>
  );
}

export function Banner({
  eyebrow,
  headline,
  subhead,
  gradient = "from-amber-500/15 via-white/5 to-sky-500/10",
  rightSlot,
}: {
  eyebrow?: string;
  headline: string;
  subhead?: string;
  gradient?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className={`rounded-3xl border border-[color:var(--color-card-border)] bg-gradient-to-br ${gradient}`}>
      <div className="p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            {eyebrow ? (
              <div className="inline-flex items-center rounded-full bg-[color:var(--color-card)] px-3 py-1 text-xs text-[color:var(--color-muted)] ring-1 ring-[color:var(--color-card-border)]">
                {eyebrow}
              </div>
            ) : null}
            <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {headline}
            </h1>
            {subhead ? (
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-[color:var(--color-muted)] sm:text-base">
                {subhead}
              </p>
            ) : null}
          </div>
          {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function SortSelect({
  value,
  onChange,
}: {
  value: CategorySortKey;
  onChange: (v: CategorySortKey) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm">
      <ArrowUpDown className="h-4 w-4" />
      <span className="text-[color:var(--color-muted)]">Sort</span>
      <select
        className="bg-transparent font-semibold outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value as CategorySortKey)}
      >
        <option value="relevance">Relevance</option>
        <option value="priceLowToHigh">Low to high</option>
        <option value="priceHighToLow">High to low</option>
      </select>
    </label>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const displayPrice = product.offerPrice ?? product.price;
  const hasDiscount =
    product.discount.enabled && typeof product.offerPrice === "number" && product.offerPrice < product.price;

  const productUrl = `/product-view?id=${encodeURIComponent(product.id)}`;
  const waLink = buildWhatsAppBuyLink({
    text: "Hi Sanware Collection! I want to buy this product.",
    productId: product.id,
    productTitle: product.title,
    productUrl,
  });

  return (
    <article className="group overflow-hidden rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)]">
      <div
        className={[
          "relative h-44",
          "bg-gradient-to-br",
          product.image.gradient ?? "from-amber-500/10 via-white/5 to-sky-500/10",
        ].join(" ")}
      >
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[color:var(--color-background)]/70 px-3 py-1 text-xs text-[color:var(--color-muted)] ring-1 ring-[color:var(--color-card-border)]">
          {hasDiscount ? <BadgePercent className="h-3.5 w-3.5" /> : null}
          <span className="font-medium">{product.tags[0] ?? "Premium"}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{product.title}</h3>
            {product.hindiTitle ? (
              <div className="mt-1 text-xs text-[color:var(--color-muted)]">
                {product.hindiTitle}
              </div>
            ) : null}
            <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">
              {product.description}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-[color:var(--color-muted)]">Price</div>
            <div className="mt-1 text-sm font-semibold">
              {formatPriceINR(displayPrice)}
            </div>
            {hasDiscount ? (
              <div className="mt-1 text-xs text-[color:var(--color-muted)] line-through">
                {formatPriceINR(product.price)}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.discount.enabled ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/40 px-3 py-1 text-xs">
              <BadgePercent className="h-3.5 w-3.5" />
              Discount
            </span>
          ) : null}
          {product.discount.couponAllowed && product.discount.couponCode ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/40 px-3 py-1 text-xs">
              <Ticket className="h-3.5 w-3.5" />
              {product.discount.couponCode}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <Link
            href={productUrl}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/40 px-4 text-sm font-semibold hover:opacity-95"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Buy now
          </Link>
          <a
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--color-accent)] text-zinc-950 hover:opacity-95"
            href={waLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Buy on WhatsApp"
            title="Buy on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}

