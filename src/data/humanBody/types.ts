export type BodySystem =
  | "Nervous"
  | "Cardiovascular"
  | "Respiratory"
  | "Digestive"
  | "Urinary"
  | "Endocrine & Immune"
  | "Reproductive"
  | "Sensory"
  | "Musculoskeletal & Integumentary";

export interface OrganTypeItem {
  name: string;
  description: string;
}

export interface OrganSubPart {
  name: string;
  location?: string;
  function: string;
  clinicalNote?: string;
}

export interface OrganMetric {
  label: string;
  value: string;
}

export interface OrganVascularNeural {
  arterialSupply: string;
  venousDrainage: string;
  nerveSupply: string;
}

export interface HumanBodyPart {
  id: string;
  name: string;
  system: BodySystem;
  subtitle: string;
  /**
   * Path to the image inside `public/`.
   */
  image: string;
  /** What it is — clear definition & tissue/structural identity */
  whatIsIt: string;
  /** Exact anatomical location & surrounding relations */
  location: string;
  /** Core biological purpose — why the body needs it */
  purpose: string;
  /** Quick reference measurements & normal physiological values */
  keyMetrics?: OrganMetric[];
  /** Step-by-step physiological mechanism — how it works */
  howItWorks: string[];
  /** Types, classifications, cell types, or functional subtypes */
  types: OrganTypeItem[];
  /** Concise summary overview */
  overview: string;
  /** Primary physiological functions */
  keyFunctions: string[];
  /** Detailed anatomical parts, layers & their functions */
  parts: OrganSubPart[];
  /** Arterial supply, venous drainage & autonomic/somatic innervation */
  bloodSupplyAndInnervation?: OrganVascularNeural;
  /** Microscopic tissue architecture & embryonic germ-layer origin */
  embryologyAndHistology?: string;
  /** Common disorders & clinical/exam conditions */
  clinicalConditions: string[];
  /** High-yield revision facts & numbers */
  quickFacts: string[];
}

export const BODY_SYSTEMS: Array<"All" | BodySystem> = [
  "All",
  "Nervous",
  "Sensory",
  "Cardiovascular",
  "Respiratory",
  "Digestive",
  "Urinary",
  "Endocrine & Immune",
  "Musculoskeletal & Integumentary",
  "Reproductive",
];
