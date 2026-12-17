import "@/lib/env";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../styles/globals.css";
import { Header } from "@/components/features/Header";
import { Footer } from "@/components/features/Footer";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { CookieConsentBanner } from "@/components/features/CookieConsentBanner";
import { InstallPrompt } from "@/components/features/InstallPrompt";
import { WelcomeModal } from "@/components/features/WelcomeModal";
import { COLOR_VISION_INIT_SCRIPT } from "@/lib/colorVision";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Microsoft Clarity (heatmaps + session recordings). Consent is handled by
// CookieConsentBanner via Clarity's Consent API v2 — Clarity sets no cookies
// for UK/EEA visitors until analytics consent is granted there.
const CLARITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "zukb5c6xs3";
const CLARITY_INIT_SCRIPT = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`;

const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://budgetuk.io";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "BudgetUK — Budget-Friendly London Guide",
    template: "%s | BudgetUK",
  },
  description:
    "Explore, map and save the best budget-friendly places across London. Community-curated spots for food, coffee, workspaces, entertainment and more.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "BudgetUK",
    locale: "en_GB",
    title: "BudgetUK — Budget-Friendly London Guide",
    description:
      "Explore, map and save the best budget-friendly places across London.",
    url: BASE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "BudgetUK — Budget-Friendly London Guide",
    description:
      "Explore, map and save the best budget-friendly places across London.",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      data-vision="default"
      // The init script below may change data-vision before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_VISION_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CLARITY_INIT_SCRIPT }} />
      </head>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      <body className="min-h-full flex flex-col bg-[#f7f4ed]">
        <AuthProvider>
          <Header />
          <main className="flex-1 w-full pt-[72px]">
            {children}
          </main>
          <Footer />
          <CookieConsentBanner />
          <InstallPrompt />
          <WelcomeModal />
        </AuthProvider>
      </body>
    </html>
  );
}
