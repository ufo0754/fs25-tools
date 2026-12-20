import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: `About ${SITE_CONFIG.name}`,
  description: `About ${SITE_CONFIG.name} — unofficial fan-made Farming Simulator 25 crop profit calculator, 12-month calendar, and BGA/greenhouse database.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-5">
      <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        About {SITE_CONFIG.name}
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is an <strong>unofficial fan-made companion tool &amp; database for Farming Simulator 25. Not affiliated with or endorsed by GIANTS Software.</strong>
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Our mission is to give Farming Simulator 25 players on PC, PlayStation 5, and Xbox Series X|S fast, mobile-friendly calculators and plain-English economy guides without clutter or paywalls.
      </p>

      <h2 className="text-lg font-semibold pt-2">Methodology &amp; Economy Data</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        All crop yields, peak sell windows, greenhouse payouts, and BGA estimates reflect community-verified Normal-difficulty (1.0x) baseline ranges on the default Northern Hemisphere seasonal calendar, with Easy (1.6x) and Hard (0.6x) scaling toggles. Actual in-game prices fluctuate slightly by map, seasonal demand, and game updates.
      </p>

      <h2 className="text-lg font-semibold pt-2">Official Resources</h2>
      <ul className="list-disc pl-5 space-y-1.5 text-sm" style={{ color: "var(--ap-muted)" }}>
        <li>
          <a
            href={`https://store.steampowered.com/app/${SITE_CONFIG.steamAppId}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Farming Simulator 25 on Steam (App ID {SITE_CONFIG.steamAppId})
          </a>
        </li>
        <li>
          <a
            href="https://www.farming-simulator.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Official Farming Simulator Website
          </a>
        </li>
        <li>
          <a
            href="https://www.farming-simulator.com/mods.php"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Official Farming Simulator ModHub
          </a>
        </li>
      </ul>

      <p className="text-sm leading-relaxed pt-2" style={{ color: "var(--ap-muted)" }}>
        Spotted an outdated economy range or want to suggest a new tool? Reach out via our{" "}
        <Link href="/contact" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          Contact page
        </Link>.
      </p>
    </div>
  );
}
