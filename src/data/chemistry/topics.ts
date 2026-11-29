import { PHYSICAL_CHEMISTRY_TOPICS } from "./topicsPhysical";
import { INORGANIC_CHEMISTRY_TOPICS } from "./topicsInorganic";
import { ORGANIC_APPLIED_CHEMISTRY_TOPICS } from "./topicsOrganicApplied";
import { EXTENDED_NEB_CHEMISTRY_TOPICS } from "./topicsExtendedNeb";
import type { ChemistryTopic } from "./types";

export {
  CHEMISTRY_DOMAINS,
  type ChemistryDomain,
  type ChemistryGradeLevel,
  type ChemistryClassification,
  type ChemistrySubConcept,
  type ChemistryMetric,
  type ChemistryEquationSummary,
  type ChemistryTopic,
} from "./types";

const RAW_TOPICS: ChemistryTopic[] = [
  ...PHYSICAL_CHEMISTRY_TOPICS,
  ...INORGANIC_CHEMISTRY_TOPICS,
  ...ORGANIC_APPLIED_CHEMISTRY_TOPICS,
  ...EXTENDED_NEB_CHEMISTRY_TOPICS,
];

const DISPLAY_ORDER: string[] = [
  // Physical Chemistry (Class 11 -> Class 12 progression)
  "stoichiometry-mole-redox",
  "atomic-structure-quantum",
  "chemical-bonding-vsepr-mot",
  "states-of-matter-solid-state",
  "chemical-thermodynamics-hess",
  "chemical-ionic-equilibrium",
  "volumetric-analysis-titrations",
  "volumetric-solutions-colligative",
  "electrochemistry-kinetics",
  "chemical-kinetics-catalysis",
  "surface-chemistry-colloids",
  "nuclear-chemistry-radioactivity",
  // Inorganic Chemistry
  "periodic-table-periodicity",
  "hydrogen-s-block-alkali",
  "oxygen-ozone-water-chemistry",
  "boron-carbon-silicon-pblock",
  "p-block-halogens-nonmetals",
  "metallurgy-extraction-metals",
  "heavy-metals-hg-ag-compounds",
  "transition-coordination-chemistry",
  "qualitative-environmental-chemistry",
  // Organic Chemistry
  "goc-iupac-isomerism",
  "hydrocarbons-alkane-alkene-alkyne",
  "aromatic-benzene-electrophilic",
  "haloalkanes-haloarenes",
  "alcohols-phenols-ethers",
  "aldehydes-ketones-carboxylic",
  "carboxylic-acids-derivatives",
  "amines-nitro-diazonium",
  // Applied & Biomolecules
  "biomolecules-polymers-applied",
  "polymers-plastics-rubbers",
  "industrial-drugs-cement-paper",
];

const ORDER_INDEX = new Map(DISPLAY_ORDER.map((id, idx) => [id, idx]));

export const CHEMISTRY_TOPICS: ChemistryTopic[] = [...RAW_TOPICS].sort((a, b) => {
  const indexA = ORDER_INDEX.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const indexB = ORDER_INDEX.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  return indexA - indexB;
});
