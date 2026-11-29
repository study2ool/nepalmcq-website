export type ChemistryDomain =
  | "Physical Chemistry"
  | "Inorganic Chemistry"
  | "Organic Chemistry"
  | "Applied & Biomolecules";

export const CHEMISTRY_DOMAINS: Array<"All" | ChemistryDomain> = [
  "All",
  "Physical Chemistry",
  "Inorganic Chemistry",
  "Organic Chemistry",
  "Applied & Biomolecules",
];

export type ChemistryGradeLevel = "Class 11" | "Class 12" | "Class 11 & 12";

export interface ChemistryClassification {
  name: string;
  formula?: string;
  description: string;
}

export interface ChemistrySubConcept {
  name: string;
  formula?: string;
  explanation: string;
  examNote?: string;
}

export interface ChemistryMetric {
  label: string;
  value: string;
}

export interface ChemistryEquationSummary {
  coreEquationsAndReactions: string;
  unitsAndConditions: string;
  laboratoryAndIndustrialApplications: string;
}

export interface ChemistryTopic {
  id: string;
  name: string;
  domain: ChemistryDomain;
  gradeLevel: ChemistryGradeLevel;
  subtitle: string;
  heroFormula?: string;
  image?: string;
  whatIsIt: string;
  whereApplied: string;
  purpose: string;
  keyMetrics: ChemistryMetric[];
  howItWorks: string[];
  types: ChemistryClassification[];
  overview: string;
  keyPrinciples: string[];
  concepts: ChemistrySubConcept[];
  equationsAndUnits: ChemistryEquationSummary;
  mechanismAndConditionNotes: string;
  commonMistakes: string[];
  quickFacts: string[];
}
