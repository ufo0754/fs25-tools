import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} (${SITE_CONFIG.url}).`,
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-5">
      <h1 className="text-2xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Last updated: December 20, 2026
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} (&quot;we&quot;, &quot;our&quot;, or &quot;the site&quot;) respects your privacy. We do not require user accounts, logins, or personal profiles to use any calculator or guide on {SITE_CONFIG.url}.
      </p>

      <h2 className="text-lg font-semibold">1. Local Browser Storage</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        We store your light/dark theme preference locally in your browser via <code>localStorage</code> (key: <code>{SITE_CONFIG.themeKey}</code>). This preference never leaves your device.
      </p>

      <h2 className="text-lg font-semibold">2. Analytics &amp; Advertising</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        We may use privacy-conscious aggregate web analytics (such as Google Analytics or Microsoft Clarity) and third-party advertising networks (such as Google AdSense) to keep the site free. Third-party vendors may use cookies or similar technologies to serve ads based on your prior visits to this or other websites. You can opt out of personalized advertising via your browser settings or Google Ads Settings.
      </p>

      <h2 className="text-lg font-semibold">3. Contact Information</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        If you email us at{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="underline underline-offset-2">
          {SITE_CONFIG.email}
        </a>
        , we use your message solely to respond to your inquiry or correct data on the site. We never sell or rent email addresses.
      </p>
    </div>
  );
}
