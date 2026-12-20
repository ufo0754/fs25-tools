import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { guides, reviewedOn } from "@/lib/guides";

export function GuideContext({ path }: { path: keyof typeof guides }) {
  const { label, answer, sources } = guides[path];
  const home = SITE_CONFIG.url + "/";
  const url = new URL(path, home).href;
  const game = {
    "@type": "VideoGame",
    name: SITE_CONFIG.gameName,
    sameAs: "https://store.steampowered.com/app/" + SITE_CONFIG.steamAppId + "/",
  };
  const trail =
    path === "/"
      ? undefined
      : {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE_CONFIG.name, item: home },
            { "@type": "ListItem", position: 2, name: label, item: url },
          ],
        };
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#page",
    url,
    name: `${SITE_CONFIG.gameName} — ${label}`,
    description: answer,
    isPartOf: { "@id": home + "#website" },
    publisher: { "@id": home + "#organization" },
    about: game,
    inLanguage: "en",
    lastReviewed: reviewedOn,
    citation: sources.map(([, href]) => href),
    breadcrumb: trail,
    mainEntity: path === "/" ? { "@id": home + "#tool" } : undefined,
  };

  return (
    <section
      aria-label="Guide summary and sources"
      className="space-y-2 rounded-2xl border p-4 text-sm leading-relaxed"
      style={{
        backgroundColor: "var(--ap-surface)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-muted)",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      {trail && (
        <nav aria-label="Breadcrumb" className="text-xs">
          <Link className="underline underline-offset-2" href="/">
            {SITE_CONFIG.name}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" style={{ color: "var(--ap-text)" }}>
            {label}
          </span>
        </nav>
      )}
      <p style={{ color: "var(--ap-text)" }}>{answer}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <span className="font-medium" style={{ color: "var(--ap-accent)" }}>
          Official Sources:
        </span>
        {sources.map(([name, href]) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80"
          >
            {name}
          </a>
        ))}
        <span>
          Reviewed <time dateTime={reviewedOn}>{reviewedOn}</time>
        </span>
      </div>
    </section>
  );
}
