import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-5">
      <h1 className="text-2xl font-bold tracking-tight">Terms of Use</h1>
      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Last updated: December 20, 2026
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        By accessing {SITE_CONFIG.name} ({SITE_CONFIG.url}), you agree to the following terms.
      </p>

      <h2 className="text-lg font-semibold">1. Unofficial Fan Reference</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is an unofficial fan-made companion tool and database for Farming Simulator 25. We are not affiliated with, sponsored by, or endorsed by GIANTS Software. All game titles, crop names, and trademarks belong to their respective owners.
      </p>

      <h2 className="text-lg font-semibold">2. Accuracy &amp; Disclaimer</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        All calculators and guides are provided &quot;as is&quot; for informational and entertainment purposes. In-game economy values may change across patches, custom maps, and mods.
      </p>

      <h2 className="text-lg font-semibold">3. External Links</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        This site links to official external websites such as Steam and the Official Farming Simulator ModHub. We are not responsible for the content or privacy practices of external sites.
      </p>
    </div>
  );
}
