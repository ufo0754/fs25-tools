import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

const CORE_LINKS = [
  { href: "/", label: "Profit Calculator" },
  { href: "/crop-calendar", label: "Crop Calendar" },
  { href: "/best-crops", label: "Best Crops" },
  { href: "/greenhouse-kimchi", label: "Greenhouse vs Kimchi" },
  { href: "/silage-bga", label: "Silage & BGA" },
  { href: "/livestock-profit", label: "Livestock ROI" },
  { href: "/best-maps", label: "Best Maps" },
  { href: "/mods-fixes", label: "Mods & Fixes" },
  { href: "/dlc-expansions-guide", label: "DLC & 2026 Updates" },
  { href: "/lease-vs-buy", label: "Lease vs Buy" },
];

export function Footer() {
  return (
    <footer
      className="border-t py-8 text-xs"
      style={{
        backgroundColor: "var(--ap-footer-bg)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-muted)",
      }}
    >
      <div className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              {SITE_CONFIG.name} — Farming Simulator 25 Calculator &amp; Guides
            </p>
            <p>
              Unofficial fan-made companion tool &amp; database for Farming Simulator 25. Not affiliated with or endorsed by GIANTS Software.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4 text-[11px]"
          style={{ borderColor: "var(--ap-border)" }}
        >
          <span className="font-medium" style={{ color: "var(--ap-text)" }}>Tools &amp; Guides:</span>
          {CORE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
