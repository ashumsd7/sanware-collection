import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import { buildWhatsAppBuyLink } from "@/components/whatsapp";

export function Footer() {
  const waLink = buildWhatsAppBuyLink({
    text: "Hi Sanware Collection! I want to chat on WhatsApp.",
  });

  return (
    <footer className="border-t border-[color:var(--color-card-border)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-base font-semibold">{siteData.shop.name}</div>
            <div className="mt-1 text-sm text-[color:var(--color-muted)]">
              {siteData.shop.hindiName} {siteData.shop.name}
            </div>
            <div className="mt-3 text-sm text-[color:var(--color-muted)]">
              {siteData.shop.tagline}
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Pages</div>
            <div className="mt-3 grid gap-2 text-[color:var(--color-muted)]">
              <Link className="hover:text-[color:var(--color-foreground)]" href="/categories">
                Categories
              </Link>
              <Link className="hover:text-[color:var(--color-foreground)]" href="/about">
                About
              </Link>
              <Link className="hover:text-[color:var(--color-foreground)]" href="/why-to-choose-us">
                Why to choose us
              </Link>
              <Link className="hover:text-[color:var(--color-foreground)]" href="/openings">
                Openings
              </Link>
              <Link className="hover:text-[color:var(--color-foreground)]" href="/address">
                Address
              </Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Contact</div>
            <div className="mt-3 grid gap-3 text-[color:var(--color-muted)]">
              <a
                className="inline-flex items-center gap-2 hover:text-[color:var(--color-foreground)]"
                href={`tel:${siteData.shop.owner.phone}`}
              >
                <Phone className="h-4 w-4" />
                {siteData.shop.owner.phone}
              </a>
              <a
                className="inline-flex items-center gap-2 hover:text-[color:var(--color-foreground)]"
                href={siteData.shop.address.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin className="h-4 w-4" />
                Open in Maps
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--color-card)] px-3 py-2 text-[color:var(--color-foreground)] ring-1 ring-[color:var(--color-card-border)] hover:opacity-95"
                href={waLink}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp: Chat with us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[color:var(--color-card-border)] pt-6 text-xs text-[color:var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {siteData.shop.name}
          </div>
          <div>
            Owner: {siteData.shop.owner.name} • {siteData.shop.owner.phone}
          </div>
        </div>
      </div>
    </footer>
  );
}

