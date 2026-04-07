import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Banner,
  Container,
  PageShell,
  ProductCard,
} from "@/components/ui";
import { SortClient } from "./sort-client";
import {
  getPageConfig,
  getProductsBySlug,
  siteData,
  type CategorySortKey,
  type Product,
} from "@/data/siteData";

export function generateStaticParams() {
  return siteData.pages.map((p) => ({ slug: p.slug }));
}

function sortProducts(products: Product[], sort: CategorySortKey) {
  if (sort === "priceLowToHigh") {
    return [...products].sort(
      (a, b) => (a.offerPrice ?? a.price) - (b.offerPrice ?? b.price),
    );
  }
  if (sort === "priceHighToLow") {
    return [...products].sort(
      (a, b) => (b.offerPrice ?? b.price) - (a.offerPrice ?? a.price),
    );
  }
  return products; // relevance (as-is)
}

export default async function SlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const page = getPageConfig(slug);
  if (!page) return notFound();

  // INFO PAGES
  if (page.type === "info") {
    const isAddress = slug === "address";
    const isOpenings = slug === "openings";

    return (
      <PageShell>
        <Header />
        <main className="py-10">
          <Container>
            <Banner
              eyebrow={`${siteData.shop.hindiName} ${siteData.shop.name}`}
              headline={`${page.title}${page.hindiTitle ? ` • ${page.hindiTitle}` : ""}`}
              subhead={page.banner.subhead}
              gradient={page.banner.gradient}
              rightSlot={
                <Link
                  href="/categories"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] px-4 text-sm font-semibold hover:opacity-95"
                >
                  View categories
                </Link>
              }
            />

            {isAddress ? (
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                <div className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6">
                  <div className="text-base font-semibold">
                    {siteData.shop.address.title}
                  </div>
                  <div className="mt-3 text-sm leading-6 text-[color:var(--color-muted)]">
                    {siteData.shop.address.line1}, {siteData.shop.address.line2}
                    <br />
                    {siteData.shop.address.city}, {siteData.shop.address.district},{" "}
                    {siteData.shop.address.state}
                  </div>
                  <div className="mt-5">
                    <a
                      href={siteData.shop.address.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center rounded-full bg-[color:var(--color-accent)] px-6 text-sm font-semibold text-zinc-950 hover:opacity-95"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                  <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                    Map link:{" "}
                    <a
                      className="underline"
                      href={siteData.shop.address.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {siteData.shop.address.mapUrl}
                    </a>
                  </div>
                </div>
                <div className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6">
                  <div className="text-sm font-semibold">Owner</div>
                  <div className="mt-2 text-sm text-[color:var(--color-muted)]">
                    {siteData.shop.owner.name}
                  </div>
                  <div className="mt-1 text-sm">
                    <a className="underline" href={`tel:${siteData.shop.owner.phone}`}>
                      {siteData.shop.owner.phone}
                    </a>
                  </div>
                </div>
              </div>
            ) : null}

            {isOpenings ? (
              <div className="mt-8 rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6">
                <div className="text-base font-semibold">
                  {siteData.shop.openings.title}
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-[color:var(--color-muted)]">
                  {siteData.shop.openings.items.map((x) => (
                    <li key={x}>- {x}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {page.infoBlocks && page.infoBlocks.length ? (
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {page.infoBlocks.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6"
                  >
                    <div className="text-base font-semibold">{b.title}</div>
                    {b.description ? (
                      <div className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">
                        {b.description}
                      </div>
                    ) : null}
                    {b.items?.length ? (
                      <ul className="mt-4 grid gap-2 text-sm text-[color:var(--color-muted)]">
                        {b.items.map((x) => (
                          <li key={x}>- {x}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </Container>
        </main>
        <Footer />
      </PageShell>
    );
  }

  // CATEGORY PAGES
  const sortRaw = sp["sort"];
  const sort = (Array.isArray(sortRaw) ? sortRaw[0] : sortRaw) as
    | CategorySortKey
    | undefined;
  const effectiveSort: CategorySortKey = sort ?? page.category?.defaultSort ?? "relevance";

  const products = getProductsBySlug(slug);
  const sorted = sortProducts(products, effectiveSort);

  return (
    <PageShell>
      <Header />
      <main className="py-10">
        <Container>
          <Banner
            eyebrow={`${siteData.shop.tagline}`}
            headline={`${page.title}${page.hindiTitle ? ` • ${page.hindiTitle}` : ""}`}
            subhead={page.banner.subhead}
            gradient={page.banner.gradient}
            rightSlot={
              <SortClient current={effectiveSort} slug={slug} />
            }
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {sorted.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 text-sm text-[color:var(--color-muted)]">
              No products yet in this category. Add items in{" "}
              <span className="font-mono">src/data/siteData.ts</span>.
            </div>
          ) : null}
        </Container>
      </main>
      <Footer />
    </PageShell>
  );
}

