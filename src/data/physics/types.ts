export type PhysicsDomain =
  | "Mechanics"
  | "Heat & Thermodynamics"
  | "Waves & Optics"
  | "Electricity & Magnetism"
  | "Modern & Nuclear"
  | "Semiconductors & Logic";

export type PhysicsGradeLevel = "Class 11" | "Class 12" | "Class 11 & 12";

export interface PhysicsClassification {
  name: string;
  description: string;
}

export interface PhysicsSubConcept {
  name: string;
  formula?: string;
  explanation: string;
  examNote?: string;
}

export interface PhysicsMetric {
  label: string;
  value: string;
}

export interface PhysicsFormulaReference {
  coreEquations: string;
  siUnitsAndDimensions: string;
  realWorldApplications: string;
}

export interface PhysicsTopic {
  id: string;
  name: string;
  domain: PhysicsDomain;
  gradeLevel: PhysicsGradeLevel;
  subtitle: string;
  image: string;
  /** Physical definition & theoretical foundation */
  whatIsIt: string;
  /** Scope, physical setting & prerequisite math/models */
  whereApplied: string;
  /** Core scientific purpose — what phenomena it explains or predicts */
  purpose: string;
  /** Constants, key formulas, limits & benchmark figures */
  keyMetrics: PhysicsMetric[];
  /** Step-by-step physical mechanism or derivation flow */
  howItWorks: string[];
  /** Categories, regimes, or sub-types */
  types: PhysicsClassification[];
  /** Concise summary overview */
  overview: string;
  /** Core laws & conservation principles */
  keyPrinciples: string[];
  /** Detailed concepts, derivations & formulas */
  concepts: PhysicsSubConcept[];
  /** Equations, SI units/dimensions & experimental/real-world applications */
  equationsAndUnits: PhysicsFormulaReference;
  /** Sign conventions, vector directions & dimensional insights */
  dimensionalAndVectorNotes: string;
  /** Common exam traps, sign mistakes & conceptual pitfalls */
  commonMistakes: string[];
  /** High-yield NEB / IOE / CEE revision facts */
  quickFacts: string[];
}

export const PHYSICS_DOMAINS: Array<"All" | PhysicsDomain> = [
  "All",
  "Mechanics",
  "Heat & Thermodynamics",
  "Waves & Optics",
  "Electricity & Magnetism",
  "Modern & Nuclear",
  "Semiconductors & Logic",
];
