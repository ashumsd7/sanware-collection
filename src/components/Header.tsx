"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, ShoppingBag, MessageCircle } from "lucide-react";
import * as React from "react";
import { useTheme } from "next-themes";
import { siteData } from "@/data/siteData";
import { buildWhatsAppBuyLink } from "@/components/whatsapp";

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const resolvedTheme =
    theme === "system" ? (systemTheme ?? "light") : (theme ?? "light");
  const isDark = resolvedTheme === "dark";

  const joinLink = buildWhatsAppBuyLink({
    text: "Hi Sanware Collection! I want to join WhatsApp for latest updates.",
  });

  return (
    <header className="sticky top-0 z-30 border-b border-[color:var(--color-card-border)] bg-[color:var(--color-background)]/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--color-card)] ring-1 ring-[color:var(--color-card-border)]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">
              {siteData.shop.name}
            </div>
            <div className="text-xs text-[color:var(--color-muted)]">
              {siteData.shop.hindiName} {siteData.shop.name}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm sm:flex">
          <NavLink href="/categories" active={pathname === "/categories"}>
            Categories
          </NavLink>
          <NavLink href="/trending" active={pathname === "/trending"}>
            Trending
          </NavLink>
          <NavLink href="/new-arrivals" active={pathname === "/new-arrivals"}>
            New
          </NavLink>
          <NavLink href="/offers" active={pathname === "/offers"}>
            Offers
          </NavLink>
          <NavLink href="/address" active={pathname === "/address"}>
            Address
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={joinLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-4 text-sm font-semibold text-zinc-950 hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" />
            Join WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] hover:opacity-95"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={[
        "rounded-full px-3 py-2 transition",
        active
          ? "bg-[color:var(--color-card)] font-semibold"
          : "text-[color:var(--color-muted)] hover:text-[color:var(--color-foreground)]",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

