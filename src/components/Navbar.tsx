import Link from "next/link";
import { Sprout } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/crop-calendar", label: "Calendar" },
  { href: "/best-crops", label: "Best Crops" },
  { href: "/greenhouse-kimchi", label: "Greenhouse & Kimchi" },
  { href: "/silage-bga", label: "Silage & BGA" },
  { href: "/livestock-profit", label: "Livestock" },
  { href: "/best-maps", label: "Maps" },
  { href: "/mods-fixes", label: "Mods" },
  { href: "/dlc-expansions-guide", label: "DLC & Updates" },
];

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{ backgroundColor: "var(--ap-nav-bg)", borderColor: "var(--ap-border)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-bold tracking-tight"
          style={{ color: "var(--ap-text)" }}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ backgroundColor: "var(--ap-accent-strong)", color: "#ffffff" }}
          >
            <Sprout className="h-4 w-4" />
          </span>
          <span className="text-sm sm:text-base">FS25 Tools</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-medium transition hover:opacity-80"
              style={{ color: "var(--ap-muted)" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </div>

      {/* Compact wrapping nav strip for mobile & tablet widths without horizontal overflow */}
      <nav
        aria-label="Quick section links"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-3 gap-y-1.5 border-t px-4 py-2 text-xs lg:hidden"
        style={{ borderColor: "var(--ap-border)" }}
      >
        {NAV_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="font-medium transition hover:underline"
            style={{ color: "var(--ap-muted)" }}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
