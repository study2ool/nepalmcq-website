import { NEURO_CARDIO_RESP_PARTS } from "./organsNeuroCardioResp";
import { DIGESTIVE_URINARY_PARTS } from "./organsDigestiveUrinary";
import { ENDOCRINE_SENSORY_MSK_REPRO_PARTS } from "./organsEndocrineSensoryMSKRepro";
import { ADDITIONAL_HUMAN_PARTS } from "./organsAdditionalSystems";
import type { HumanBodyPart } from "./types";

export {
  BODY_SYSTEMS,
  type BodySystem,
  type HumanBodyPart,
  type OrganSubPart,
  type OrganTypeItem,
} from "./types";

const RAW_PARTS: HumanBodyPart[] = [
  ...NEURO_CARDIO_RESP_PARTS,
  ...DIGESTIVE_URINARY_PARTS,
  ...ENDOCRINE_SENSORY_MSK_REPRO_PARTS,
  ...ADDITIONAL_HUMAN_PARTS,
];

/**
 * Curated anatomical & physiological display order:
 * 1. Control & Senses (Brain, Spinal Cord, Eyes, Ears, Nose)
 * 2. Vital Circulation & Respiration (Heart, Blood & Vessels, Lungs)
 * 3. Digestive Tract & Accessory Organs (Mouth/Teeth/Tongue → Stomach → Liver → Gallbladder → Pancreas → Intestines)
 * 4. Urinary Filtration & Storage (Kidneys → Urinary Bladder)
 * 5. Endocrine & Immune Regulation (Pituitary → Thyroid → Adrenals → Spleen → Lymphatic/Thymus)
 * 6. Outer Barrier, Frame & Movement (Skin → Skeleton → Muscles)
 * 7. Reproduction (Male → Female)
 */
const DISPLAY_ORDER: string[] = [
  // Nervous
  "brain",
  "spinal-cord",
  // Sensory
  "eyes",
  "ears",
  "nose",
  // Cardiovascular
  "heart",
  "blood-vessels",
  // Respiratory
  "lungs",
  // Digestive (top-to-bottom tract order)
  "mouth-teeth-tongue",
  "stomach",
  "liver",
  "gallbladder",
  "pancreas",
  "intestines",
  // Urinary
  "kidneys",
  "urinary-bladder",
  // Endocrine & Immune
  "pituitary-gland",
  "thyroid",
  "adrenal-glands",
  "spleen",
  "lymphatic-system",
  // Musculoskeletal & Integumentary
  "skin",
  "skeleton",
  "muscles",
  // Reproductive
  "male-reproductive-system",
  "female-reproductive-system",
];

const ORDER_INDEX = new Map(DISPLAY_ORDER.map((id, index) => [id, index]));

export const HUMAN_BODY_PARTS: HumanBodyPart[] = [...RAW_PARTS].sort((a, b) => {
  const indexA = ORDER_INDEX.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const indexB = ORDER_INDEX.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  return indexA - indexB;
});
