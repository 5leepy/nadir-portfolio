export type Locale = "id" | "en";

export type RichSegment = string | { anchor: string };

export type LocalizedText = Record<Locale, string>;

export type LocalizedRichText = Record<Locale, readonly RichSegment[]>;

export type CaseStudySlug =
  | "thinkbox"
  | "antricas"
  | "papafadhel"
  | "muara"
  | "printing-ops"
  | "field-tinkering";

export interface CaseStudyMetric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: LocalizedText;
}

export interface CaseStudy {
  slug: CaseStudySlug;
  index: string;
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedRichText;
  stackAnchors: readonly string[];
  metrics: readonly CaseStudyMetric[];
  problem: LocalizedRichText;
  constraints: readonly LocalizedRichText[];
  workflow: readonly LocalizedRichText[];
  outcome: LocalizedRichText;
  humanVsAi: {
    human: LocalizedText;
    ai: LocalizedText;
  };
  contextNote: {
    label: LocalizedText;
    body: LocalizedRichText;
  };
  diagramKey: CaseStudySlug;
  liveUrl?: string;
  repoUrl?: string;
}

export interface TrajectoryStep {
  period: string;
  role: LocalizedText;
  org: string;
  aiTakeaway: LocalizedText;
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
    contextMode: LocalizedText;
    contextModeShort: LocalizedText;
    contextModeHint: LocalizedText;
    railSections: readonly {
      id: "who-am-i" | "ai-craft" | "work" | "ecosystem";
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
    contextNote: {
      label: LocalizedText;
      body: LocalizedRichText;
    };
  };
  whoAmI: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedRichText;
    steps: readonly {
      num: string;
      title: LocalizedText;
      body: LocalizedRichText;
    }[];
    trajectoryLabel: LocalizedText;
    trajectoryAiLabel: LocalizedText;
    trajectory: readonly TrajectoryStep[];
    certificationsLabel: LocalizedText;
    certifications: readonly CertificationItem[];
    aiEyebrow: LocalizedText;
    aiTitle: LocalizedText;
    aiTabsLabel: LocalizedText;
    aiTabs: readonly AiTabItem[];
    reflectionLabel: LocalizedText;
    reflection: LocalizedRichText;
    contextNote: {
      label: LocalizedText;
      body: LocalizedRichText;
    };
  };
  work: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    intro: LocalizedRichText;
    humanLabel: LocalizedText;
    aiRoleLabel: LocalizedText;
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
      humanVsAi: LocalizedText;
      liveLink: LocalizedText;
      repoLink: LocalizedText;
      close: LocalizedText;
    };
    contextNote: {
      label: LocalizedText;
      body: LocalizedRichText;
    };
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
    contextNote: {
      label: LocalizedText;
      body: LocalizedRichText;
    };
  };
}
