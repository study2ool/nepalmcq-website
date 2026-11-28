import type { HumanBodyPart } from "./types";
import { HUMAN_BODY_IMAGES } from "../../assets/assetPaths";

export const DIGESTIVE_URINARY_PARTS: HumanBodyPart[] = [
  {
    id: "stomach",
    name: "Stomach",
    system: "Digestive",
    subtitle: "Acidic muscular chamber for mechanical & protein digestion",
    image: HUMAN_BODY_IMAGES.stomach,
    whatIsIt:
      "A J-shaped, thick-walled muscular organ of the gastrointestinal tract (~25 cm long) lined with folded mucosa (rugae) and millions of tubular gastric pits and glands.",
    location:
      "Left upper abdominal quadrant (epigastric and left hypochondriac regions), positioned directly beneath the diaphragm and left liver lobe between the esophagus (T11) and duodenum (L1).",
    purpose:
      "To serve as an expandable food reservoir, sterilize ingested microbes with strong HCl, mechanically churn solids into acidic semi-liquid chyme, initiate enzymatic protein breakdown, and enable vitamin B₁₂ absorption.",
    keyMetrics: [
      { label: "Empty vs. Full Volume", value: "~50 mL empty · ~1.5–2.0 L full" },
      { label: "Gastric Lumen pH", value: "pH 1.5–2.5 (fasting/active)" },
      { label: "Daily Gastric Juice", value: "~2.0–3.0 L/day" },
      { label: "Emptying Time", value: "~2–4 hours (carbs fastest, fats slowest)" },
      { label: "Smooth Muscle Layers", value: "3 layers (oblique, circular, longitudinal)" },
      { label: "Epithelial Turnover", value: "~3–5 days (rapid stem cell renewal)" },
    ],
    howItWorks: [
      "Receptive Relaxation: As swallowed food passes the lower esophageal sphincter (LES), vagal reflexes relax gastric smooth muscle and flatten mucosal rugae so volume expands ~30× with minimal pressure rise.",
      "Acid & Enzyme Secretion: Vagus (ACh), G cells (Gastrin), and ECL cells (Histamine) stimulate parietal cells to pump H⁺ via H⁺/K⁺ ATPase (creating pH 1.5–2.5) while chief cells secrete pepsinogen.",
      "Protein & Lipid Initiation: Strong HCl unfolds dietary proteins, kills bacteria, and cleaves pepsinogen → active pepsin (autocatalytic); gastric & lingual lipases digest ~10–20% of triglycerides.",
      "Mechanical Churning: Peristaltic waves along three muscle coats drive food against the closed pylorus and back (retropulsion), grinding particles <2 mm into uniform chyme.",
      "Metered Gastric Emptying: The pyloric sphincter opens briefly to release ~3 mL jets of chyme into the duodenum; duodenal fat/acid triggers CCK and secretin to slow emptying (enterogastric reflex).",
    ],
    types: [
      {
        name: "Four Anatomical Regions",
        description:
          "Cardia (guards esophageal entry), Fundus (dome storing swallowed gas/food), Body (main site of HCl & pepsinogen secretion), and Pylorus (antrum secreting gastrin + pyloric canal & sphincter).",
      },
      {
        name: "Five Gastric Gland Cell Types",
        description:
          "Surface/Mucous neck cells (protective HCO₃⁻ mucus), Parietal/Oxyntic cells (HCl & intrinsic factor), Chief/Zymogenic cells (pepsinogen & gastric lipase), ECL cells (histamine), and G cells (gastrin hormone).",
      },
      {
        name: "Three Phases of Gastric Control",
        description:
          "Cephalic (sight/smell/taste via vagus, ~30%), Gastric (distension & peptides via gastrin/local reflexes, ~60%), and Intestinal (initially excitatory, then inhibitory via enterogastric reflex, secretin, CCK & GIP).",
      },
      {
        name: "Gastric Mucosal Barrier (3 Protections)",
        description:
          "Thick bicarbonate-rich mucus gel (traps HCO₃⁻ at pH ~7 at cell surface), tight junctions between epithelial cells, and prostaglandins maintaining brisk mucosal blood flow & rapid renewal.",
      },
    ],
    overview:
      "A J-shaped, distensible muscular sac in the upper left abdomen between the esophagus and duodenum. It stores meals, churns food with acidic gastric juice into chyme, destroys pathogens, and initiates protein digestion.",
    keyFunctions: [
      "Temporarily stores meals and mechanically mixes solids into homogeneous semi-liquid chyme.",
      "Sterilizes swallowed food and activates pepsinogen using hydrochloric acid (pH 1.5–2.5).",
      "Hydrolyzes dietary proteins into shorter polypeptides via pepsin.",
      "Secretes Intrinsic Factor—the ONLY indispensable gastric product—for ileal vitamin B₁₂ absorption.",
      "Releases ghrelin ('hunger hormone') from the empty fundus to stimulate appetite.",
    ],
    parts: [
      {
        name: "Cardia, Fundus, Body & Pylorus + Curvatures",
        location: "Lesser curvature (right, lesser omentum) & Greater curvature (left, greater omentum)",
        function:
          "Cardia surrounds LES; fundus collects gas; body holds acid/pepsin glands; pyloric antrum produces gastrin and muscular pyloric sphincter meters chyme into duodenum.",
        clinicalNote:
          "Congenital hypertrophic pyloric stenosis in infants causes projectile non-bilious vomiting.",
      },
      {
        name: "Rugae & Three Smooth Muscle Coats",
        location: "Inner submucosa/mucosa & Muscularis externa",
        function:
          "Longitudinal rugae unfold to accommodate up to ~2 L of food; unique inner OBLIQUE muscle layer assists circular and longitudinal coats in multidirectional churning.",
      },
      {
        name: "Parietal (Oxyntic) Cells",
        location: "Upper/middle gastric glands in fundus and body",
        function:
          "Pump H⁺ into lumen via H⁺/K⁺ ATPase (producing 'alkaline tide' of HCO₃⁻ in venous blood) and secrete glycoprotein intrinsic factor.",
        clinicalNote:
          "Proton pump inhibitors (e.g., omeprazole) block parietal H⁺/K⁺ ATPase; autoimmune destruction causes pernicious anemia (B₁₂ deficiency).",
      },
      {
        name: "Chief (Zymogenic) Cells",
        location: "Deep base of gastric glands",
        function:
          "Secrete inactive zymogen pepsinogen (cleaved by acid <pH 5 into active pepsin) plus acid-stable gastric lipase.",
      },
      {
        name: "Mucous Cells, ECL Cells & Antral G Cells",
        location: "Gastric pits & pyloric antrum",
        function:
          "Mucous cells coat the stomach in alkaline gel; ECL cells release paracrine histamine (H₂ receptors); G cells release endocrine gastrin directly into blood when protein/distension is detected.",
        clinicalNote:
          "Helicobacter pylori secretes urease to neutralize local acid and erodes the mucus barrier, causing peptic ulcers.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "All three branches of the Celiac Trunk: Left Gastric (lesser curvature), Right Gastric (from hepatic), Left & Right Gastroepiploic (greater curvature), and Short Gastric arteries (fundus).",
      venousDrainage:
        "Left and right gastric veins and gastroepiploic veins drain into the Hepatic Portal Vein.",
      nerveSupply:
        "Parasympathetic Anterior & Posterior Vagus Nerves (CN X — stimulate motility, HCl, and gastrin); Sympathetic celiac plexus (T6–T9 — inhibits motility and constricts pylorus).",
    },
    embryologyAndHistology:
      "Develops from the distal foregut endoderm (rotates 90° clockwise around longitudinal axis, placing left vagus anteriorly and forming the greater/lesser omenta). Lined by simple columnar mucin-secreting epithelium without villi or goblet cells.",
    clinicalConditions: [
      "Peptic Ulcer Disease (Gastric & Duodenal): Mucosal erosion beyond muscularis mucosae driven by H. pylori infection (~70–90%) or NSAID prostaglandin inhibition.",
      "GERD (Gastroesophageal Reflux Disease): Incompetent LES permitting gastric acid to burn the esophageal squamous mucosa (risking Barrett's esophagus).",
      "Pernicious Anemia: Autoantibodies against parietal cells or intrinsic factor leading to megaloblastic anemia and subacute combined degeneration.",
      "Gastric Adenocarcinoma & Zollinger–Ellison Syndrome: Malignancy linked to chronic H. pylori/nitrosamines vs. gastrinoma driving refractory ulcers.",
    ],
    quickFacts: [
      "Virtually NO food molecules are absorbed in the stomach—only water, alcohol, and lipid-soluble drugs like aspirin.",
      "Intrinsic factor is the ONLY gastric secretion strictly necessary for human survival (patients survive gastrectomy with monthly B₁₂ injections).",
      "Parietal cells have three stimulatory receptors: Acetylcholine (M₃), Gastrin (CCK-B), and Histamine (H₂).",
      "Chief cells are packed with basophilic RER/zymogen granules; parietal cells have acidophilic mitochondria and intracellular canaliculi.",
      "Fasting stomach releases Ghrelin to signal hunger to the hypothalamic arcuate nucleus.",
    ],
  },
  {
    id: "liver",
    name: "Liver",
    system: "Digestive",
    subtitle: "Largest internal organ and metabolic powerhouse",
    image: HUMAN_BODY_IMAGES.liver,
    whatIsIt:
      "The largest internal organ and heaviest gland in the body (~1.4–1.6 kg), structured into ~100,000 hexagonal hepatic lobules composed of radiating plates of versatile epithelial cells called hepatocytes.",
    location:
      "Right upper quadrant (right hypochondriac and epigastric regions) tucked directly beneath the respiratory diaphragm and shielded anteriorly by the lower right rib cage.",
    purpose:
      "To act as the body's central chemical processing factory—intercepting nutrient- and toxin-laden blood from the digestive tract, stabilizing blood glucose, detoxifying ammonia and xenobiotics, manufacturing plasma proteins, and secreting bile for fat digestion.",
    keyMetrics: [
      { label: "Adult Weight", value: "~1.4–1.6 kg (~2.5% body wt)" },
      { label: "Total Blood Flow", value: "~1,450 mL/min (~25–30% CO)" },
      { label: "Dual Supply Ratio", value: "75% Portal Vein · 25% Hepatic Artery" },
      { label: "Daily Bile Production", value: "~600–1,000 mL/day (pH 7.6–8.6)" },
      { label: "Hepatic Lobules", value: "~50,000–100,000 hexagonal units" },
      { label: "Regenerative Capacity", value: "Restores mass even after 70% resection" },
    ],
    howItWorks: [
      "Dual Vascular Delivery: Nutrient-rich venous blood from gut/spleen enters via the hepatic portal vein (~75%) while oxygenated blood enters via the hepatic artery (~25%); both mix inside wide, leaky fenestrated sinusoids.",
      "Immune Filtration: Resident stellate macrophages (Kupffer cells) lining sinusoid walls phagocytose gut-derived bacteria, endotoxins, and worn-out RBCs before blood reaches systemic circulation.",
      "Metabolic Homeostasis: Hepatocytes store post-meal glucose as glycogen (glycogenesis), release glucose during fasting (glycogenolysis & gluconeogenesis), synthesize lipoproteins (VLDL/HDL), and convert toxic NH₃ into urea via the urea cycle.",
      "Plasma Protein & Hormone Processing: Hepatocytes synthesize albumin, nearly all clotting factors, thrombopoietin, angiotensinogen, and IGF-1 while conjugating bilirubin and metabolizing drugs/steroids via cytochrome P450.",
      "Bile Excretion: Hepatocytes pump bile salts, cholesterol, phospholipids, and conjugated bilirubin into microscopic bile canaliculi between cell plates → bile ductules → left/right hepatic ducts → common hepatic duct.",
    ],
    types: [
      {
        name: "Anatomical Lobes (Right, Left, Caudate, Quadrate)",
        description:
          "Anteriorly divided by the falciform ligament into Right (largest) and Left lobes; posteriorly/inferiorly includes the Caudate lobe (drains independently to IVC) and Quadrate lobe flanking the gallbladder.",
      },
      {
        name: "Four Liver Cell Types",
        description:
          "Hepatocytes (~80% mass, metabolism & bile synthesis), Sinusoidal endothelial cells (fenestrated, no basement membrane), Kupffer cells (macrophages), and Hepatic Stellate / Ito cells (store vitamin A in space of Disse; cause fibrosis when injured).",
      },
      {
        name: "Three Lobule Models (Classic, Portal & Acinus)",
        description:
          "Classic Lobule centers on central vein (blood flow); Portal Lobule centers on bile duct (bile flow); Hepatic Acinus has Zones 1 (periportal, O₂-rich), 2 (intermediate), and 3 (pericentral, most vulnerable to ischemia & toxins).",
      },
      {
        name: "Bile Composition",
        description:
          "Water, Bile salts (cholic/chenodeoxycholic conjugated with glycine/taurine—reused via enterohepatic circulation), Bilirubin diglucuronide (waste pigment), Lecithin, Cholesterol, and HCO₃⁻ (NO enzymes!).",
      },
    ],
    overview:
      "Located in the right upper quadrant beneath the diaphragm, the liver receives dual blood flow via the hepatic portal vein and hepatic artery. It performs over 500 metabolic, detoxifying, synthetic, storage, and bile-producing functions.",
    keyFunctions: [
      "Synthesizes and secretes bile salts (~95% recycled via ileal enterohepatic circulation) to emulsify dietary lipids.",
      "Regulates blood glucose via glycogenesis, glycogenolysis, and gluconeogenesis (Cori & Cahill cycles).",
      "Detoxifies ammonia to urea (urea cycle) and metabolizes alcohol, drugs, and hormones (Phase I/II enzymes).",
      "Synthesizes albumin (main plasma oncotic protein), clotting factors (fibrinogen, prothrombin, V, VII, IX, X), and acute-phase proteins.",
      "Stores glycogen (~100 g), iron (ferritin), copper, and fat-soluble vitamins A, D, E, K plus vitamin B₁₂.",
      "Activates vitamin D₃ (25-hydroxylation) and produces angiotensinogen and IGF-1.",
    ],
    parts: [
      {
        name: "Right, Left, Caudate & Quadrate Lobes + Ligaments",
        location: "Beneath diaphragm, anchored by falciform, coronary & triangular ligaments",
        function:
          "Round ligament (ligamentum teres) in the free edge of falciform ligament is the obliterated fetal umbilical vein; ligamentum venosum is the obliterated ductus venosus.",
      },
      {
        name: "Porta Hepatis (Liver Hilum)",
        location: "Inferior transverse fissure",
        function:
          "Gateway where the Portal Vein and Hepatic Artery enter and the Common Hepatic Duct and lymphatics exit.",
      },
      {
        name: "Portal Triad (Hepatic Arteriole, Portal Venule, Bile Ductule)",
        location: "Six corners of every classic hexagonal lobule",
        function:
          "Delivers arterial + portal blood inward toward the central vein while draining bile outward in the opposite direction.",
        clinicalNote:
          "Portal hypertension backs blood into esophageal, umbilical, and rectal portosystemic anastomoses (varices, caput medusae, hemorrhoids).",
      },
      {
        name: "Hepatic Sinusoids, Space of Disse & Kupffer Cells",
        location: "Between single-cell-thick hepatocyte cords",
        function:
          "Fenestrated endothelium lets plasma bathe hepatocyte microvilli in the perisinusoidal space (of Disse), while Kupffer macrophages engulf pathogens and aged erythrocytes.",
        clinicalNote:
          "Activation of Ito (stellate) cells in the Space of Disse deposits collagen scar tissue, causing cirrhosis.",
      },
      {
        name: "Bile Canaliculi & Hepatic Ducts",
        location: "Grooves between adjacent hepatocytes → Porta hepatis",
        function:
          "Collect newly secreted bile and channel it into the right and left hepatic ducts → common hepatic duct.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Proper Hepatic Artery (~25% of blood flow, ~50% of O₂ supply, branching from celiac trunk) + Hepatic Portal Vein (~75% of blood flow, ~50% of O₂ supply, carrying GI/splenic venous blood).",
      venousDrainage:
        "Central veins → sublobular veins → Right, Middle, and Left Hepatic Veins emptying directly into the Inferior Vena Cava (IVC).",
      nerveSupply:
        "Hepatic Plexus (sympathetic celiac fibers + parasympathetic vagus CN X) travels with portal triad; Glisson's capsule stretches trigger sharp RUQ pain via phrenic sensory fibers (C3–C5).",
    },
    embryologyAndHistology:
      "Hepatocytes and biliary epithelium arise from the foregut endodermal hepatic diverticulum (week 4), while Kupffer cells, sinusoidal endothelium, and Glisson's fibrous capsule arise from splanchnic mesoderm / septum transversum. Serves as the primary hematopoietic organ during fetal months 2–6.",
    clinicalConditions: [
      "Hepatitis (A, B, C, D, E): Hepatocellular necrosis causing fatigue, RUQ tenderness, jaundice, and spiked AST/ALT transaminases.",
      "Cirrhosis & Portal Hypertension: Fibrotic regenerative nodules compressing sinusoids, causing ascites, splenomegaly, esophageal varices, and hepatic encephalopathy (high NH₃).",
      "Jaundice (Pre-hepatic, Hepatic, Post-hepatic): Yellow sclera/skin when serum bilirubin >2.5 mg/dL (unconjugated vs. conjugated).",
      "MASLD / Fatty Liver Disease: Triglyceride accumulation in hepatocytes linked to metabolic syndrome or chronic alcohol use.",
    ],
    quickFacts: [
      "Liver is the ONLY internal visceral organ capable of complete compensatory regeneration (from as little as ~25–30% tissue).",
      "Blood flows INWARD (portal triad → central vein), whereas bile flows OUTWARD (hepatocyte canaliculi → portal triad bile ductule).",
      "Kupffer cells are the body's largest population of fixed tissue macrophages.",
      "Bile salts emulsify fats purely by physical detergent action—they contain ZERO digestive enzymes.",
      "Acinar Zone 3 (around central vein) suffers first during shock (ischemic hepatitis) and acetaminophen/alcohol toxicity.",
    ],
  },
  {
    id: "gallbladder",
    name: "Gallbladder",
    system: "Digestive",
    subtitle: "Muscular sac for storing and concentrating bile",
    image: HUMAN_BODY_IMAGES.gallbladder,
    whatIsIt:
      "A pear-shaped, thin-walled green fibromuscular pouch (~7–10 cm long) lined by tall simple columnar epithelium bearing microvilli and lacking a submucosa or muscularis mucosae.",
    location:
      "Nestled in the cystic fossa on the inferior (visceral) surface of the right lobe of the liver, right upper quadrant, with its rounded fundus touching the anterior abdominal wall near the right 9th costal cartilage.",
    purpose:
      "To act as a between-meal reservoir that shrinks liver bile volume 5–20 fold through active ion and water absorption, and then rapidly ejects potent concentrated bile into the duodenum whenever dietary fat arrives.",
    keyMetrics: [
      { label: "Dimensions / Capacity", value: "~7–10 cm long · 30–50 mL" },
      { label: "Bile Concentration Factor", value: "5–10× (up to 20×) concentrated" },
      { label: "Gallbladder Bile pH", value: "~7.0–7.6 (more concentrated & acidic)" },
      { label: "Primary Stimulus Hormone", value: "Cholecystokinin (CCK) from I cells" },
      { label: "Cholesterol Stone Share", value: "~80% of all gallstones" },
      { label: "Enterohepatic Recycles", value: "~6–8 times/day (95% saved)" },
    ],
    howItWorks: [
      "Retrograde Filling: Between meals, smooth muscle tone keeps the Sphincter of Oddi closed; bile flowing down the common hepatic duct backs up through the cystic duct into the relaxed gallbladder.",
      "Active Concentration: Columnar epithelial cells pump Na⁺ (via basolateral Na⁺/K⁺ ATPase) and Cl⁻/HCO₃⁻ out of bile into interstitial spaces; water follows osmotically across tight junctions, concentrating bile salts 5–10 fold.",
      "Hormonal Trigger: When lipid- and amino-acid-rich chyme reaches the duodenum, enteroendocrine I cells secrete cholecystokinin (CCK) into the bloodstream (aided by vagal ACh).",
      "Coordinated Ejection: CCK simultaneously contracts gallbladder smooth muscle AND relaxes the Sphincter of Oddi, ejecting dark concentrated bile down the cystic and common bile ducts into the duodenum.",
      "Emulsification & Micelle Formation: Bile salts coat large hydrophobic fat droplets to break them into microscopic emulsion droplets (~1 μm), giving pancreatic lipase vast surface area and forming water-soluble micelles to ferry fatty acids & vitamins A, D, E, K to enterocytes.",
    ],
    types: [
      {
        name: "Anatomical Divisions (Fundus, Body, Infundibulum/Neck)",
        description:
          "Fundus projects anteriorly past liver edge; Body forms main storage sac; Infundibulum (Hartmann's pouch) & Neck curve into the cystic duct containing spiral mucosal folds (valves of Heister).",
      },
      {
        name: "Extrahepatic Biliary Tree Sequence",
        description:
          "Right & Left Hepatic Ducts → Common Hepatic Duct + Cystic Duct → Common Bile Duct (CBD) + Main Pancreatic Duct → Hepatopancreatic Ampulla (of Vater) → Major Duodenal Papilla.",
      },
      {
        name: "Cholesterol vs. Pigment Gallstones",
        description:
          "Cholesterol stones (~80%, radiolucent, yellow-green, linked to obesity/estrogen/rapid weight loss) vs. Pigment stones (black = chronic hemolysis; brown = biliary bacterial/parasitic infection).",
      },
      {
        name: "Unique Histological Wall (3 Layers Only)",
        description:
          "Mucosa (tall columnar absorptive cells + Rokitansky–Aschoff sinuses), Fibromuscular layer (smooth muscle + elastic tissue), and Serosa/Adventitia—notably LACKING submucosa and goblet cells.",
      },
    ],
    overview:
      "A pear-shaped hollow sac tucked beneath the right lobe of the liver. It stores liver-produced bile between meals, concentrates it up to 10-fold by extracting water and electrolytes, and contracts under CCK stimulation to aid lipid digestion.",
    keyFunctions: [
      "Stores ~30–50 mL of bile continuously produced by hepatocytes during fasting.",
      "Concentrates bile salts, bilirubin, and phospholipids 5–10× by active NaCl/water reabsorption.",
      "Ejects synchronized pulses of concentrated bile in response to CCK and vagal signals.",
      "Enables fat emulsification and mixed micelle transport for triglycerides and vitamins A, D, E, K.",
      "Buffers biliary tract pressure to protect hepatic bile canaliculi from backpressure spikes.",
    ],
    parts: [
      {
        name: "Fundus & Body",
        location: "Tip at right 9th costal cartilage (midclavicular line) & visceral liver fossa",
        function:
          "Thin, distensible smooth-muscle wall absorbs water and electrolytes while expanding to hold up to 50 mL of dark green bile.",
        clinicalNote:
          "Murphy's sign (inspiratory arrest when palpating RUQ under right costal margin) indicates acute cholecystitis.",
      },
      {
        name: "Neck, Hartmann's Pouch & Cystic Duct (Spiral Valves of Heister)",
        location: "Junction between gallbladder and common hepatic duct",
        function:
          "Spiral mucosal folds keep the cystic duct patent for bidirectional filling and emptying.",
        clinicalNote:
          "Small gallstones frequently lodge inside Hartmann's pouch or the spiral cystic duct, triggering biliary colic.",
      },
      {
        name: "Common Bile Duct (CBD) & Hepatopancreatic Ampulla (Sphincter of Oddi)",
        location: "Courses through lesser omentum posterior to first part of duodenum",
        function:
          "Unites with the main pancreatic duct to empty bile and pancreatic juice into the descending (2nd) part of the duodenum.",
        clinicalNote:
          "Stone impaction at the ampulla of Vater blocks BOTH bile and pancreatic enzymes—causing obstructive jaundice and acute pancreatitis.",
      },
      {
        name: "Calot's (Cystohepatic) Triangle",
        location: "Bounded by cystic duct, common hepatic duct, and inferior liver edge",
        function:
          "Key surgical landmark containing the Cystic Artery (branch of right hepatic artery) that must be identified safely before cholecystectomy.",
      },
      {
        name: "Simple Columnar Absorptive Mucosa",
        location: "Inner honeycomb-like folded lining",
        function:
          "Dense apical microvilli actively reabsorb Na⁺, Cl⁻, HCO₃⁻, and water while secreting protective mucin.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Cystic Artery (typically arising from the Right Hepatic Artery within Calot's triangle) supplying gallbladder and cystic duct.",
      venousDrainage:
        "Cystic veins drain partly directly into hepatic sinusoids of the liver bed and partly into the right branch of the Portal Vein.",
      nerveSupply:
        "Celiac plexus: Vagal parasympathetic (CN X) promotes contraction & Sphincter of Oddi relaxation; Sympathetic fibers (T7–T9) relax wall & transmit visceral pain (referred to right shoulder/scapula via phrenic nerve).",
    },
    embryologyAndHistology:
      "Buds off the caudal ventral foregut endoderm (pars cystica of hepatic diverticulum) during week 4. Histologically unique in the GI tract for having NO muscularis mucosae and NO submucosa.",
    clinicalConditions: [
      "Cholelithiasis (Gallstones): Supersaturated cholesterol or bilirubin crystals causing intermittent post-prandial RUQ colic ('4 Fs': Female, Forty, Fertile, Fat).",
      "Acute & Chronic Cholecystitis: Impacted cystic duct stone causing gallbladder wall ischemia, edema, fever, and positive Murphy's sign.",
      "Choledocholithiasis & Ascending Cholangitis: CBD obstruction causing Charcot's triad (fever, jaundice, RUQ pain) and pale acholic stools.",
      "Porcelain Gallbladder: Chronic calcification of gallbladder wall carrying elevated risk for gallbladder adenocarcinoma.",
    ],
    quickFacts: [
      "Cholecystectomy (surgical gallbladder removal) is well tolerated because liver bile still flows directly down the CBD into the duodenum (~95% of bile salts still recycle via ileum).",
      "CCK is the primary hormonal agonist for gallbladder contraction AND Sphincter of Oddi relaxation.",
      "Gallbladder pain classically radiates to the inferior angle of the right scapula or right shoulder tip.",
      "If cholesterol/bile salt ratio rises too high, cholesterol precipitates out of micelles into gallstones.",
      "Courvoisier's Law: Painless jaundice with a palpably enlarged gallbladder points toward pancreatic head cancer rather than gallstones (which scar the gallbladder).",
    ],
  },
  {
    id: "pancreas",
    name: "Pancreas",
    system: "Digestive",
    subtitle: "Dual exocrine digestive gland and endocrine hormone organ",
    image: HUMAN_BODY_IMAGES.pancreas,
    whatIsIt:
      "A soft, lobulated, fish-shaped mixed (heterocrine) gland (~15 cm long, ~80–100 g) composed of 98–99% enzyme-secreting exocrine acini & bicarbonate ducts and 1–2% hormone-secreting endocrine Islets of Langerhans.",
    location:
      "Lies retroperitoneally across the posterior abdominal wall at L1–L2 behind the stomach; its head nestles in the C-shaped curve of the duodenum while its tail extends left to touch the splenic hilum.",
    purpose:
      "To neutralize corrosive gastric acid entering the small intestine, supply complete enzymes to digest all four classes of food macromolecules, and tightly keep blood glucose within ~70–110 mg/dL.",
    keyMetrics: [
      { label: "Length / Weight", value: "~12–15 cm / ~75–100 g" },
      { label: "Exocrine vs. Endocrine", value: "~98–99% acini · ~1–2% Islets" },
      { label: "Daily Pancreatic Juice", value: "~1.2–1.5 L/day (pH 7.8–8.4)" },
      { label: "Islets of Langerhans Count", value: "~1–2 million clusters (richest in tail)" },
      { label: "Normal Fasting Glucose", value: "70–99 mg/dL (regulated by insulin/glucagon)" },
      { label: "Zymogen Activation Key", value: "Duodenal Enterokinase → Trypsin" },
    ],
    howItWorks: [
      "Bicarbonate Buffer Secretion: Acidic chyme entering the duodenum triggers S cells to release Secretin, stimulating pancreatic ductal cells to pump watery HCO₃⁻-rich juice (pH ~8) that neutralizes HCl and protects duodenal mucosa.",
      "Digestive Enzyme Release: Dietary fats and peptides trigger I cells to release CCK (aided by vagal ACh), causing acinar cells to secrete amylase, lipase, nucleases, and inactive protease zymogens.",
      "Safe Extrapancreatic Activation: Inside the duodenum, membrane-bound enterokinase cleaves trypsinogen → active trypsin; trypsin then activates chymotrypsinogen, procarboxypeptidase, and proelastase—preventing self-digestion inside the pancreas.",
      "Insulin Anabolic Response: Rising blood glucose enters beta cells via GLUT2, generating ATP that closes K_ATP channels, depolarizing Ca²⁺ influx to exocytose insulin—driving glucose uptake (GLUT4) in muscle/adipose and glycogen/fat synthesis.",
      "Glucagon Catabolic Counter-Balance: During fasting or exercise, alpha cells secrete glucagon, stimulating hepatic glycogenolysis and gluconeogenesis to prevent hypoglycemia.",
    ],
    types: [
      {
        name: "Exocrine Pancreas (Acini & Ducts — 98–99%)",
        description:
          "Compound tubuloacinar serous glands producing ~1.5 L/day of enzyme- and bicarbonate-rich alkaline fluid drained via Main (Wirsung) and Accessory (Santorini) ducts.",
      },
      {
        name: "Endocrine Islet Cells (4 Major Hormone Cells)",
        description:
          "Beta cells (~65–70%, central core, Insulin & amylin), Alpha cells (~20%, periphery, Glucagon), Delta cells (~5–10%, Somatostatin inhibiting both), and PP/F cells (Pancreatic Polypeptide).",
      },
      {
        name: "Four Pancreatic Enzyme Groups",
        description:
          "Carbohydrase (Pancreatic amylase), Lipase (+ colipase & cholesterol esterase), Proteases (trypsin, chymotrypsin, carboxypeptidase, elastase), and Nucleases (RNase, DNase).",
      },
      {
        name: "Anatomical Segments (5 Parts)",
        description:
          "Head & Uncinate process (wrap superior mesenteric vessels in duodenal C-loop), Neck, Body (crosses aorta/L1), and Tail (intraperitoneal inside splenorenal ligament).",
      },
    ],
    overview:
      "Positioned retroperitoneally behind the stomach from the duodenum to the spleen, the pancreas functions simultaneously as the body's most complete digestive enzyme factory (exocrine) and central blood-glucose regulator (endocrine).",
    keyFunctions: [
      "Neutralizes gastric acid in the duodenum via high-bicarbonate ductal secretion (optimal pH for enzymes).",
      "Completes luminal digestion of starch, triglycerides, proteins, and nucleic acids.",
      "Lowers elevated post-prandial blood glucose via insulin (promotes glucose uptake, glycogenesis, lipogenesis, protein synthesis).",
      "Raises falling fasting blood glucose via glucagon (promotes glycogenolysis, gluconeogenesis, ketogenesis).",
      "Fine-tunes GI and islet secretion paracrinely through somatostatin.",
    ],
    parts: [
      {
        name: "Head & Uncinate Process",
        location: "Nestled inside C-loop of duodenum anterior to IVC/SMV",
        function:
          "Houses the junction of the common bile duct and main pancreatic duct; uncinate process hooks behind superior mesenteric vessels.",
        clinicalNote:
          "Pancreatic head tumors early compress the common bile duct, causing painless obstructive jaundice.",
      },
      {
        name: "Neck, Body & Tail",
        location: "Transversely crossing posterior abdominal wall to spleen",
        function:
          "Body rests over abdominal aorta and left kidney; Tail contains the highest concentration of endocrine Islets of Langerhans.",
        clinicalNote:
          "Retroperitoneal trauma pressing pancreas against L1–L2 vertebrae (e.g., handlebar injury) risks pancreatic transection.",
      },
      {
        name: "Main (Wirsung) & Accessory (Santorini) Pancreatic Ducts",
        location: "Running centrally through lobules to duodenum",
        function:
          "Main duct merges with CBD at the hepatopancreatic ampulla (major papilla); accessory duct drains superior head at minor duodenal papilla.",
      },
      {
        name: "Acinar & Centroacinar Ductal Cells",
        location: "Microscopic exocrine secretory units",
        function:
          "Acinar cells store zymogen granules apically; centroacinar and intercalated duct cells secrete HCO₃⁻ via CFTR Cl⁻/HCO₃⁻ exchange.",
        clinicalNote:
          "Defective CFTR channels in cystic fibrosis cause thick mucus plugs blocking pancreatic ducts, leading to malabsorption.",
      },
      {
        name: "Islets of Langerhans (Alpha, Beta, Delta, PP Cells)",
        location: "Vascularized micro-organs scattered among acini",
        function:
          "Beta cells secrete insulin; Alpha cells secrete glucagon; Delta cells secrete somatostatin; rich fenestrated capillaries empty hormones straight into the hepatic portal vein (first reaching the liver).",
        clinicalNote:
          "Autoimmune T-cell destruction of beta cells causes Type 1 Diabetes Mellitus.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Head supplied by Superior & Inferior Pancreaticoduodenal arcades (celiac + SMA collateral); Body & Tail supplied by Dorsal & Great Pancreatic branches of the Splenic Artery.",
      venousDrainage:
        "Pancreatic veins drain directly into the Splenic Vein and Superior Mesenteric Vein → Hepatic Portal Vein (so insulin reaches the liver first at high concentration!).",
      nerveSupply:
        "Celiac & Superior Mesenteric Plexuses: Parasympathetic Vagus (CN X) stimulates both enzyme & insulin secretion; Sympathetic fibers inhibit exocrine secretion and stimulate glucagon during stress.",
    },
    embryologyAndHistology:
      "Develops from two foregut endodermal buds: a larger Dorsal Pancreatic Bud (forming body, tail, upper head, Santorini duct) and a Ventral Pancreatic Bud (rotating posteriorly with bile duct to form uncinate process, lower head, and Wirsung duct). Failure to fuse causes Pancreas Divisum.",
    clinicalConditions: [
      "Type 1 Diabetes Mellitus: Autoimmune destruction of islet beta cells causing absolute insulin absence, hyperglycemia, polyuria, polydipsia, and ketoacidosis risk.",
      "Type 2 Diabetes Mellitus: Peripheral insulin resistance paired with progressive beta-cell exhaustion.",
      "Acute Pancreatitis: Premature intra-acinar trypsinogen activation ('autodigestion') from gallstones or alcohol causing severe epigastric pain radiating to the back and raised serum lipase/amylase.",
      "Chronic Pancreatitis & Cystic Fibrosis: Fibrotic calcified loss of exocrine + endocrine pancreas leading to steatorrhea and brittle diabetes.",
      "Pancreatic Ductal Adenocarcinoma: Aggressive malignancy often asymptomatic until painless jaundice or Courvoisier sign appears.",
    ],
    quickFacts: [
      "Only the pancreas produces enzymes capable of digesting ALL FOUR dietary macromolecules (carbs, proteins, fats, nucleic acids).",
      "Unlike salivary amylase, pancreatic lipase has NO essential backup—pancreatic failure causes severe fat malabsorption (greasy, foul-smelling steatorrhea).",
      "Secretin = 'Nature's antacid' (drives watery HCO₃⁻); CCK = drives enzyme-rich acinar juice.",
      "Pancreas is the ONLY organ whose digestive enzymes are secreted largely as inactive zymogens plus a built-in trypsin inhibitor to prevent self-digestion.",
      "Insulin is synthesized as preproinsulin → proinsulin → cleaved into active Insulin + C-peptide (measured clinically to track endogenous insulin production).",
    ],
  },
  {
    id: "intestines",
    name: "Small & Large Intestines",
    system: "Digestive",
    subtitle: "Primary sites of chemical digestion, nutrient absorption, and water recovery",
    image: HUMAN_BODY_IMAGES.intestines,
    whatIsIt:
      "A continuous ~7.5 m coiled fibromuscular digestive tract consisting of the narrow, absorptive, villus-lined small intestine (~6 m: duodenum, jejunum, ileum) connected at the ileocecal valve to the wider, haustrated large intestine (~1.5 m: cecum, colon, rectum, anal canal).",
    location:
      "Coiled centrally within the umbilical, hypogastric, and pelvic regions (small intestine suspended by the fan-shaped mesentery), framed along the abdominal periphery by the ascending, transverse, descending, and sigmoid colon.",
    purpose:
      "To complete enzymatic breakdown of nutrients to absorbable monomers, transport ~90% of water, vitamins, minerals, carbohydrates, amino acids, and fats into blood and lymph, reclaim remaining water/electrolytes, harvest microbial vitamins, and eliminate solid waste.",
    keyMetrics: [
      { label: "Total Length (Live vs. Cadaver)", value: "~6 m small + ~1.5 m large" },
      { label: "Small Intestine Surface Area", value: "~200–250 m² (600× amplification)" },
      { label: "Daily Fluid Processed", value: "~9 L enters · <150 mL lost in stool" },
      { label: "Gut Microbiome Mass", value: "~1–2 kg (~10¹³–10¹⁴ bacteria)" },
      { label: "Enterocyte Renewal", value: "Every 3–5 days (fastest in body)" },
      { label: "Small Intestinal Transit", value: "~3–5 hours · Colon: ~12–48 hours" },
    ],
    howItWorks: [
      "Luminal & Brush-Border Digestion: Duodenal chyme mixes with alkaline bile and pancreatic enzymes; segmentation rings mix contents thoroughly against brush-border disaccharidases (lactase, sucrase, maltase) and peptidases.",
      "Polar Nutrient Absorption: Enterocytes absorb glucose/galactose (via SGLT1 Na⁺ co-transport), fructose (GLUT5), and amino acids/dipeptides into villus blood capillaries heading to the hepatic portal vein.",
      "Lipid & Chylomicron Pathway: Bile micelles shuttle monoglycerides and fatty acids into enterocytes, which re-esterify them into triglycerides, coat them as chylomicrons, and exocytose them into central lymphatic lacteals (bypassing the liver first).",
      "Ileal Recovery & Colonic Reabsorption: Terminal ileum actively reclaims vitamin B₁₂–intrinsic factor complexes and ~95% of bile salts; passing the ileocecal sphincter, colonic colonocytes absorb remaining water and Na⁺ while secreting K⁺/HCO₃⁻ mucus.",
      "Fermentation & Defecation: Obligate anaerobic colonic flora ferment undigested fiber into short-chain fatty acids (butyrate fueling colonocytes) and synthesize vitamin K & biotin; mass movements fill the rectum, triggering the defecation reflex.",
    ],
    types: [
      {
        name: "Small Intestine Divisions (Duodenum, Jejunum, Ileum)",
        description:
          "Duodenum (~25 cm, C-shaped retroperitoneal, Brunner's glands, Fe²⁺ & Ca²⁺ absorption); Jejunum (~2.5 m, thick red wall, longest plicae/villi, main carb/protein/fat absorption); Ileum (~3.5 m, Peyer's patches, vitamin B₁₂ & bile salts).",
      },
      {
        name: "Large Intestine Segments",
        description:
          "Cecum & Appendix → Ascending (retroperitoneal) → Transverse (intraperitoneal) → Descending (retroperitoneal) → Sigmoid colon → Rectum → Anal canal.",
      },
      {
        name: "Three Surface Area Amplifiers",
        description:
          "1. Circular folds / Plicae circulares (3×), 2. Finger-like Villi containing capillaries + lacteal (10×), and 3. Apical Microvilli / Brush border (20×) — total ~600× expansion to ~250 m².",
      },
      {
        name: "Unique Large Bowel Features (No Villi!)",
        description:
          "Teniae coli (3 longitudinal muscle ribbons), Haustra (sac-like pouches), Epiploic appendages (fat tags), and deep Crypts packed with goblet cells (lacks villi & plicae).",
      },
    ],
    overview:
      "Extending from the pyloric sphincter to the anal verge, the intestines form the longest segment of the GI tract. The small intestine serves as the body's primary site of enzymatic completion and nutrient absorption, while the colon recovers water, hosts beneficial microbiota, and compacts waste.",
    keyFunctions: [
      "Completes terminal chemical digestion via brush-border enzymes (lactase, maltase, sucrase, enterokinase).",
      "Absorbs virtually all monosaccharides, amino acids, lipids, electrolytes, water (~8 L/day), and vitamins.",
      "Recycles ~95% of bile salts in the terminal ileum (enterohepatic circulation).",
      "Maintains mucosal barrier immunity via Paneth cells (defensins/lysozyme), Peyer's patches, and secretory IgA.",
      "Reclaims remaining water/Na⁺ in the colon and synthesizes vitamin K and B-complex vitamins via commensal flora.",
    ],
    parts: [
      {
        name: "Duodenum (4 Parts) & Brunner's Glands",
        location: "Curves around pancreatic head (L1–L3), mostly retroperitoneal",
        function:
          "Receives stomach chyme, bile, and pancreatic juice at the major duodenal papilla; submucosal Brunner's glands secrete thick alkaline mucus; primary absorption site for iron and calcium.",
        clinicalNote:
          "Duodenal ulcers (most common peptic ulcer in 1st part) classically improve right after eating, unlike gastric ulcers.",
      },
      {
        name: "Jejunum (~2.5 m) & Ileum (~3.5 m)",
        location: "Suspended in central abdomen by mesentery proper",
        function:
          "Jejunum absorbs most macronutrients; Ileum absorbs vitamin B₁₂ (bound to intrinsic factor) and conjugated bile salts and houses dense aggregated lymphoid follicles (Peyer's patches).",
        clinicalNote:
          "Terminal ileal resection (e.g., Crohn's disease) leads to vitamin B₁₂ deficiency and bile-salt malabsorption (steatorrhea).",
      },
      {
        name: "Intestinal Villi, Crypts of Lieberkühn & Lacteals",
        location: "Small intestinal mucosa",
        function:
          "Villi house absorptive enterocytes, blood capillaries (water-soluble nutrients), and central lymph lacteals (chylomicrons); basal Crypts house stem cells, Paneth cells, and enteroendocrine cells.",
        clinicalNote:
          "Flattening of villi by gluten sensitivity causes celiac malabsorption.",
      },
      {
        name: "Cecum, Ileocecal Valve & Vermiform Appendix",
        location: "Right iliac fossa (McBurney's point)",
        function:
          "Ileocecal sphincter regulates chyme entry and blocks colonic bacterial reflux; appendix acts as a lymphoid 'safe house' reseeding beneficial gut bacteria after diarrhea.",
        clinicalNote:
          "Appendicitis classically starts as vague periumbilical pain before localizing sharply to McBurney's point (RLQ).",
      },
      {
        name: "Colon, Rectum & Anal Sphincters",
        location: "Abdominal perimeter to pelvic floor",
        function:
          "Colon compacts liquid chyme into solid feces; Rectum stores stool (3 Houston's valves); Internal anal sphincter (involuntary smooth muscle) and External anal sphincter (voluntary skeletal muscle) guard continence.",
        clinicalNote:
          "Pectinate line divides upper visceral (painless internal hemorrhoids) from lower somatic skin (painful external hemorrhoids).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Superior Mesenteric Artery (SMA — supplies distal duodenum through proximal 2/3 transverse colon); Inferior Mesenteric Artery (IMA — supplies distal 1/3 transverse colon through upper rectum); Internal iliac/pudendal arteries supply lower rectum/anus.",
      venousDrainage:
        "Superior and Inferior Mesenteric Veins join the Splenic Vein to form the Hepatic Portal Vein, delivering all absorbed carbs/amino acids first to the liver.",
      nerveSupply:
        "Intrinsic Enteric Nervous System ('second brain': Auerbach's myenteric plexus for motility + Meissner's submucosal plexus for secretion/blood flow), modulated by Vagus (CN X), Pelvic splanchnics (S2–S4), and sympathetic splanchnic nerves.",
    },
    embryologyAndHistology:
      "Duodenum (distal to papilla) through proximal 2/3 transverse colon arises from Midgut endoderm (physiological umbilical herniation weeks 6–10 with 270° counterclockwise rotation); distal colon & upper rectum arise from Hindgut endoderm.",
    clinicalConditions: [
      "Appendicitis: Fecalith obstruction causing ischemic necrosis and perforation risk in the RLQ.",
      "Celiac Disease & Lactose Intolerance: Gluten-triggered autoimmune villous flattening vs. brush-border lactase deficiency causing osmotic diarrhea and bloating.",
      "Inflammatory Bowel Disease (Crohn's Disease vs. Ulcerative Colitis): Transmural 'skip lesions' mouth-to-anus (Crohn's) vs. continuous mucosal inflammation starting in rectum (UC).",
      "Intestinal Obstruction, Intussusception & Volvulus: Mechanical blockage or bowel telescoping/twisting risking strangulation ischemia.",
      "Colorectal Polyps & Carcinoma: Adenomatous polyps progressing through APC/KRAS/p53 mutations (screening via colonoscopy).",
    ],
    quickFacts: [
      "Peristalsis propels food forward; Segmentation mixes chyme back and forth (most common small-bowel motility during digestion); MMC sweeps bacteria clean during fasting.",
      "Iron is absorbed mainly in the Duodenum; Vitamin B₁₂ and Bile Salts are absorbed exclusively in the Terminal Ileum.",
      "Enteric nervous system contains ~100–500 million neurons—roughly as many as the spinal cord—and can drive peristalsis even if the vagus nerve is cut.",
      "Meckel's diverticulum ('Rule of 2s': 2% population, 2 inches long, 2 feet from ileocecal valve) is a remnant of the embryonic vitelline/omphalomesenteric duct.",
      "Short-chain fatty acids (especially butyrate produced by colonic bacteria) provide ~70% of the energy used by colonic epithelial cells.",
    ],
  },
  {
    id: "kidneys",
    name: "Kidneys",
    system: "Urinary",
    subtitle: "Bean-shaped blood filters and fluid–electrolyte regulators",
    image: HUMAN_BODY_IMAGES.kidneys,
    whatIsIt:
      "A pair of reddish-brown, bean-shaped retroperitoneal organs (~12 cm long, ~135–150 g each), each packed with ~1 million microscopic urine-forming functional units called nephrons.",
    location:
      "Posterior abdominal wall flanking the vertebral column (T12–L3 levels); protected posteriorly by ribs 11–12 and perirenal fat, with the right kidney positioned slightly lower than the left beneath the liver.",
    purpose:
      "To clear blood plasma of toxic nitrogenous wastes (urea, creatinine, uric acid) and drugs while reclaiming 99% of filtered water and essential solutes, keeping blood osmolarity, pH, electrolytes, blood pressure, and RBC counts strictly stable.",
    keyMetrics: [
      { label: "Nephrons per Kidney", value: "~1.0–1.2 million (~2M+ total)" },
      { label: "Renal Blood Flow", value: "~1.1–1.2 L/min (~20–25% CO)" },
      { label: "Glomerular Filtration Rate", value: "~125 mL/min (~180 L/day)" },
      { label: "Daily Urine Output", value: "~1.0–1.8 L/day (99% reabsorbed)" },
      { label: "Urine pH / Specific Gravity", value: "pH 4.5–8.0 (avg 6.0) · 1.003–1.030" },
      { label: "Glucose Renal Threshold", value: "~180–200 mg/dL (Tm ~375 mg/min)" },
    ],
    howItWorks: [
      "Glomerular Ultrafiltration: High hydrostatic pressure (~55 mmHg, driven by wider afferent than efferent arteriole) forces protein-free plasma (~180 L/day) through fenestrated endothelium, negatively charged GBM, and podocyte slit diaphragms into Bowman's capsule.",
      "Bulk Obligatory Reabsorption (PCT): Proximal convoluted tubule cells reclaim ~65–70% of Na⁺/water and 100% of glucose and amino acids via secondary active Na⁺ co-transport while secreting organic acids/bases.",
      "Countercurrent Multiplication (Loop of Henle): Thin descending limb leaks water out into salty medulla; thick ascending limb actively pumps Na⁺/K⁺/2Cl⁻ out (impermeable to water), creating a steep osmotic gradient up to 1,200 mOsm/L in the deep medulla.",
      "Hormonal Fine-Tuning (DCT & Collecting Duct): Aldosterone drives Na⁺ reabsorption and K⁺ secretion; PTH boosts Ca²⁺ uptake; ADH (vasopressin) inserts aquaporin-2 channels in collecting ducts to reabsorb free water and concentrate urine.",
      "Acid–Base Regulation & Drainage: Intercalated cells secrete H⁺ (buffered by NH₃ & HPO₄²⁻) and regenerate HCO₃⁻; final urine drips off renal papillae → minor/major calyces → renal pelvis → ureters → urinary bladder.",
    ],
    types: [
      {
        name: "Cortical Nephrons (~85%) vs. Juxtamedullary Nephrons (~15%)",
        description:
          "Cortical nephrons have short Loops of Henle in the outer cortex for routine bulk reabsorption; Juxtamedullary nephrons plunge deep into the medulla alongside hairpin Vasa Recta to concentrate urine up to 1,200 mOsm/L.",
      },
      {
        name: "Three Processes of Urine Formation",
        description:
          "1. Glomerular Ultrafiltration (blood → Bowman's space), 2. Tubular Reabsorption (filtrate → peritubular blood), and 3. Tubular Secretion (blood → lumen for H⁺, K⁺, NH₃, urea, creatinine & drugs).",
      },
      {
        name: "Three Layers of the Filtration Membrane",
        description:
          "1. Fenestrated glomerular capillary endothelium (blocks RBCs/platelets), 2. Fused Glomerular Basement Membrane / GBM (heparan sulfate negative charge repels albumin), and 3. Podocyte foot processes (pedicels) with slit diaphragms.",
      },
      {
        name: "Three Renal Endocrine Outputs",
        description:
          "Renin (enzyme starting RAAS cascade to raise BP), Erythropoietin / EPO (glycoprotein stimulating bone marrow erythropoiesis during hypoxia), and Calcitriol / 1,25-(OH)₂D₃ (activated vitamin D boosting gut Ca²⁺ absorption).",
      },
    ],
    overview:
      "Retroperitoneal bean-shaped filters at T12–L3 receiving 20–25% of resting cardiac output. Each kidney's million nephrons filter 180 L of plasma daily, reclaiming nutrients and 99% of water to excrete ~1.5 L of concentrated metabolic waste while governing blood pressure, pH, and RBC synthesis.",
    keyFunctions: [
      "Excretes nitrogenous metabolic wastes (urea, creatinine, uric acid) and water-soluble drugs/toxins.",
      "Maintains extracellular fluid volume, osmolarity (~290 mOsm/L), and electrolyte levels (Na⁺, K⁺, Ca²⁺, Mg²⁺, PO₄³⁻).",
      "Provides long-term systemic acid–base control by reabsorbing HCO₃⁻ and excreting fixed acids (H⁺/NH₄⁺).",
      "Regulates arterial blood pressure via pressure natriuresis and the Renin–Angiotensin–Aldosterone System (RAAS).",
      "Synthesizes Erythropoietin (EPO) and activates Vitamin D₃ (1α-hydroxylase in PCT); performs gluconeogenesis during prolonged starvation.",
    ],
    parts: [
      {
        name: "Renal Capsule, Cortex & Medullary Pyramids",
        location: "Fibrous outer capsule, outer cortex & 8–18 striated pyramids",
        function:
          "Cortex houses all glomeruli, PCT, and DCT; medullary pyramids house Loops of Henle and collecting ducts converging at renal papillae.",
      },
      {
        name: "Renal Pelvis, Major/Minor Calyces & Ureters",
        location: "Medial renal hilum descending retroperitoneally to bladder",
        function:
          "Funnel urine into paired ~25–30 cm muscular ureters whose peristaltic waves propel urine into the bladder.",
        clinicalNote:
          "Ureteral stones lodge at 3 classic constrictions: ureteropelvic junction (UPJ), pelvic brim (iliac crossing), and ureterovesical junction (UVJ).",
      },
      {
        name: "Renal Corpuscle (Glomerulus & Bowman's Capsule)",
        location: "Renal cortex",
        function:
          "Filters ~20% of renal plasma flow (filtration fraction) across a 3-layer size- and charge-selective barrier.",
        clinicalNote:
          "Loss of negative GBM charge or podocyte damage lets albumin leak into urine (nephrotic syndrome & frothy urine).",
      },
      {
        name: "Proximal Convoluted Tubule (PCT)",
        location: "Renal cortex (tall cuboidal brush-border cells rich in mitochondria)",
        function:
          "Reabsorbs 100% of filtered glucose/amino acids, ~65–70% of Na⁺/water/K⁺, and ~85% of HCO₃⁻; site of 1α-hydroxylation of Vitamin D and drug secretion.",
        clinicalNote:
          "If blood glucose exceeds ~180–200 mg/dL (diabetes mellitus), SGLT2 transporters saturate, causing osmotic diuresis and glycosuria.",
      },
      {
        name: "Loop of Henle & Vasa Recta",
        location: "Descending & ascending limbs plunging into hypertonic medulla",
        function:
          "Establishes medullary osmotic gradient (countercurrent multiplier) while slow hairpin vasa recta capillaries preserve it (countercurrent exchanger).",
        clinicalNote:
          "Loop diuretics (furosemide) inhibit the NKCC2 cotransporter in the thick ascending limb.",
      },
      {
        name: "DCT, Collecting Duct & Juxtaglomerular Apparatus (JGA)",
        location: "Macula densa (DCT) abutting juxtaglomerular cells (afferent arteriole)",
        function:
          "JGA senses low NaCl delivery or low arteriolar pressure and releases Renin; DCT/collecting duct perform aldosterone- and ADH-regulated final reabsorption.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Left & Right Renal Arteries (directly from abdominal aorta) → Segmental → Interlobar → Arcuate → Interlobular → Afferent Arteriole → Glomerulus → Efferent Arteriole → Peritubular Capillaries / Vasa Recta.",
      venousDrainage:
        "Interlobular → Arcuate → Interlobar → Renal Veins emptying into IVC (Left renal vein is longer, crossing anterior to aorta beneath SMA—'nutcracker' anatomy).",
      nerveSupply:
        "Renal Plexus (sympathetic T10–L1 fibers constrict afferent arterioles and stimulate JGA renin release during hemorrhage/stress).",
    },
    embryologyAndHistology:
      "Develops from intermediate mesoderm through three successive stages: Pronephros (vestigial), Mesonephros, and Metanephros (definitive adult kidney formed by reciprocal induction between ureteric bud [collecting system/ureters] and metanephric mesenchyme [nephrons]).",
    clinicalConditions: [
      "Nephrolithiasis (Kidney Stones): Calcium oxalate/phosphate, uric acid, or struvite calculi causing excruciating flank-to-groin pain (renal colic) and hematuria.",
      "Nephritic vs. Nephrotic Syndrome: Inflammatory glomerular bleeding/HTN (hematuria, RBC casts) vs. massive proteinuria (>3.5 g/day), hypoalbuminemia, and generalized edema.",
      "Chronic Kidney Disease (CKD): Irreversible nephron loss causing uremia, metabolic acidosis, hyperkalemia, renal osteodystrophy, and normocytic anemia (low EPO).",
      "Pyelonephritis: Ascending bacterial (often E. coli) kidney infection presenting with fever, flank/CVA tenderness, and WBC casts.",
    ],
    quickFacts: [
      "Renal circulation is a unique portal-like system with TWO capillary beds in series: Glomerular capillaries (high pressure for filtration) → Peritubular capillaries (low pressure for reabsorption).",
      "Inulin (neither reabsorbed nor secreted) measures true GFR; Creatinine closely approximates GFR; PAH measures Effective Renal Plasma Flow (ERPF).",
      "Autoregulation maintains steady GFR across mean arterial pressures of 80–180 mmHg via myogenic reflex and tubuloglomerular feedback.",
      "Urea contributes nearly half of the deep medullary hyperosmolarity (alongside NaCl) via urea recycling in the inner medullary collecting duct.",
      "During metabolic acidosis, kidneys excrete acidic urine rich in NH₄⁺ and titratable acid (H₂PO₄⁻) while synthesizing brand-new HCO₃⁻.",
    ],
  },
  {
    id: "urinary-bladder",
    name: "Urinary Bladder",
    system: "Urinary",
    subtitle: "Distensible muscular reservoir for temporary urine storage",
    image: HUMAN_BODY_IMAGES.urinaryBladder,
    whatIsIt:
      "A hollow, collapsible, tetrahedral-to-ovoid fibromuscular sac lined internally by waterproof, multi-layered transitional epithelium (urothelium) and walled by three interwoven layers of smooth muscle (the detrusor muscle).",
    location:
      "Anterior extraperitoneal (subperitoneal) pelvic cavity directly behind the pubic symphysis; sits anterior to the rectum in males (resting on the prostate) and anterior to the vagina/uterus in females.",
    purpose:
      "To collect and store urine arriving continuously from the ureters at safely low internal pressure without backward reflux, preserve social urinary continence, and empty completely under voluntary control (micturition).",
    keyMetrics: [
      { label: "First Urge Volume", value: "~150–250 mL" },
      { label: "Comfortable Capacity", value: "~350–500 mL (max ~700–800 mL)" },
      { label: "Male vs. Female Urethra", value: "~20 cm (male) · ~4 cm (female)" },
      { label: "Micturition Spinal Center", value: "Sacral S2–S4 (pontine-coordinated)" },
      { label: "Urine Delivery Rate", value: "~1 mL/min (~1.5 L/day)" },
      { label: "Trigone Shape", value: "Smooth triangle (2 ureters + urethra)" },
    ],
    howItWorks: [
      "Ureteral Anti-Reflux Valve: The two ureters pierce the posterior bladder wall obliquely for ~1.5–2 cm; as bladder volume and pressure climb, the bladder wall pinches the intramural ureters shut, preventing backward reflux to the kidneys.",
      "Passive Accommodation & Filling (Sympathetic): Transitional umbrella cells unfold and flatten while mucosal rugae smooth out; sympathetic T11–L2 signals activate β₃ receptors to relax the detrusor muscle and α₁ receptors to contract the internal urethral sphincter.",
      "Sensory Stretch Signaling: At ~150–250 mL, pelvic mechanoreceptors transmit stretch impulses via pelvic splanchnic afferents to sacral segments S2–S4 and the pontine micturition center (Barrington's nucleus), producing conscious awareness.",
      "Voluntary Voiding / Micturition (Parasympathetic + Somatic): When socially appropriate, the cerebral cortex lifts inhibition on the pons; parasympathetic pelvic nerves (S2–S4) stimulate M₃ receptors to contract the detrusor forcefully while somatic pudendal nerves relax the external urethral sphincter.",
      "Complete Emptying: Abdominal muscles may assist lightly while the bladder dome folds down onto the trigone, expelling urine cleanly via the urethra.",
    ],
    types: [
      {
        name: "Four Wall Layers of the Bladder",
        description:
          "1. Mucosa (urothelium with specialized plaque-lined umbrella cells + lamina propria, rugae except over trigone), 2. Submucosa, 3. Muscularis (3-layered Detrusor smooth muscle), and 4. Adventitia / Superior Serosa (peritoneum on dome).",
      },
      {
        name: "Storage vs. Voiding Autonomic Balance",
        description:
          "Storage ('Fill') = Sympathetic (relaxes detrusor via β₃, closes internal sphincter via α₁) + Somatic pudendal contraction; Voiding ('Empty') = Parasympathetic (contracts detrusor via M₃) + Pudendal inhibition.",
      },
      {
        name: "Female vs. Male Urethra",
        description:
          "Female urethra (~4 cm, purely urinary, opens in vaginal vestibule) vs. Male urethra (~20 cm, 3 parts—prostatic, membranous, spongy—shared urinary & reproductive conduit).",
      },
      {
        name: "Urinary Incontinence Subtypes",
        description:
          "Stress incontinence (weak pelvic floor leaking during cough/laugh), Urge incontinence (detrusor overactivity), Overflow incontinence (chronic retention/BPH), and Neurogenic bladder.",
      },
    ],
    overview:
      "Located in the anterior pelvis posterior to the pubic symphysis, the urinary bladder receives continuous urine droplets from the ureters, expands effortlessly with minimal pressure rise via transitional epithelium and detrusor relaxation, and empties via coordinated spinal–pontine reflexes.",
    keyFunctions: [
      "Stores up to ~500 mL of hypertonic, toxic urine safely without fluid reabsorption or mucosal damage.",
      "Prevents vesicoureteral reflux into the kidneys via oblique intramural ureteral tunnels.",
      "Maintains involuntary and voluntary urinary continence through dual sphincters and pelvic floor support.",
      "Expels urine cleanly and completely via synchronized detrusor contraction and sphincter relaxation.",
    ],
    parts: [
      {
        name: "Apex, Body, Neck & Median Umbilical Ligament (Urachus)",
        location: "Anterior pelvis; rises above pubic symphysis into abdomen when very full",
        function:
          "Dome expands upward beneath peritoneum; apex connects to umbilicus via median umbilical ligament (remnant of embryonic urachus); neck funnels into urethra.",
        clinicalNote:
          "Persistent patent urachus causes urine leakage from the umbilicus in newborns; a severely distended bladder can be drained suprapubically above the pubic symphysis.",
      },
      {
        name: "Urothelium (Transitional Epithelium) & Uroplakin Plaques",
        location: "Inner mucosal lining (5–6 layers relaxed → 2–3 layers stretched)",
        function:
          "Apical umbrella cells fold rigid uroplakin protein plaques inward when empty and unfurl them smoothly when full—creating an impermeable osmotic seal against concentrated urine.",
        clinicalNote:
          "Carcinogens excreted in urine (e.g., tobacco metabolites) cause transitional cell (urothelial) carcinoma.",
      },
      {
        name: "Detrusor Muscle",
        location: "Inner longitudinal, middle circular & outer longitudinal smooth muscle",
        function:
          "Interlacing muscle bundles relax during filling and contract concentrically as a functional syncytium during micturition.",
      },
      {
        name: "Bladder Trigone & Ureteral Orifices",
        location: "Smooth posterior-inferior triangular base",
        function:
          "Always remains smooth (even when empty, lacking rugae); connects the two oblique ureteral orifices to the internal urethral orifice.",
        clinicalNote:
          "Infections and bladder stones frequently irritate the sensory-rich trigone.",
      },
      {
        name: "Internal & External Urethral Sphincters",
        location: "Bladder neck (internal) & deep perineal pouch / urogenital diaphragm (external)",
        function:
          "Internal sphincter (involuntary smooth muscle—also closes tightly during male ejaculation to prevent retrograde semen flow) and External sphincter (voluntary skeletal muscle under pudendal nerve control).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Superior and Inferior Vesical Arteries (branches of the anterior division of the Internal Iliac Artery); vaginal/uterine branches also assist in females.",
      venousDrainage:
        "Vesical venous plexus drains backward into the Internal Iliac Veins (communicating with prostatic/uterovaginal plexuses).",
      nerveSupply:
        "Parasympathetic: Pelvic splanchnic nerves (S2–S4, detrusor contraction). Sympathetic: Hypogastric nerves (T11–L2, detrusor relaxation & internal sphincter tone). Somatic: Pudendal nerve (S2–S4, voluntary external sphincter).",
    },
    embryologyAndHistology:
      "Develops mainly from the endodermal Urogenital Sinus (hindgut cloaca), except the Trigone which derives from absorbed mesodermal mesonephric (Wolffian) ducts before fusing seamlessly with urothelium.",
    clinicalConditions: [
      "Cystitis (Lower UTI): Bacterial colonization (most often uropathogenic E. coli) presenting with dysuria, urgency, frequency, and suprapubic tenderness.",
      "Benign Prostatic Hyperplasia (BPH) & Urinary Retention: Bladder outlet obstruction causing detrusor hypertrophy, trabeculation, incomplete emptying, and overflow dribbling.",
      "Neurogenic Bladder: Upper motor neuron spinal injury causes spastic reflex bladder; sacral/cauda equina injury causes flaccid over-distended bladder.",
      "Vesicoureteral Reflux (VUR): Short intramural ureteral tunnel in children allowing infected urine to surge back up to the kidneys.",
    ],
    quickFacts: [
      "Because the female urethra is only ~4 cm long and close to the anus, urinary tract infections are ~10× more common in women than men.",
      "Transitional epithelium (urothelium) is uniquely restricted to the urinary tract (renal calyces, pelvis, ureters, bladder, proximal urethra).",
      "Micturition is primarily a spinal parasympathetic reflex (S2–S4) that infants use automatically until cortical pathways mature around ages 2–3.",
      "Full bladder rises above the pelvic brim into the lower abdomen—allowing painless suprapubic needle aspiration without entering the peritoneal cavity.",
      "Normal residual urine volume after voiding is <50 mL.",
    ],
  },
];
