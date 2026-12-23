import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_CONFIG } from "@/lib/site-config";
import { SITE_COPY } from "@/content/copy";

export const metadata: Metadata = {
  title: {
    absolute: "Nadir Nahdi — IT Systems, Web & Automation Builder (EN)",
  },
  description:
    "Personal portfolio of Nadir Nahdi (5leepy) in Surabaya, Indonesia — IT infrastructure, Ubiquiti/CCTV, web apps, and practical operational automation.",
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
    title: "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)",
    description:
      "Solving real operational problems—across IT infra, web apps, and practical automation.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nadir Nahdi — IT Systems, Web & Automation Builder (Surabaya)",
    description:
      "Solving real operational problems—across IT infra, web apps, and practical automation.",
    images: ["/opengraph-image"],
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
      "@id": `${SITE_CONFIG.siteUrl}/en#profilepage`,
      url: `${SITE_CONFIG.siteUrl}/en`,
      name: "Nadir Nahdi — IT Systems, Web & Automation Builder | Surabaya (EN)",
      inLanguage: "en-US",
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

export default function EnglishHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioPage locale="en" />
    </>
  );
}
