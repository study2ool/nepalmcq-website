export type CsDomain =
  | "Architecture & Logic"
  | "Operating Systems & Web"
  | "Database & Networking"
  | "C Programming & Pointers"
  | "OOP & Software Engineering"
  | "AI, Cloud & Cyber Law";

export const CS_DOMAINS: Array<"All" | CsDomain> = [
  "All",
  "Architecture & Logic",
  "Operating Systems & Web",
  "Database & Networking",
  "C Programming & Pointers",
  "OOP & Software Engineering",
  "AI, Cloud & Cyber Law",
];

export type CsGradeLevel = "Class 11" | "Class 12" | "Class 11 & 12";

export interface CsClassification {
  name: string;
  syntax?: string;
  description: string;
}

export interface CsSubConcept {
  name: string;
  formula?: string;
  explanation: string;
  examNote?: string;
}

export interface CsMetric {
  label: string;
  value: string;
}

export interface CsSyntaxSummary {
  coreSyntaxAndFormulas: string;
  complexityAndProtocols: string;
  realWorldApplications: string;
}

export interface CsTopic {
  id: string;
  name: string;
  domain: CsDomain;
  gradeLevel: CsGradeLevel;
  subtitle: string;
  heroSyntax?: string;
  image?: string;
  whatIsIt: string;
  whereApplied: string;
  purpose: string;
  keyMetrics: CsMetric[];
  howItWorks: string[];
  types: CsClassification[];
  overview: string;
  keyPrinciples: string[];
  concepts: CsSubConcept[];
  syntaxAndProtocols: CsSyntaxSummary;
  architectureAndEdgeNotes: string;
  commonMistakes: string[];
  quickFacts: string[];
}
