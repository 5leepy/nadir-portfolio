export type Locale = "id" | "en";

export type RichSegment = string | { anchor: string };

export type LocalizedText = Record<Locale, string>;

export type LocalizedRichText = Record<Locale, readonly RichSegment[]>;

export type ProjectDomain = "infra" | "web" | "automation";

export type CaseStudySlug =
  | "thinkbox"
  | "alhijaz"
  | "field-tinkering"
  | "papafadhel"
  | "antricas"
  | "muara"
  | "printing-ops";

export interface CaseStudyMetric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: LocalizedText;
}

export interface CaseStudy {
  slug: CaseStudySlug;
  index: string;
  domains: readonly ProjectDomain[];
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedRichText;
  stackAnchors: readonly string[];
  metrics: readonly CaseStudyMetric[];
  problem: LocalizedRichText;
  constraints: readonly LocalizedRichText[];
  workflow: readonly LocalizedRichText[];
  outcome: LocalizedRichText;
  behindTheWork: {
    myRole: LocalizedText;
    tradeOff: LocalizedText;
  };
  diagramKey: CaseStudySlug;
  liveUrl?: string;
  liveLinkKind?: "demo" | "case-study";
  repoUrl?: string;
}

export interface CapabilityItem {
  id: ProjectDomain;
  title: LocalizedText;
  summary: LocalizedRichText;
  stackAnchors: readonly string[];
  fieldProof: LocalizedText;
}

export interface TrajectoryStep {
  period: string;
  role: LocalizedText;
  org: string;
  realImpact: LocalizedText;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface AiTabItem {
  id: string;
  label: LocalizedText;
  headline: LocalizedRichText;
  description: LocalizedRichText;
  leftCard: {
    badge: LocalizedText;
    title: LocalizedText;
    code: LocalizedText;
    note: LocalizedText;
  };
  rightCard: {
    badge: LocalizedText;
    title: LocalizedText;
    code: LocalizedText;
    note: LocalizedText;
  };
}

export interface SiteCopy {
  nav: {
    availability: LocalizedText;
    contextMode: LocalizedText;
    contextModeShort: LocalizedText;
    contextModeHint: LocalizedText;
    railSections: readonly {
      id: "capabilities" | "work" | "experience" | "ecosystem";
      num: string;
      label: LocalizedText;
    }[];
    linksHub: LocalizedText;
    linkedin: LocalizedText;
    paletteHint: LocalizedText;
    paletteTitle: LocalizedText;
    palettePlaceholder: LocalizedText;
    paletteEmpty: LocalizedText;
    sectionsGroup: LocalizedText;
    projectsGroup: LocalizedText;
    actionsGroup: LocalizedText;
    linksGroup: LocalizedText;
    switchLangAction: LocalizedText;
    toggleContextAction: LocalizedText;
    copyEmailAction: LocalizedText;
  };
  hero: {
    eyebrow: LocalizedText;
    headline: LocalizedRichText;
    subcopy: LocalizedRichText;
    primaryCta: LocalizedText;
    secondaryLinks: {
      agency: LocalizedText;
      logbook: LocalizedText;
      linksHub: LocalizedText;
    };
    contextHint: LocalizedRichText;
    portraitCaption: LocalizedText;
    portraitAlt: LocalizedText;
  };
  capabilities: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    proofLabel: LocalizedText;
    items: readonly CapabilityItem[];
  };
  work: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedRichText;
    filters: readonly {
      id: "all" | ProjectDomain;
      label: LocalizedText;
    }[];
    myRoleLabel: LocalizedText;
    tradeOffLabel: LocalizedText;
    openCaseStudy: LocalizedText;
    moreExperimentsLabel: LocalizedText;
    moreExperimentsLinks: readonly {
      name: string;
      desc: LocalizedText;
      url?: string;
    }[];
    viewGithub: LocalizedText;
    drawer: {
      problem: LocalizedText;
      constraints: LocalizedText;
      workflow: LocalizedText;
      outcome: LocalizedText;
      behindTheWork: LocalizedText;
      liveLink: LocalizedText;
      caseStudyLink: LocalizedText;
      repoLink: LocalizedText;
      close: LocalizedText;
    };
  };
  whoAmI: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedRichText;
    trajectoryLabel: LocalizedText;
    trajectoryImpactLabel: LocalizedText;
    trajectory: readonly TrajectoryStep[];
    certificationsLabel: LocalizedText;
    certifications: readonly CertificationItem[];
    aiEyebrow: LocalizedText;
    aiTitle: LocalizedText;
    aiTabs: readonly AiTabItem[];
    reflectionLabel: LocalizedText;
    reflection: LocalizedRichText;
  };
  ecosystem: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    agency: {
      title: LocalizedText;
      body: LocalizedRichText;
      cta: LocalizedText;
    };
    logbook: {
      title: LocalizedText;
      body: LocalizedRichText;
      cta: LocalizedText;
    };
    contact: {
      title: LocalizedText;
      body: LocalizedRichText;
      copyButton: LocalizedText;
      copiedToast: LocalizedText;
      githubCta: LocalizedText;
      linkedinCta: LocalizedText;
      linksHubCta: LocalizedText;
    };
    footerNote: LocalizedText;
  };
}
