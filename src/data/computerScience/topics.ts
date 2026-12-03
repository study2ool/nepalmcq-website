import { CS_CORE_TOPICS } from "./topicsCore";
import { CS_WEB_DB_NET_TOPICS } from "./topicsWebDbNet";
import { CS_PROG_OOP_AI_TOPICS } from "./topicsCProgOopAi";
import type { CsTopic } from "./types";

export {
  CS_DOMAINS,
  type CsDomain,
  type CsGradeLevel,
  type CsClassification,
  type CsSubConcept,
  type CsMetric,
  type CsSyntaxSummary,
  type CsTopic,
} from "./types";

const RAW_TOPICS: CsTopic[] = [
  ...CS_CORE_TOPICS,
  ...CS_WEB_DB_NET_TOPICS,
  ...CS_PROG_OOP_AI_TOPICS,
];

const DISPLAY_ORDER: string[] = [
  // Architecture & Logic
  "computer-generations-software-translators",
  "computer-architecture-bus",
  "number-systems-codes",
  "boolean-algebra-logic-gates",
  // Operating Systems & Web
  "operating-systems-scheduling",
  "application-packages-spreadsheet",
  "multimedia-graphics-compression",
  "web-tech-html-css",
  "web-tech-js-php",
  // Database & Networking
  "dbms-relational-normalization",
  "sql-queries-indexing",
  "networking-osi-tcpip",
  "ip-addressing-routing-security",
  // C Programming & Pointers
  "algorithms-flowcharts-logic",
  "c-basics-control-flow",
  "c-arrays-strings-functions",
  "c-structures-unions",
  "c-pointers-file-handling",
  // OOP & Software Engineering
  "oop-classes-polymorphism",
  "sdlc-software-engineering",
  // AI, Cloud & Cyber Law
  "cyber-security-cryptography-law",
  "emerging-ai-cloud-cyberlaw",
];

const ORDER_INDEX = new Map(DISPLAY_ORDER.map((id, idx) => [id, idx]));

export const CS_TOPICS: CsTopic[] = [...RAW_TOPICS].sort((a, b) => {
  const indexA = ORDER_INDEX.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const indexB = ORDER_INDEX.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  return indexA - indexB;
});
