import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner, Container, PageShell, ProductCard } from "@/components/ui";
import { buildWhatsAppBuyLink } from "@/components/whatsapp";
import { getProductsBySlug, siteData } from "@/data/siteData";

export default function Home() {
  const trending = getProductsBySlug("trending").slice(0, 6);
  const newArrivals = getProductsBySlug("new-arrivals").slice(0, 6);

  const joinLink = buildWhatsAppBuyLink({
    text: "Hi Sanware Collection! I want to join WhatsApp for latest updates.",
  });

  return (
    <PageShell>
      <Header />
      <main className="py-10">
        <Container>
          <Banner
            eyebrow={`${siteData.shop.hindiName} ${siteData.shop.name}`}
            headline={siteData.shop.tagline}
            subhead="Premium shopping experience — browse categories, check offers, and buy directly on WhatsApp."
            rightSlot={
              <div className="grid gap-2">
                <a
                  href={joinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-5 text-sm font-semibold text-zinc-950 hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  Join WhatsApp (latest updates)
                </a>
                <a
                  href={siteData.shop.address.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] px-5 text-sm font-semibold hover:opacity-95"
                >
                  <MapPin className="h-4 w-4" />
                  Store location
                </a>
              </div>
            }
          />

          <section className="mt-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Shop by category</h2>
                <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                  Browse premium trendy picks — all pages are JSON-driven.
                </p>
              </div>
              <Link
                href="/categories"
                className="text-sm font-semibold underline underline-offset-4 hover:opacity-90"
              >
                View all
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {siteData.categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-5 hover:opacity-95"
                >
                  <div className="text-sm font-semibold">{c.title}</div>
                  <div className="mt-1 text-xs text-[color:var(--color-muted)]">
                    {c.hindiTitle ?? ""}
                  </div>
                  <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                    Browse →
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Trending</h2>
                <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                  Hot styles people are buying now.
                </p>
              </div>
              <Link
                href="/trending"
                className="text-sm font-semibold underline underline-offset-4 hover:opacity-90"
              >
                See all
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trending.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>

          <section className="mt-12 pb-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">New arrivals</h2>
                <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                  Fresh drops — join WhatsApp for instant updates.
                </p>
              </div>
              <Link
                href="/new-arrivals"
                className="text-sm font-semibold underline underline-offset-4 hover:opacity-90"
              >
                See all
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </PageShell>
  );
}
