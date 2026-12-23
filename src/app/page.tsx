import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)",
  description:
    "Portfolio pribadi Nadir Nahdi (5leepy) di Surabaya — infrastruktur IT, jaringan/CCTV, web app, dan otomasi operasional yang benar-benar kepakai.",
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
    languages: {
      id: SITE_CONFIG.siteUrl,
      en: `${SITE_CONFIG.siteUrl}/en`,
      "x-default": SITE_CONFIG.siteUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.authorName,
    title: "Nadir Nahdi — IT Systems, Web & Automation Builder",
    description:
      "Beresin masalah operasional nyata—dari IT infra & web app, sampai automation.",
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
  jobTitle: "IT Systems, Web & Automation Builder",
  url: SITE_CONFIG.siteUrl,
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioPage locale="id" />
    </>
  );
}
