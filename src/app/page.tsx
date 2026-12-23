import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_CONFIG } from "@/lib/site-config";
import { SITE_COPY } from "@/content/copy";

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
  },
  twitter: {
    card: "summary_large_image",
    title: "Nadir Nahdi — IT Systems, Web & Automation Builder",
    description:
      "Beresin masalah operasional nyata—dari IT infra & web app, sampai automation.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}#website`,
      url: SITE_CONFIG.siteUrl,
      name: `${SITE_CONFIG.authorName} — Portfolio`,
      inLanguage: ["id-ID", "en-US"],
      publisher: { "@id": `${SITE_CONFIG.siteUrl}#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_CONFIG.siteUrl}#profilepage`,
      url: SITE_CONFIG.siteUrl,
      name: "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)",
      inLanguage: "id-ID",
      isPartOf: { "@id": `${SITE_CONFIG.siteUrl}#website` },
      mainEntity: { "@id": `${SITE_CONFIG.siteUrl}#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}#person`,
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
      knowsAbout: [
        "IT Infrastructure",
        "Ubiquiti UniFi",
        "Hikvision CCTV",
        "Linux",
        "Docker",
        "Next.js",
        "TypeScript",
        "n8n Automation",
        "AI Workflows",
      ],
      hasCredential: SITE_COPY.whoAmI.certifications.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.name,
        recognizedBy: {
          "@type": "Organization",
          name: cert.issuer,
        },
      })),
      sameAs: [
        SITE_CONFIG.githubUrl,
        SITE_CONFIG.linkedinUrl,
        SITE_CONFIG.linksUrl,
        SITE_CONFIG.logbookUrl,
        SITE_CONFIG.agencyUrl,
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioPage locale="id" />
    </>
  );
}
