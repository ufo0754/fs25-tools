import { Mail } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/contact", {
  title: `Contact ${SITE_CONFIG.name}`,
  description: `Contact ${SITE_CONFIG.name} to report an economy data discrepancy, suggest an FS25 calculator feature, or ask a question.`,
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-5">
      <h1 className="text-2xl font-bold tracking-tight">Contact {SITE_CONFIG.name}</h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Found a crop price range, planting window, or greenhouse ratio that changed after a Farming Simulator 25 update? Let us know and we will review and update the calculator.
      </p>

      <div
        className="rounded-2xl border p-5 space-y-3"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Mail className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
          <span>Direct Email</span>
        </div>
        <p className="text-sm">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            {SITE_CONFIG.email}
          </a>
        </p>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          When reporting a data discrepancy, please include the page URL, your difficulty setting (Easy / Normal / Hard), map name, and whether any economy mods were active.
        </p>
      </div>
    </div>
  );
}
