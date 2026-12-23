import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { SITE_CONFIG } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-C4BQ1CVDE9";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: SITE_CONFIG.fullName, template: `%s | ${SITE_CONFIG.name}` },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
  },
  verification: {
    google: "scyoq9FIi3wIGU-ceL4hVlcKrRcOlTlGSvMxVacUCz8",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('fs25_theme');var h=new Date().getHours();var t=(s==='light'||s==='dark')?s:(h>=6&&h<18?'light':'dark');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
              }}
            />
          </>
        )}
        {SITE_CONFIG.clarityProjectId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SITE_CONFIG.clarityProjectId}");`,
            }}
          />
        )}
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": SITE_CONFIG.url + "/#website",
                  url: SITE_CONFIG.url + "/",
                  name: SITE_CONFIG.name,
                  description: SITE_CONFIG.description,
                  inLanguage: "en",
                  publisher: { "@id": SITE_CONFIG.url + "/#organization" },
                },
                {
                  "@type": "Organization",
                  "@id": SITE_CONFIG.url + "/#organization",
                  name: SITE_CONFIG.name,
                  url: SITE_CONFIG.url + "/",
                  email: SITE_CONFIG.email,
                  ...(SITE_CONFIG.sameAs.length > 0 ? { sameAs: [...SITE_CONFIG.sameAs] } : {}),
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
