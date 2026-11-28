import { MECHANICS_THERMO_TOPICS } from "./topicsMechanicsThermo";
import { OPTICS_EM_TOPICS } from "./topicsOpticsEM";
import { MODERN_SEMI_TOPICS } from "./topicsModernSemi";
import { EXTENDED_NEB_TOPICS } from "./topicsExtendedNeb";
import type { PhysicsTopic } from "./types";

export {
  PHYSICS_DOMAINS,
  type PhysicsDomain,
  type PhysicsGradeLevel,
  type PhysicsClassification,
  type PhysicsSubConcept,
  type PhysicsMetric,
  type PhysicsFormulaReference,
  type PhysicsTopic,
} from "./types";

const RAW_TOPICS: PhysicsTopic[] = [
  ...MECHANICS_THERMO_TOPICS,
  ...OPTICS_EM_TOPICS,
  ...MODERN_SEMI_TOPICS,
  ...EXTENDED_NEB_TOPICS,
];

const DISPLAY_ORDER: string[] = [
  // Mechanics
  "units-dimensions-errors",
  "kinematics-projectile",
  "laws-of-motion-friction",
  "work-energy-power",
  "rotational-gravitation",
  "elasticity-fluid-mechanics",
  // Heat & Thermodynamics
  "heat-calorimetry-kinetic-theory",
  "hygrometry-heat-transfer",
  "thermodynamic-laws-carnot",
  // Waves & Optics
  "shm-wave-motion-sound",
  "waves-strings-pipes-acoustics",
  "geometrical-ray-optics",
  "wave-optics-interference",
  // Electricity & Magnetism
  "electrostatics-capacitance",
  "current-dc-circuits",
  "magnetism-electromagnetic-induction",
  "geomagnetism-magnetic-materials",
  "alternating-current-lcr",
  "electromagnetic-waves-maxwell",
  // Modern & Nuclear
  "quantum-photoelectric-xray",
  "atomic-nuclear-physics",
  "particle-astrophysics-recent-trends",
  // Semiconductors & Logic
  "semiconductors-diodes-transistors",
  "digital-logic-communications",
];

const ORDER_INDEX = new Map(DISPLAY_ORDER.map((id, idx) => [id, idx]));

export const PHYSICS_TOPICS: PhysicsTopic[] = [...RAW_TOPICS].sort((a, b) => {
  const indexA = ORDER_INDEX.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const indexB = ORDER_INDEX.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  return indexA - indexB;
});
