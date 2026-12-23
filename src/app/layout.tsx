import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Toaster } from "sonner";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { BlueprintScanLine } from "@/components/blueprint-scan-line";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Nadir Nahdi — IT Systems, Web & Automation Builder",
    template: "%s | Nadir Nahdi",
  },
  description:
    "Nadir Nahdi (5leepy) — IT Systems, Web & Automation Builder based in Surabaya, Indonesia. IT infrastructure, web apps, and practical workflows.",
  authors: [{ name: SITE_CONFIG.authorName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.authorName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-context-mode="off">
      <body className="min-h-screen antialiased selection:bg-terracotta/15">
        <ContextModeProvider>
          <BlueprintScanLine />
          {children}
        </ContextModeProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#161614",
              color: "#FAF9F6",
              border: "1px solid #2E2D29",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
            },
          }}
        />
        <Analytics />
        <SpeedInsights />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
