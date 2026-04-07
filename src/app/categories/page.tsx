import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteData } from "@/data/siteData";
import { Banner, Container, PageShell } from "@/components/ui";

export default function CategoriesPage() {
  return (
    <PageShell>
      <Header />
      <main className="py-10">
        <Container>
          <Banner
            eyebrow={`${siteData.shop.hindiName} ${siteData.shop.name}`}
            headline="Categories"
            subhead="Tap a category to browse products."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="group rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 hover:opacity-95"
              >
                <div className="text-sm font-semibold">{c.title}</div>
                {c.hindiTitle ? (
                  <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                    {c.hindiTitle}
                  </div>
                ) : null}
                <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                  View products →
                </div>
              </Link>
            ))}
            <Link
              href="/about"
              className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 hover:opacity-95"
            >
              <div className="text-sm font-semibold">About</div>
              <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                हमारे बारे में
              </div>
              <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                Know more →
              </div>
            </Link>
            <Link
              href="/address"
              className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 hover:opacity-95"
            >
              <div className="text-sm font-semibold">Address</div>
              <div className="mt-1 text-sm text-[color:var(--color-muted)]">पता</div>
              <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                Open maps →
              </div>
            </Link>
            <Link
              href="/openings"
              className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 hover:opacity-95"
            >
              <div className="text-sm font-semibold">Openings</div>
              <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                खुलने का समय
              </div>
              <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                View timings →
              </div>
            </Link>
            <Link
              href="/why-to-choose-us"
              className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 hover:opacity-95"
            >
              <div className="text-sm font-semibold">Why to choose us</div>
              <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                हमें क्यों चुनें
              </div>
              <div className="mt-4 text-xs text-[color:var(--color-muted)]">
                Learn more →
              </div>
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </PageShell>
  );
}

