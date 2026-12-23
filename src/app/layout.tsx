import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Toaster } from "sonner";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { BlueprintScanLine } from "@/components/blueprint-scan-line";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Nadir Nahdi — IT Systems, Automation & AI-Native Builder",
    template: "%s | Nadir Nahdi",
  },
  description:
    "Nadir Nahdi (5leepy) — IT Systems, Automation & AI-Native Builder based in Surabaya, Indonesia. Practical workflows, self-hosted homelab, and real-world software.",
  authors: [{ name: SITE_CONFIG.authorName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.authorName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-context-mode="off"
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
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
      </body>
    </html>
  );
}
