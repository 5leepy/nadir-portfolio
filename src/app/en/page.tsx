import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title:
    "Nadir Nahdi — IT Systems, Automation & AI-Native Builder | Surabaya (EN)",
  description:
    "Personal portfolio of Nadir Nahdi (5leepy) in Surabaya, Indonesia — IT systems, 24/7 Docker homelab, operational software, and pragmatic AI workflows.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/en`,
    languages: {
      id: SITE_CONFIG.siteUrl,
      en: `${SITE_CONFIG.siteUrl}/en`,
      "x-default": SITE_CONFIG.siteUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: `${SITE_CONFIG.siteUrl}/en`,
    siteName: SITE_CONFIG.authorName,
    title: "Nadir Nahdi — IT Systems, Automation & AI-Native Builder (Surabaya)",
    description:
      "Building systems that actually get used—from field friction and a 24/7 homelab to pragmatic AI workflows.",
    images: [
      {
        url: SITE_CONFIG.portraitPath,
        width: 1200,
        height: 1600,
        alt: "Nadir Nahdi — Surabaya, Indonesia",
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.authorName,
  alternateName: SITE_CONFIG.githubHandle,
  jobTitle: "IT Systems, Automation & AI-Native Builder",
  url: `${SITE_CONFIG.siteUrl}/en`,
  image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.avatarPath}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surabaya",
    addressCountry: "ID",
  },
  sameAs: [
    SITE_CONFIG.githubUrl,
    SITE_CONFIG.linkedinUrl,
    SITE_CONFIG.linksUrl,
    SITE_CONFIG.logbookUrl,
    SITE_CONFIG.agencyUrl,
  ],
};

export default function EnglishHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioPage locale="en" />
    </>
  );
}
