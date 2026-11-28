import type { HumanBodyPart } from "./types";
import { HUMAN_BODY_IMAGES } from "../../assets/assetPaths";

export const ENDOCRINE_SENSORY_MSK_REPRO_PARTS: HumanBodyPart[] = [
  {
    id: "spleen",
    name: "Spleen",
    system: "Endocrine & Immune",
    subtitle: "Blood-filtering organ and largest secondary lymphoid organ",
    image: HUMAN_BODY_IMAGES.spleen,
    whatIsIt:
      "A soft, purplish, fist-sized secondary lymphoid organ (~150–200 g) lacking afferent lymphatics and divided internally into macrophage-rich red pulp (blood filtration) and lymphocyte-rich white pulp (immune surveillance).",
    location:
      "Left upper quadrant (left hypochondriac region) nestled under the protection of left ribs 9–11, lateral to the stomach fundus, anterior to the left kidney, and touching the tail of the pancreas.",
    purpose:
      "To serve as the circulating bloodstream's immune screening center and red-cell quality-control plant—removing fragile aged erythrocytes, recycling hemoglobin iron, storing reserve platelets, and neutralizing encapsulated blood-borne bacteria.",
    keyMetrics: [
      { label: "Dimensions / Weight", value: "~12 × 7 × 4 cm / ~150–200 g" },
      { label: "Rib Protection Level", value: "Left Ribs 9, 10, 11 (long axis rib 10)" },
      { label: "Red vs. White Pulp Share", value: "~75% Red Pulp · ~25% White Pulp" },
      { label: "Platelet Reservoir", value: "~30% of body platelet pool" },
      { label: "Splenic Blood Flow", value: "~250–350 mL/min (~5% CO)" },
      { label: "Afferent Lymphatics", value: "NONE (filters blood directly)" },
    ],
    howItWorks: [
      "Arterial Entry: Oxygenated blood enters the splenic hilum via the tortuous splenic artery, branching along fibrous trabeculae into central arterioles surrounded by lymphoid white pulp.",
      "White Pulp Antigen Screening: Dendritic cells and marginal-zone macrophages trap blood-borne microbes and present antigens to T cells (PALS) and B cells (follicles), launching antibody production (especially opsonizing IgM/IgG).",
      "Open & Closed Red Pulp Circulation: Central arterioles empty into narrow reticular splenic cords (of Billroth); healthy young biconcave RBCs deform easily through 1–3 μm endothelial slits back into venous sinuses, whereas rigid aged (>120 day) or sickled RBCs get trapped.",
      "Culling, Pitting & Iron Recycling: Splenic macrophages engulf trapped RBCs (culling) or pluck out inclusions like Howell–Jolly bodies (pitting), returning globin amino acids and transferrin-bound iron to bone marrow while sending unconjugated bilirubin to the liver.",
    ],
    types: [
      {
        name: "White Pulp (~25% — Immune Zone)",
        description:
          "Periarteriolar Lymphoid Sheath / PALS (T-cell zone immediately hugging central arterioles), Lymphoid Follicles with Germinal Centers (B-cell zone), and Marginal Zone (antigen-presenting gateway).",
      },
      {
        name: "Red Pulp (~75% — Filtration Zone)",
        description:
          "Splenic Cords of Billroth (macrophage-lined meshwork trapping old RBCs/platelets) alternating with wide Venous Sinusoids lined by barrel-shaped 'stave' endothelial cells.",
      },
      {
        name: "Spleen vs. Lymph Nodes",
        description:
          "Lymph nodes sit along lymphatic vessels (have BOTH afferent & efferent lymphatics and filter tissue lymph); the Spleen sits directly in the bloodstream (has NO afferent lymphatics—only efferent lymphatics at the hilum).",
      },
      {
        name: "Splenic Peritoneal Ligaments",
        description:
          "Gastrosplenic ligament (carries short gastric vessels to stomach) and Splenorenal / Lienorenal ligament (carries splenic artery, splenic vein & pancreatic tail).",
      },
    ],
    overview:
      "Positioned in the left upper quadrant under ribs 9–11, the spleen is the largest lymphoid organ in the body. By forcing circulating blood through tight macrophage cords and lymphoid sheaths, it bridges innate blood recycling with rapid adaptive immunity.",
    keyFunctions: [
      "Destroys senescent (>120-day) or misshapen RBCs ('graveyard of RBCs') and 'pits' intracellular nuclear remnants.",
      "Recycles hemoglobin iron onto transferrin and exports heme degradation products (bilirubin) to the liver.",
      "Produces opsonizing antibodies and activates T/B lymphocytes against blood-borne encapsulated pathogens.",
      "Stores ~30% of circulating platelets and a large mobilizable pool of monocytes for tissue repair.",
      "Performs extramedullary hematopoiesis during fetal months 2–5 (and reactivates in severe adult bone marrow failure).",
    ],
    parts: [
      {
        name: "Fibrous Capsule & Trabeculae",
        location: "Outer visceral peritoneum + dense connective tissue shell",
        function:
          "Encases the soft, friable pulp and projects inward trabeculae carrying arterial and venous branches.",
        clinicalNote:
          "Because the capsule is thin and pulp is vascular, blunt trauma fracturing left ribs 9–11 frequently causes life-threatening splenic rupture.",
      },
      {
        name: "White Pulp (PALS, B-Cell Follicles & Marginal Zone)",
        location: "Cylindrical lymphoid cuffs around central arterioles",
        function:
          "PALS houses CD4+/CD8+ T cells; follicles house B cells producing IgM/IgG; marginal zone filters antigens at the red–white boundary.",
      },
      {
        name: "Red Pulp (Splenic Cords & Venous Sinusoids)",
        location: "Bulk (~75%) of splenic parenchyma",
        function:
          "Macrophages clear aged RBCs, coated platelets, and cellular debris while stave-cell sinusoids funnel healthy cells into splenic venules.",
        clinicalNote:
          "In hemolytic anemias or sickle cell crisis, massive RBC trapping causes splenic sequestration or autosplenectomy.",
      },
      {
        name: "Splenic Hilum & Ligaments",
        location: "Medial visceral surface facing stomach & left kidney",
        function:
          "Transmits splenic artery, splenic vein, autonomic nerves, and efferent lymphatics.",
        clinicalNote:
          "A normal spleen is NOT palpable below the left costal margin until it enlarges to ~2–3× its normal size (splenomegaly).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Tortuous Splenic Artery (largest branch of the Celiac Trunk, running along the superior border of the pancreas).",
      venousDrainage:
        "Splenic Vein courses posterior to the pancreas and merges with the Superior Mesenteric Vein to form the Hepatic Portal Vein.",
      nerveSupply:
        "Celiac plexus sympathetic fibers (cause smooth-muscle/vascular contraction during exercise/hemorrhage); diaphragmatic irritation triggers Kehr's sign via left phrenic nerve (C3–C5).",
    },
    embryologyAndHistology:
      "Uniquely among lymphoid organs, the spleen develops from MESODERMAL mesenchymal cells inside the dorsal mesogastrium around week 5 (explaining its notched anterior border). Histologically has no cortex/medulla organization—only red and white pulp.",
    clinicalConditions: [
      "Splenic Rupture & Hemoperitoneum: Most frequently injured abdominal organ in blunt trauma; irritation of left diaphragm causes referred left shoulder pain (Kehr's sign).",
      "Splenomegaly: Pathologic enlargement seen in portal hypertension (cirrhosis), malaria, kala-azar (visceral leishmaniasis), typhoid, infectious mononucleosis (EBV), and leukemias.",
      "Overwhelming Post-Splenectomy Infection (OPSI): Loss of splenic opsonization creates lifelong risk of severe sepsis from encapsulated organisms (SHiN: S. pneumoniae, H. influenzae type B, N. meningitidis).",
      "Autosplenectomy (Sickle Cell Disease): Repeated sickling infarcts shrink the spleen into a tiny fibrotic nub by adolescence, revealing Howell–Jolly bodies on blood smears.",
    ],
    quickFacts: [
      "Pathognomonic blood smear finding of absent/non-functional spleen: Howell–Jolly bodies (small round nuclear DNA remnants inside RBCs).",
      "Asplenic patients MUST receive vaccinations against encapsulated bacteria (Pneumococcus, Meningococcus, Hib).",
      "Normal spleen follows the '1–3–5–7–9–11' rule: ~1×3×5 inches thick/wide/long, weighs ~7 oz (~200 g), lies deep to ribs 9–11.",
      "Kehr's sign: Blood irritating the left hemidiaphragm causes sharp referred pain at the tip of the left shoulder.",
      "Unlike lymph nodes, the spleen has NO cortex/medulla and NO afferent lymphatic vessels.",
    ],
  },
  {
    id: "thyroid",
    name: "Thyroid Gland",
    system: "Endocrine & Immune",
    subtitle: "Butterfly-shaped master regulator of basal metabolism",
    image: HUMAN_BODY_IMAGES.thyroid,
    whatIsIt:
      "The largest purely endocrine gland (~20–25 g), a highly vascular bilobed butterfly-shaped organ built from millions of spherical follicles filled with iodinated glycoprotein colloid (thyroglobulin) alongside interspersed calcitonin-secreting C cells.",
    location:
      "Anterior neck wrapped tightly around the anterolateral trachea just inferior to the thyroid cartilage ('Adam's apple') at vertebral levels C5–T1, with its central isthmus overlying tracheal rings 2–4.",
    purpose:
      "To set the basal metabolic rate (oxygen consumption and heat production) of nearly every body tissue, drive normal skeletal growth and fetal/infant brain myelination, heighten sympathetic responsiveness, and help buffer elevated blood calcium.",
    keyMetrics: [
      { label: "Adult Weight", value: "~20–25 g (15–30 g)" },
      { label: "Stored Hormone Reserve", value: "~2–3 months supply in colloid" },
      { label: "T₄ vs. T₃ Secretion Ratio", value: "~90% T₄ · ~10% T₃ (T₃ 4× active)" },
      { label: "Plasma Protein Binding", value: ">99% bound (mainly to TBG)" },
      { label: "Normal TSH / Free T₄", value: "TSH ~0.4–4.0 mIU/L" },
      { label: "Follicle Cell Shape", value: "Simple cuboidal (columnar when active)" },
    ],
    howItWorks: [
      "HPT Axis Trigger: Hypothalamic TRH stimulates anterior pituitary thyrotropes to secrete TSH, binding GPCRs on thyroid follicular cells.",
      "Iodide Trapping & Organification: Follicular cells actively import dietary I⁻ via Na⁺/I⁻ symporter (NIS), oxidize it via thyroid peroxidase (TPO) + H₂O₂, and attach iodine onto tyrosine rings of colloid thyroglobulin (forming MIT and DIT).",
      "Coupling & Release: TPO couples MIT + DIT → T₃ and DIT + DIT → T₄ inside colloid; on TSH demand, follicular cells endocytose colloid droplets, cleave T₃/T₄ in lysosomes, and release them into fenestrated capillaries.",
      "Peripheral Activation & Nuclear Action: Peripheral tissues (liver, kidney) convert T₄ → active T₃ via 5'-deiodinase; T₃ enters target cell nuclei to bind thyroid receptors, increasing Na⁺/K⁺ ATPase, mitochondrial density, β-adrenergic receptors, and O₂/heat output.",
      "Negative Feedback & Calcium Loop: Free T₃/T₄ suppresses pituitary TSH and hypothalamic TRH; separately, high blood Ca²⁺ triggers parafollicular C cells to release calcitonin, inhibiting bone osteoclasts.",
    ],
    types: [
      {
        name: "Thyroxine (T₄) vs. Triiodothyronine (T₃)",
        description:
          "T₄ (4 iodines, ~7-day half-life, ~90% of output) acts mainly as a stable circulating prohormone; T₃ (3 iodines, ~1-day half-life, 3–4× more potent) binds target nuclear receptors directly.",
      },
      {
        name: "Two Thyroid Endocrine Cell Types",
        description:
          "Follicular cells (endoderm, form follicle spheres, secrete iodine-dependent T₃/T₄) vs. Parafollicular / C cells (neural crest ultimobranchial body, lie between follicles, secrete calcitonin).",
      },
      {
        name: "Hypothyroidism vs. Hyperthyroidism",
        description:
          "Hypothyroidism (cold intolerance, weight gain, bradycardia, dry skin, constipation, lethargy) vs. Hyperthyroidism (heat intolerance, weight loss despite appetite, tachycardia, tremor, exophthalmos in Graves').",
      },
      {
        name: "Antagonistic Calcium Pair (Calcitonin vs. PTH)",
        description:
          "Calcitonin ('tones Ca²⁺ down' via thyroid C cells) inhibits osteoclasts when Ca²⁺ is high; PTH (from 4 posterior parathyroid glands) raises low blood Ca²⁺ via bone resorption, renal conservation & calcitriol.",
      },
    ],
    overview:
      "Wrapping around the anterior upper trachea below the larynx, the thyroid traps dietary iodide to manufacture T₃ and T₄—the master governors of basal metabolic rate, thermogenesis, and neurodevelopment—while housing parafollicular C cells and posterior parathyroid glands for calcium control.",
    keyFunctions: [
      "Elevates basal metabolic rate (calorigenic effect), O₂ consumption, and core body heat via Na⁺/K⁺ ATPase upregulation.",
      "Drives crucial axonal growth, synaptogenesis, and myelination in fetal and neonatal brains (and potentiates GH for bone elongation).",
      "Increases cardiac output, heart rate, and systolic BP by upregulating myocardial β₁-adrenergic receptors.",
      "Accelerates intestinal glucose absorption, lipolysis, and cholesterol clearance (LDL receptor expression).",
      "Secretes calcitonin to gently buffer spikes in serum calcium.",
    ],
    parts: [
      {
        name: "Left & Right Lobes + Isthmus (and Occasional Pyramidal Lobe)",
        location: "Lateral to larynx/trachea; isthmus over tracheal rings 2–4",
        function:
          "Enclosed in pretracheal fascia so the gland visibly moves upward when swallowing; pyramidal lobe (~50% people) marks the embryonic thyroglossal duct path.",
      },
      {
        name: "Thyroid Follicles & Thyroglobulin Colloid",
        location: "Millions of spherical hollow microscopic sacs",
        function:
          "Simple cuboidal follicular cells synthesize thyroglobulin into the central colloid lumen—making the thyroid the ONLY endocrine gland with massive extracellular hormone storage.",
        clinicalNote:
          "Dietary iodine deficiency drops T₃/T₄, removing negative feedback so chronically high TSH hyper-stimulates gland growth (endemic goiter).",
      },
      {
        name: "Parafollicular (C) Cells",
        location: "Embedded singly or in small nests beside follicles",
        function:
          "Sense elevated serum Ca²⁺ directly and secrete calcitonin to suppress bone osteoclasts and promote renal Ca²⁺ excretion.",
        clinicalNote:
          "Malignancy of C cells (medullary thyroid carcinoma) raises serum calcitonin.",
      },
      {
        name: "Four Parathyroid Glands (Superior & Inferior Pairs)",
        location: "Embedded on posterior capsule of thyroid lobes",
        function:
          "Chief cells secrete Parathyroid Hormone (PTH) in response to low serum Ca²⁺—stimulating osteoclasts, activating renal vitamin D (calcitriol), increasing renal Ca²⁺ uptake, and wasting phosphate.",
        clinicalNote:
          "Accidental removal during thyroidectomy causes dangerous hypocalcemia and tetany (carpopedal spasm, Chvostek/Trousseau signs).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Exceptionally rich flow (~5 mL/g/min): Superior Thyroid Arteries (from External Carotid) + Inferior Thyroid Arteries (from Thyrocervical Trunk of Subclavian).",
      venousDrainage:
        "Superior & Middle Thyroid Veins → Internal Jugular Vein; Inferior Thyroid Veins → Left Brachiocephalic Vein.",
      nerveSupply:
        "Cervical sympathetic ganglia (vasomotor tone). Crucial surgical neighbors: Recurrent Laryngeal Nerves (posteriorly—injury causes hoarseness) & External Branch of Superior Laryngeal Nerve.",
    },
    embryologyAndHistology:
      "Follicular epithelium descends as an endodermal diverticulum from the tongue base (foramen cecum) via the thyroglossal duct during weeks 3–7; C cells migrate from the 4th pharyngeal pouch / neural crest. Parathyroids arise from 3rd (inferior) and 4th (superior) pharyngeal pouches.",
    clinicalConditions: [
      "Endemic Simple Goiter: Thyroid enlargement due to iodine deficiency (preventable with iodized salt).",
      "Graves' Disease: IgG autoantibodies stimulate TSH receptors, causing hyperthyroidism, diffuse goiter, warm sweaty skin, and infiltrative exophthalmos.",
      "Hashimoto's Thyroiditis: Autoimmune anti-TPO/thyroglobulin lymphocytic destruction—most common cause of hypothyroidism in iodine-replete regions.",
      "Cretinism & Myxedema: Congenital hypothyroidism causing severe intellectual disability & dwarfism (cretinism) vs. adult severe hypothyroidism with mucopolysaccharide edema (myxedema).",
      "Hypoparathyroid Tetany: Severe hypocalcemia increasing neuronal Na⁺ permeability and causing painful muscle spasms and laryngospasm.",
    ],
    quickFacts: [
      "Thyroid hormones are derived from the amino acid TYROSINE + IODINE—yet unlike catecholamines (water-soluble), they act lipophilically inside the cell nucleus like steroid hormones!",
      "Swallowing moves the thyroid gland UPWARD because pretracheal fascia tethers it to the larynx/cricoid cartilage.",
      "Iodine (~150 μg/day needed in adults) is essential—Wolff–Chaikoff effect briefly shuts off synthesis during sudden extreme iodine overload.",
      "Hyperthyroidism drops serum cholesterol (higher LDL receptors); Hypothyroidism raises serum cholesterol.",
      "Calcitonin is optional for adult calcium survival, whereas PTH is strictly essential to prevent fatal hypocalcemic tetany.",
    ],
  },
  {
    id: "adrenal-glands",
    name: "Adrenal Glands",
    system: "Endocrine & Immune",
    subtitle: "Suprarenal glands of stress response, blood pressure, and electrolytes",
    image: HUMAN_BODY_IMAGES.adrenalGlands,
    whatIsIt:
      "A pair of golden-yellowish retroperitoneal endocrine glands (~4–5 g each) uniquely housing two distinct glands inside one capsule: an outer mesodermal steroid-producing cortex (~80–90%) and an inner neural-crest catecholamine-secreting medulla (~10–20%).",
    location:
      "Inside the perirenal fascia capping the superomedial pole of each kidney at T12–L1; the right gland is pyramidal (behind IVC/liver) while the left is crescent-shaped (posterior to stomach/pancreas).",
    purpose:
      "To orchestrate both immediate 'fight-or-flight' survival surges and prolonged metabolic stress adaptation, preserve blood volume, sodium, potassium, and blood pressure homeostasis, and supply auxiliary sex steroids.",
    keyMetrics: [
      { label: "Weight per Gland", value: "~4–5 g (~5 × 3 × 1 cm)" },
      { label: "Cortex vs. Medulla Share", value: "~85% Cortex · ~15% Medulla" },
      { label: "Medulla Output Ratio", value: "~80% Epinephrine · ~20% Norepi" },
      { label: "Cortisol Peak Time", value: "~6:00–8:00 AM (circadian rhythm)" },
      { label: "Steroid Precursor", value: "Cholesterol (lipid-soluble hormones)" },
      { label: "Cortex Layer Mnemonic", value: "GFR (Salt · Sugar · Sex)" },
    ],
    howItWorks: [
      "Acute Emergency (SAM Axis — Medulla): Hypothalamic stress signals fire directly down preganglionic sympathetic splanchnic nerves (releasing ACh) onto medullary chromaffin cells, dumping epinephrine and norepinephrine straight into blood within seconds.",
      "Fight-or-Flight Effects: Epinephrine accelerates heart rate (β₁), dilates bronchioles and skeletal muscle arterioles (β₂), constricts skin/gut vessels (α₁), and mobilizes liver glycogen & adipose fatty acids for instant ATP.",
      "Chronic Stress (HPA Axis — Fasciculata): Hypothalamic CRH → Pituitary ACTH → stimulates Zona Fasciculata to convert cholesterol into Cortisol, sustaining blood glucose via hepatic gluconeogenesis, mobilizing amino acids, stabilizing BP, and dampening excessive immune inflammation.",
      "Salt & Blood Pressure Loop (RAAS — Glomerulosa): Low renal perfusion triggers Renin → Angiotensin II → stimulates Zona Glomerulosa (alongside high plasma K⁺) to secrete Aldosterone, causing renal principal cells to save Na⁺/water and excrete K⁺ & H⁺.",
    ],
    types: [
      {
        name: "Zona Glomerulosa (Outer Cortex — ~15%)",
        description:
          "Arched cell clusters producing Mineralocorticoids (Aldosterone) under Angiotensin II and hyperkalemia control ('Salt').",
      },
      {
        name: "Zona Fasciculata (Middle Cortex — ~75%)",
        description:
          "Spongy lipid-filled cords producing Glucocorticoids (Cortisol & corticosterone) under hypothalamic CRH–pituitary ACTH control ('Sugar').",
      },
      {
        name: "Zona Reticularis (Inner Cortex — ~10%)",
        description:
          "Branching cords producing weak adrenal Androgens (DHEA & androstenedione) responsible for axillary/pubic hair in females and early adrenarche ('Sex').",
      },
      {
        name: "Adrenal Medulla (Inner Core — ~10–20%)",
        description:
          "Modified postganglionic sympathetic ganglion (chromaffin cells lacking axons) releasing Epinephrine (~80%) & Norepinephrine (~20%) via PNMT enzyme activated by cortical cortisol.",
      },
    ],
    overview:
      "Perched atop both kidneys, the adrenal glands combine a cholesterol-derived steroid cortex (regulating Na⁺/K⁺, blood pressure, glucose, immunity, and androgens) with a sympathetic neural medulla (driving rapid fight-or-flight adrenaline surges).",
    keyFunctions: [
      "Saves Na⁺ and water while excreting K⁺ and H⁺ via aldosterone to defend extracellular fluid volume and BP.",
      "Maintains fasting blood glucose, protein/fat mobilization, vascular catecholamine sensitivity, and anti-inflammatory restraint via cortisol.",
      "Contributes precursor androgens (DHEA) important for female libido and pubic/axillary hair development.",
      "Amplifies systemic sympathetic emergency responses for seconds-to-minutes via circulating epinephrine and norepinephrine.",
    ],
    parts: [
      {
        name: "Fibrous Capsule & Zona Glomerulosa",
        location: "Outermost cortical layer",
        function:
          "Expresses aldosterone synthase (absent in deeper zones) to convert corticosterone into aldosterone—maintaining plasma Na⁺, K⁺, and arterial blood pressure.",
        clinicalNote:
          "Aldosterone-secreting adenoma (Conn's syndrome) causes resistant hypertension and hypokalemia.",
      },
      {
        name: "Zona Fasciculata",
        location: "Thickest middle cortical layer (rich in lipid droplets)",
        function:
          "Produces cortisol (permissive for norepinephrine vasoconstriction, stimulates hepatic PEPCK gluconeogenesis, inhibits phospholipase A₂/cytokines to suppress inflammation).",
        clinicalNote:
          "Abrupt cessation of chronic steroid therapy causes life-threatening adrenal crisis due to HPA suppression.",
      },
      {
        name: "Zona Reticularis",
        location: "Deepest cortical layer bordering medulla",
        function:
          "Synthesizes DHEA/DHEAS (converted peripherally into testosterone and estrogens).",
        clinicalNote:
          "21-hydroxylase enzyme deficiency (CAH) shunts cortisol precursors into this zone, causing virilization and salt-wasting.",
      },
      {
        name: "Adrenal Medulla (Chromaffin Cells)",
        location: "Central vascular core receiving cortisol-rich cortical blood",
        function:
          "Cortisol flowing inward induces PNMT enzyme inside chromaffin cells, methylating norepinephrine into epinephrine before storage in chromaffin granules.",
        clinicalNote:
          "Pheochromocytoma causes episodic severe hypertension, pounding headache, sweating, and palpitations.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Three arterial sources: Superior Suprarenal (inferior phrenic), Middle Suprarenal (abdominal aorta), and Inferior Suprarenal (renal artery) feeding cortical capillaries that drain inward to the medulla.",
      venousDrainage:
        "Asymmetric single central vein per gland: Right Adrenal Vein drains directly (short!) into IVC; Left Adrenal Vein drains into Left Renal Vein.",
      nerveSupply:
        "Directly innervated by Preganglionic Sympathetic myelinated fibers (greater splanchnic nerve T5–T9) bypassing sympathetic chain ganglia to synapse on medullary chromaffin cells.",
    },
    embryologyAndHistology:
      "Dual origin: Adrenal Cortex arises from intermediate MESODERM (coelomic epithelium near urogenital ridge), whereas Adrenal Medulla arises from NEURAL CREST ectoderm (sympathoadrenal progenitors). Cortical cells exhibit abundant smooth ER and tubular mitochondrial cristae typical of steroidogenesis.",
    clinicalConditions: [
      "Cushing's Syndrome: Prolonged excess cortisol causing moon facies, buffalo hump, central obesity, purple abdominal striae, thin skin, hypertension, and hyperglycemia.",
      "Addison's Disease (Primary Adrenal Insufficiency): Autoimmune or TB destruction of cortex causing hypotension, hyponatremia, hyperkalemia, fatigue, and bronze skin hyperpigmentation (excess POMC → MSH + ACTH).",
      "Pheochromocytoma: Catecholamine-secreting medullary tumor causing paroxysmal hypertensive crisis and tachycardia.",
      "Congenital Adrenal Hyperplasia (21-Hydroxylase Deficiency): Lack of cortisol/aldosterone with excess ACTH driving androgen excess.",
    ],
    quickFacts: [
      "Cortex layer mnemonic (outside → inside): G-F-R = Glomerulosa (Salt / Aldosterone), Fasciculata (Sugar / Cortisol), Reticularis (Sex / DHEA).",
      "Venous blood flows FROM cortex INTO medulla so concentrated cortisol can turn on epinephrine synthesis!",
      "Unlike Cushing's syndrome, primary Addison's disease causes skin hyperpigmentation because low cortisol removes negative feedback on pituitary POMC (splitting into ACTH + MSH).",
      "Aldosterone secretion is controlled primarily by RAAS (Angiotensin II) and high serum K⁺—NOT by pituitary ACTH.",
      "Medullary chromaffin cells are essentially postganglionic sympathetic neurons without axons, releasing adrenaline directly into blood.",
    ],
  },
  {
    id: "eyes",
    name: "Eyes",
    system: "Sensory",
    subtitle: "Photoreceptive organs converting light into vision",
    image: HUMAN_BODY_IMAGES.eyes,
    whatIsIt:
      "Paired spherical optical and neural camera-like organs (~24 mm diameter) enclosed within a three-tunic wall (fibrous sclera/cornea, vascular uvea, and neural retina) filled with aqueous humor anteriorly and gel-like vitreous humor posteriorly.",
    location:
      "Suspended inside the protective bony orbits of the skull, padded by orbital fat, lubricated by the lacrimal apparatus, and steered precisely by six extraocular muscles.",
    purpose:
      "To capture and refract incoming light sharply onto the retinal photoreceptors, automatically regulate light intensity and near/far focus, and encode color, contrast, depth, and motion for cortical sight.",
    keyMetrics: [
      { label: "Eyeball Diameter", value: "~24 mm (axial length)" },
      { label: "Cornea vs. Lens Power", value: "Cornea ~43 D (70%) · Lens ~15–20 D" },
      { label: "Rods vs. Cones Count", value: "~120M Rods · ~6M Cones per retina" },
      { label: "Normal Intraocular Pressure", value: "~10–21 mmHg (aqueous humor)" },
      { label: "Extraocular Muscles", value: "6 per eye (CN III, IV, VI)" },
      { label: "Visual Wavelength Range", value: "~380–750 nm (visible spectrum)" },
    ],
    howItWorks: [
      "Refraction & Pupil Control: Light bends sharply at the air–cornea interface (~70% power), passes through the iris pupil (sphincter pupillae constricts in bright light via CN III; dilator pupillae opens in dim light via sympathetics), and is fine-tuned by the lens.",
      "Near Accommodation: For close reading (<6 m), parasympathetic CN III contracts the ring-like ciliary muscle, slackening suspensory zonular fibers so the elastic lens bulges rounder and increases refractive power.",
      "Phototransduction: Photons strike 11-cis-retinal (vitamin A derivative) bound to opsin in rods/cones, straightening it to all-trans-retinal; paradoxically, light HYPERPOLARIZES photoreceptors (closing cGMP Na⁺/Ca²⁺ channels) and stops tonic glutamate release.",
      "Retinal Signal Encoding: Bipolar and ganglion cells organize center-surround receptive fields and send action potentials via the Optic Nerve (CN II).",
      "Visual Pathway to Cortex: Nasal retinal fibers cross at the Optic Chiasm while temporal fibers stay ipsilateral → Optic Tract → Lateral Geniculate Nucleus (Thalamus) → Optic Radiations → Primary Visual Cortex (Occipital lobe, V1).",
    ],
    types: [
      {
        name: "Three Tunics (Wall Layers)",
        description:
          "1. Outer Fibrous Tunic (Sclera + transparent Cornea), 2. Middle Vascular Tunic / Uvea (Choroid + Ciliary body + Iris), and 3. Inner Neural Tunic (Pigmented epithelium + Neural Retina).",
      },
      {
        name: "Rods (~120M) vs. Cones (~6M)",
        description:
          "Rods use Rhodopsin, occupy peripheral retina, detect dim light (scotopic black/white vision) with high convergence; Cones use Blue/Green/Red photopsins, cluster at the Fovea Centralis, and mediate sharp daylight color vision.",
      },
      {
        name: "Refractive Errors (Emmetropia vs. Ametropia)",
        description:
          "Myopia (eyeball too long / too strong lens → focuses IN FRONT of retina → fixed by Concave lens), Hyperopia (too short → focuses BEHIND retina → Convex lens), Astigmatism (uneven cornea → Cylindrical lens), Presbyopia (aging stiff lens).",
      },
      {
        name: "Aqueous Humor vs. Vitreous Body",
        description:
          "Aqueous humor is continuously secreted by ciliary processes, circulates through pupil to anterior chamber, and drains via Trabecular Meshwork → Canal of Schlemm; Vitreous humor is a permanent avascular gel formed before birth.",
      },
    ],
    overview:
      "Housed in the bony orbits, the eyes act as dual living optical systems—refracting visible light across the cornea and adjustable lens onto retinal rods and cones, then transmitting binocular signals to the occipital cortex.",
    keyFunctions: [
      "Focuses distant and near visual scenes sharply onto the fovea via ciliary accommodation.",
      "Adjusts pupillary aperture dynamically to balance retinal sensitivity and depth of field.",
      "Transduces photons into graded electrical potentials across rods (night/motion) and cones (color/acuity).",
      "Maintains spherical optical geometry and nourishes avascular cornea/lens via aqueous humor circulation.",
      "Produces stereoscopic 3D depth perception through binocular visual cortex overlap and coordinated eye movements.",
    ],
    parts: [
      {
        name: "Cornea & Sclera (plus Conjunctiva)",
        location: "Outermost fibrous shell",
        function:
          "Tough collagenous sclera maintains shape and anchors muscles; crystal-clear avascular cornea provides ~70% of refraction and triggers the blink reflex (CN V1 afferent, CN VII efferent).",
        clinicalNote:
          "Because the cornea lacks blood vessels, corneal transplants enjoy high immune privilege without systemic rejection.",
      },
      {
        name: "Iris, Pupil & Ciliary Body (Uvea)",
        location: "Anterior vascular tunic + dark posterior Choroid",
        function:
          "Choroid absorbs stray light and nourishes outer retina; ciliary body holds lens zonules and produces aqueous humor; pigmented iris regulates pupil diameter.",
        clinicalNote:
          "Blocked aqueous drainage into Canal of Schlemm spikes intraocular pressure (>21 mmHg), damaging the optic nerve (glaucoma).",
      },
      {
        name: "Crystalline Lens & Zonular Fibers",
        location: "Behind iris",
        function:
          "Transparent avascular biconvex protein-rich structure (crystallins) altering curvature for near/far focus.",
        clinicalNote:
          "Progressive protein aggregation/clouding causes cataracts—the leading reversible cause of blindness globally.",
      },
      {
        name: "Retina, Macula Lutea & Fovea Centralis",
        location: "Inner posterior lining",
        function:
          "Retinal pigment epithelium absorbs scattered light and recycles vitamin A; Fovea centralis (purely cones, inner layers pushed aside) delivers razor-sharp central acuity.",
        clinicalNote:
          "Separation of neural retina from pigmented epithelium (retinal detachment) starves photoreceptors, causing flashes and 'curtain' vision loss.",
      },
      {
        name: "Optic Disc (Blind Spot) & Lacrimal Apparatus",
        location: "Medial posterior retina & superolateral orbit",
        function:
          "Optic disc marks exit of 1.2M retinal ganglion axons (no photoreceptors); lacrimal gland produces lysozyme-rich tears sweeping medially into nasolacrimal duct.",
      },
      {
        name: "Six Extraocular Muscles",
        location: "Orbital apex (annulus of Zinn) inserting onto sclera",
        function:
          "Superior, Inferior, Medial, Lateral recti + Superior & Inferior obliques ('LR6 SO4 R3': Lateral rectus = CN VI, Superior oblique = CN IV, remaining 4 + levator palpebrae = CN III).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Ophthalmic Artery (branch of Internal Carotid) → Central Retinal Artery (inner retina, visible on fundoscopy) + Ciliary Arteries (choroid & outer photoreceptors).",
      venousDrainage:
        "Central Retinal Vein and Vortex Veins → Superior & Inferior Ophthalmic Veins → Cavernous Sinus.",
      nerveSupply:
        "Vision: Optic nerve (CN II). Extraocular muscles: CN III, IV, VI. Corneal touch/pain: Ophthalmic V1. Pupil constriction & accommodation: Parasympathetic CN III (Edinger–Westphal); Pupil dilation: Sympathetic T1.",
    },
    embryologyAndHistology:
      "Retina and optic nerve grow out directly from forebrain diencephalon (neuroectoderm — making retina & CN II true CNS tissue wrapped in meninges!), Lens and corneal epithelium derive from surface ectoderm (lens placode), and sclera/choroid/extraocular muscles derive from neural crest & mesoderm.",
    clinicalConditions: [
      "Glaucoma (Open- & Closed-Angle): Raised intraocular pressure crushing retinal ganglion axons at the optic disc (irreversible peripheral tunnel vision loss).",
      "Cataract: Lens clouding (UV exposure, aging, diabetes, steroids) causing glare and blurred vision.",
      "Age-Related Macular Degeneration (AMD) & Diabetic Retinopathy: Loss of sharp central foveal vision or leaky retinal microaneurysms.",
      "Night Blindness (Nyctalopia) & Color Blindness: Vitamin A deficiency impairing rod rhodopsin vs. X-linked recessive red/green cone defect.",
    ],
    quickFacts: [
      "Eye muscle innervation formula: 'LR6 SO4, all others 3' (Lateral Rectus = CN VI, Superior Oblique = CN IV, SR/IR/MR/IO = CN III).",
      "The Retina & Optic Nerve (CN II) are actually forward extensions of the brain surrounded by all 3 meninges and CSF—so raised ICP causes optic disc swelling (papilledema).",
      "Photoreceptors are DEPOLARIZED in the dark ('dark current') and HYPERPOLARIZE when struck by light!",
      "At the Fovea Centralis, blood vessels and bipolar/ganglion cell layers part aside so light hits densely packed cones directly without scattering.",
      "Lens and cornea lack blood vessels entirely to maintain perfect optical transparency.",
    ],
  },
  {
    id: "ears",
    name: "Ears",
    system: "Sensory",
    subtitle: "Dual sensory organs for hearing (audition) and balance (equilibrium)",
    image: HUMAN_BODY_IMAGES.ears,
    whatIsIt:
      "Paired mechanosensory organs divided into three continuous compartments—air-filled outer and middle ears and fluid-filled inner ear labyrinths—housing the body's smallest bones (ossicles) and specialized hair-cell mechanoreceptors.",
    location:
      "Outer pinna protrudes laterally from the temporal region; the tympanic cavity, ossicles, cochlea, and vestibular labyrinth are sculpted deep inside the dense petrous temporal bone.",
    purpose:
      "To gather, impedance-match, and transduce airborne acoustic pressure waves into pitch- and loudness-coded neural hearing, while simultaneously sensing gravity, linear motion, and 3D head rotation for equilibrium and gaze stabilization.",
    keyMetrics: [
      { label: "Audible Frequency Range", value: "20 Hz – 20,000 Hz (speech 300–3,000)" },
      { label: "Ossicle Pressure Gain", value: "~20–22× amplification (lever + area)" },
      { label: "Smallest Human Bone", value: "Stapes (~2.8–3 mm long)" },
      { label: "Perilymph vs. Endolymph", value: "Na⁺-rich (CSF-like) vs. K⁺-rich" },
      { label: "Semicircular Canals", value: "3 orthogonal planes (90° apart)" },
      { label: "Pain / Damage Threshold", value: ">85 dB chronic · ~120–130 dB pain" },
    ],
    howItWorks: [
      "Acoustic Capture: Outer pinna channels sound waves down the S-shaped ear canal, vibrating the taut tympanic membrane (eardrum).",
      "Impedance Matching: Three middle-ear ossicles (Malleus → Incus → Stapes) concentrate eardrum force onto the tiny oval window (~1/17th area) with a ~1.3× lever gain—amplifying pressure ~20× so airborne energy transfers smoothly into dense cochlear fluid.",
      "Tonotopic Frequency Mapping: Stapes movement creates fluid pressure waves in cochlear perilymph; high frequencies (>10 kHz) peak near the stiff, narrow oval-window base, while low frequencies (<200 Hz) travel all the way to the wide, floppy helicotrema apex.",
      "Hair-Cell Transduction: Vibration of the basilar membrane shears outer/inner hair cell stereocilia against the overlying tectorial membrane, popping open tip-link K⁺ channels; K⁺ rushes in from K⁺-rich endolymph, releasing glutamate onto CN VIII cochlear fibers.",
      "Vestibular Balance Encoding: Rotational head acceleration bends hair cells inside the crista ampullaris of the 3 semicircular canals (dynamic equilibrium), whereas gravity/tilting slides dense CaCO₃ otolith crystals over maculae in the utricle and saccule (static equilibrium).",
    ],
    types: [
      {
        name: "Three Anatomical Compartments",
        description:
          "Outer Ear (Pinna, External acoustic meatus, outer Tympanic membrane), Middle Ear (Tympanic cavity, 3 Ossicles, Tensor tympani & Stapedius muscles, Eustachian tube), and Inner Ear (Cochlea, Vestibule, 3 Semicircular canals).",
      },
      {
        name: "Three Cochlear Fluid Ducts",
        description:
          "Scala Vestibuli (perilymph, begins at oval window) & Scala Tympani (perilymph, ends at round window) sandwiching the central Scala Media / Cochlear Duct (K⁺-rich endolymph + Organ of Corti).",
      },
      {
        name: "Static vs. Dynamic Equilibrium",
        description:
          "Static & linear acceleration (elevator, head tilt): Utricle (horizontal) & Saccule (vertical) maculae weighted by otoliths. Dynamic rotational acceleration (nodding/shaking head): Anterior, Posterior & Lateral semicircular canals.",
      },
      {
        name: "Conductive vs. Sensorineural Hearing Loss",
        description:
          "Conductive loss (outer/middle ear block: cerumen impaction, otitis media effusion, perforated drum, otosclerosis) vs. Sensorineural loss (cochlear hair cell damage from noise/aging/aminoglycosides or CN VIII lesion).",
      },
    ],
    overview:
      "Housed largely within the petrous temporal bone, the ear combines mechanical air-to-fluid acoustic amplification with fluid-wave hair-cell transduction to deliver both high-resolution hearing and 3-axis spatial equilibrium.",
    keyFunctions: [
      "Collects sound directionally and amplifies airborne pressure vibrations into cochlear fluid waves.",
      "Analyzes sound frequency (pitch by basilar location) and amplitude (loudness by firing rate).",
      "Equalizes middle-ear pressure with ambient air via the Eustachian (auditory) tube.",
      "Monitors head position relative to gravity and 3D rotational motion to maintain posture and vestibulo-ocular reflex (VOR).",
      "Protects inner ear hair cells from sustained loud noise via the stapedius & tensor tympani acoustic reflex.",
    ],
    parts: [
      {
        name: "Pinna (Auricle), External Auditory Canal & Tympanic Membrane",
        location: "External side of head to eardrum (~2.5 cm canal)",
        function:
          "Elastic cartilage pinna localizes sound; canal hairs & ceruminous (modified sweat) glands secrete antimicrobial earwax; cone-shaped eardrum converts air pressure waves to mechanical motion.",
      },
      {
        name: "Auditory Ossicles (Malleus, Incus, Stapes) & Tympanic Muscles",
        location: "Air-filled middle ear cavity",
        function:
          "Hammer, anvil, and stirrup bridge eardrum to oval window; tensor tympani (CN V3) & stapedius (CN VII) dampen excessive noise vibrations.",
        clinicalNote:
          "Bell's palsy (CN VII lesion) paralyzes the stapedius muscle, causing painful sensitivity to everyday loud sounds (hyperacusis).",
      },
      {
        name: "Eustachian (Pharyngotympanic) Tube",
        location: "Connects middle ear to nasopharynx",
        function:
          "Normally closed; opens briefly during swallowing or yawning to equalize air pressure across the eardrum.",
        clinicalNote:
          "Shorter, flatter tube in infants explains why colds rapidly lead to middle ear infections (otitis media).",
      },
      {
        name: "Cochlea & Organ of Corti",
        location: "Snail-shaped (~2.5–2.75 turns) anterior inner ear",
        function:
          "Organ of Corti rests on the basilar membrane—housing 1 row of inner hair cells (true sensory transducers, ~95% CN VIII afferents) and 3 rows of electromotile outer hair cells (sharpen tuning).",
        clinicalNote:
          "Outer hair cells at the high-frequency base are first destroyed by loud noise or aging (presbycusis).",
      },
      {
        name: "Vestibular Apparatus (Utricle, Saccule & 3 Semicircular Canals)",
        location: "Posterior inner ear",
        function:
          "Detects head tilt, gravity, and angular rotation—coordinating eye tracking (VOR) and upright balance via CN VIII vestibular division.",
        clinicalNote:
          "Dislodged otolith crystals floating into a semicircular canal trigger benign paroxysmal positional vertigo (BPPV).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Outer/Middle ear: Posterior auricular, superficial temporal & maxillary arteries. Inner ear: Labyrinthine Artery (branch of AICA / basilar artery—an end artery sensitive to stroke).",
      venousDrainage:
        "External jugular, pterygoid venous plexus, and superior petrosal/transverse dural sinuses.",
      nerveSupply:
        "Hearing & Balance: Vestibulocochlear nerve (CN VIII). Eardrum sensation: CN V3 (outer) & CN IX (inner). Muscles: Tensor tympani (CN V3), Stapedius (CN VII).",
    },
    embryologyAndHistology:
      "External auditory meatus forms from 1st pharyngeal cleft; middle ear cavity & Eustachian tube form from 1st pharyngeal pouch; Malleus & Incus from 1st arch (Meckel's cartilage); Stapes from 2nd arch (Reichert's cartilage); Inner ear arises from ectodermal otic placode/vesicle.",
    clinicalConditions: [
      "Otitis Media: Fluid/pus accumulation behind a bulging erythematous eardrum causing earache and conductive hearing loss.",
      "BPPV & Ménière's Disease: Episodic vertigo caused by loose canaliths (BPPV) vs. excess endolymph pressure causing triad of vertigo, tinnitus & fluctuating hearing loss.",
      "Otosclerosis: Pathologic bony fixation of the stapes footplate onto the oval window causing progressive conductive deafness.",
      "Presbycusis & Noise-Induced Hearing Loss: Irreversible death of cochlear hair cells (mammalian cochlear hair cells do NOT regenerate).",
    ],
    quickFacts: [
      "Unlike nearly all other extracellular fluids, cochlear ENDOLYMPH is uniquely high in K⁺ (~150 mM) and low in Na⁺—providing the electrochemical battery for hair cell depolarization.",
      "Round window bulges outward whenever the stapes pushes the oval window inward because inner-ear fluid is incompressible.",
      "Rinne & Weber tuning-fork tests distinguish conductive loss (bone conduction > air conduction) from sensorineural loss.",
      "Middle ear ossicles are already full adult size at birth!",
      "Vestibulo-ocular reflex (VOR) keeps vision locked steady while walking by moving eyes equal and opposite to head turns.",
    ],
  },
  {
    id: "skin",
    name: "Skin",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Largest organ and protective outer barrier",
    image: HUMAN_BODY_IMAGES.skin,
    whatIsIt:
      "The body's largest organ (~1.5–2 m² area, ~12–15% of total body weight), forming the cutaneous membrane of the integumentary system built from an avascular keratinized epidermis anchored to a vascular, nerve-rich dermis over subcutaneous fat.",
    location:
      "Covers the entire exterior surface of the human body, blending smoothly into wet mucous membranes at the lips, eyelids, nostrils, urethra, vagina, and anus.",
    purpose:
      "To provide a waterproof, antimicrobial, UV-filtering physical shield, maintain core temperature homeostasis, synthesize vitamin D₃ precursor, gather high-resolution tactile/pain/thermal cues, and excrete minor wastes.",
    keyMetrics: [
      { label: "Surface Area / Total Mass", value: "~1.5–2.0 m² / ~4–5 kg (~15% wt)" },
      { label: "Epidermal Turnover Time", value: "~28–30 days (basal → corneum)" },
      { label: "Surface Acid Mantle pH", value: "pH ~4.5–5.5 (inhibits bacteria)" },
      { label: "Epidermis Thickness", value: "~0.05 mm (eyelid) to ~1.5 mm (sole)" },
      { label: "Sweat Gland Count", value: "~2–4 million eccrine glands" },
      { label: "Max Sweat Cooling Rate", value: "Up to ~1–2 L/hour in heat" },
    ],
    howItWorks: [
      "Continuous Barrier Renewal: Mitotic stem cells in the stratum basale divide upward through spinosum and granulosum, filling with cross-linked keratin and glycolipid lamellar granules before dying into tough, flat, waterproof corneocytes at the stratum corneum.",
      "Melanin Photoprotection: Basal melanocytes synthesize brown/black eumelanin or red pheomelanin from tyrosine (via tyrosinase) and transfer melanosomes to keratinocytes, forming protective UV-absorbing 'umbrellas' over cell nuclei.",
      "Thermoregulation: When core temperature rises, hypothalamic preoptic neurons dilate dermal arteriovenous shunts (radiation/convection) and trigger cholinergic sympathetic sweating from eccrine glands (evaporative cooling); when cold, arterioles constrict and arrector pili contract.",
      "Vitamin D₃ Synthesis: Solar UVB photons (290–315 nm) cleave 7-dehydrocholesterol in deep epidermis into cholecalciferol (vitamin D₃), which liver and kidneys subsequently convert into active calcitriol for calcium absorption.",
      "Somatosensory Transduction: Meissner's corpuscles (light touch/texture), Pacinian corpuscles (deep pressure/vibration), Merkel discs (shape/edges), Ruffini endings (stretch), and free nerve endings (pain & temperature) encode tactile reality.",
    ],
    types: [
      {
        name: "Five Epidermal Strata ('Come, Let's Get Sun Burned')",
        description:
          "Deep → Superficial: Stratum Basale (mitotic stem cells), Spinosum (desmosomes & Langerhans cells), Granulosum (keratohyalin & waterproofing lipids), Lucidum (thick skin ONLY), and Corneum (15–30 dead keratin layers).",
      },
      {
        name: "Thick (Glabrous) Skin vs. Thin (Hairy) Skin",
        description:
          "Thick skin (palms & soles only: 5 layers including stratum lucidum, thick stratum corneum, friction ridges, NO hair or sebaceous glands) vs. Thin skin (4 layers, covers rest of body, has hair follicles & sebaceous glands).",
      },
      {
        name: "Four Epidermal Cell Types",
        description:
          "Keratinocytes (~90%, physical keratin barrier), Melanocytes (~8%, neural-crest pigment cells), Langerhans cells (bone-marrow-derived dendritic immune sentinels), and Merkel cells (tactile mechanoreceptors).",
      },
      {
        name: "Cutaneous Glands (Eccrine, Apocrine & Sebaceous)",
        description:
          "Eccrine (merocrine watery cooling sweat all over), Apocrine (axilla/groin/areola, lipid/protein secretion broken down by bacteria to cause body odor, active at puberty), and Sebaceous (holocrine oily sebum lubricating hair/skin).",
      },
    ],
    overview:
      "The body's largest organ, forming the frontline barrier between internal physiology and the outside world. Through stratified keratinization, melanin shielding, immune sentinels, vascular shunting, sweat glands, and cutaneous nerve endings, skin protects, cools, senses, and synthesizes vitamin D.",
    keyFunctions: [
      "Forms mechanical, waterproof (glycolipid), acidic (pH 4.5–5.5), and innate immune (defensins, Langerhans cells) barriers.",
      "Prevents overheating or hypothermia via dermal blood flow control and eccrine evaporative sweating.",
      "Initiates vitamin D₃ synthesis from 7-dehydrocholesterol under UVB sunlight.",
      "Provides dense sensory feedback (fine touch, pressure, vibration, heat, cold, itch, pain).",
      "Provides an expandable blood reservoir (~5% of total blood volume in dermal venous plexus).",
    ],
    parts: [
      {
        name: "Epidermis (Avascular Stratified Squamous Epithelium)",
        location: "Outermost skin layer",
        function:
          "Continuously regenerates from stratum basale, manufactures waterproofing keratin and UV-blocking melanin, and mounts early immune alerts via Langerhans cells.",
        clinicalNote:
          "Psoriasis accelerates epidermal transit from ~28 days down to ~3–5 days, creating silvery scaly plaques.",
      },
      {
        name: "Dermis (Papillary & Reticular Layers)",
        location: "Thick vascularized connective tissue layer beneath basement membrane",
        function:
          "Superficial papillary dermis (loose CT, dermal papillae creating unique fingerprints, capillary loops, Meissner's corpuscles) + deep reticular dermis (dense irregular collagen/elastin along Langer's cleavage lines, Pacinian corpuscles, glands, hair bulbs).",
        clinicalNote:
          "Over-stretching tears reticular dermis collagen, leaving stretch marks (striae); sun damage breaks elastin causing wrinkles.",
      },
      {
        name: "Hypodermis (Superficial Fascia / Subcutaneous Fat)",
        location: "Beneath dermis, superficial to deep muscle fascia",
        function:
          "Adipose and loose connective tissue providing thermal insulation, shock padding, energy storage, and rapid vascular absorption for subcutaneous injections (e.g., insulin).",
      },
      {
        name: "Hair Follicles, Arrector Pili & Nails",
        location: "Epidermal invaginations anchored in dermis",
        function:
          "Hair shafts protect scalp from UV/impact and sense light airflow; sympathetic arrector pili muscles raise hair ('goosebumps'); hard keratin nail plates shield fingertips and enhance fine grip.",
      },
      {
        name: "Cutaneous Sensory Receptors",
        location: "Dermal–epidermal junction & deep dermis",
        function:
          "Meissner's (light touch/low frequency), Pacinian (onion-like capsule for deep pressure/high-frequency vibration), Merkel (sustained texture), Ruffini (skin stretch), and free nerve endings (thermo/nociception).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Deep Cutaneous Plexus (dermis–hypodermis border) sends vertical vessels up to the Subpapillary Plexus in dermal papillae; Epidermis is strictly AVASCULAR (nourished by diffusion).",
      venousDrainage:
        "Subpapillary and deep dermal venous plexuses drain into superficial and deep systemic veins.",
      nerveSupply:
        "Cutaneous sensory branches of spinal nerves and Trigeminal nerve (CN V for face); Sympathetic postganglionic fibers innervate dermal arterioles (adrenergic), arrector pili, and eccrine sweat glands (uniquely cholinergic ACh!).",
    },
    embryologyAndHistology:
      "Dual origin: Epidermis, hair, nails, and skin glands arise from surface ECTODERM (melanocytes migrate in from NEURAL CREST); Dermis and hypodermis arise from MESODERM (dermatome & lateral plate).",
    clinicalConditions: [
      "Burns (1st, 2nd, 3rd Degree): Epidermal erythema (1st), painful blistering into dermis (2nd), and painless charred full-thickness destruction requiring grafting (3rd — assessed via 'Rule of Nines').",
      "Acne Vulgaris: Androgen-driven sebum excess + follicular hyperkeratosis + Cutibacterium acnes inflammation.",
      "Atopic Dermatitis (Eczema) & Psoriasis: Barrier-defective allergic inflammation vs. T-cell-driven hyperproliferative plaques.",
      "Skin Cancers (BCC, SCC, Melanoma): Basal cell carcinoma (most common, pearly papule, rarely metastasizes), Squamous cell carcinoma, and Melanoma (deadliest, ABCDE warning signs).",
    ],
    quickFacts: [
      "Eccrine sweat glands are innervated by SYMPATHETIC postganglionic fibers—yet uniquely release ACETYLCHOLINE (not norepinephrine)!",
      "All humans have roughly the SAME number of melanocytes; skin color differences reflect melanosome size, melanin type, and transfer/degradation rate.",
      "Albinism results from defective tyrosinase enzyme (melanocytes are present in normal numbers, just unable to make melanin).",
      "Fingerprints (epidermal ridges) form over dermal papillae by fetal week 16 and remain unchanged for life.",
      "Skin pigmentation changes signal systemic health: cyanosis (blue = hypoxia), jaundice (yellow = bilirubin), pallor (anemia/shock), erythema (fever/inflammation).",
    ],
  },
  {
    id: "skeleton",
    name: "Skeletal System (Bones)",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Living structural framework, organ shield, and mineral bank",
    image: HUMAN_BODY_IMAGES.skeleton,
    whatIsIt:
      "A living, metabolically active endoskeleton of 206 bones, articular & costal cartilages, joints, and fibrous ligaments—built from an organic collagen matrix (osteoid, ~35% for tensile strength) mineralized with inorganic calcium hydroxyapatite crystals (~65% for compressive rigidity).",
    location:
      "Forms the internal scaffolding throughout the head, neck, and trunk (80-bone Axial skeleton) and the upper and lower extremities with their girdles (126-bone Appendicular skeleton).",
    purpose:
      "To maintain upright posture, encase delicate vital organs, provide rigid lever arms for muscles to generate locomotion, house red bone marrow for lifelong blood-cell creation, and regulate systemic calcium and phosphate balance.",
    keyMetrics: [
      { label: "Adult vs. Infant Bones", value: "206 adult · ~270–300 infant" },
      { label: "Axial vs. Appendicular", value: "80 Axial · 126 Appendicular" },
      { label: "Calcium & Phosphate Share", value: "~99% body Ca²⁺ · ~85% PO₄³⁻" },
      { label: "Vertebral Formula", value: "C7 · T12 · L5 · S5(1) · Co4(1) = 33(26)" },
      { label: "Rib Pairs (True/False/Float)", value: "12 pairs (7 True, 3 False, 2 Floating)" },
      { label: "Annual Bone Remodeling", value: "~5–10% of adult skeleton/year" },
    ],
    howItWorks: [
      "Biomechanical Leverage: Muscles contract across movable synovial joints using bones as Class I, II, or III levers to amplify speed, range, or mechanical force.",
      "Continuous Remodeling (Wolff's Law): Multinucleated osteoclasts acid-dissolve old micro-cracked mineral matrix, followed by osteoblasts secreting fresh osteoid collagen that mineralizes—thickening bones specifically along lines of repeated mechanical load.",
      "Calcium Homeostasis: Low serum Ca²⁺ triggers PTH → stimulates osteoblasts to signal osteoclasts via RANKL to release Ca²⁺ into blood; high Ca²⁺ triggers calcitonin to restrain osteoclasts.",
      "Endochondral Bone Growth: In children, chondrocytes divide and ossify along epiphyseal growth plates to lengthen long bones until sex steroids fuse the plates into epiphyseal lines after puberty.",
      "Hematopoiesis: Red bone marrow inside spongy trabeculae of sternum, ribs, vertebrae, ilium, and proximal femur/humerus generates ~2.5 billion RBCs and billions of WBCs/platelets daily.",
    ],
    types: [
      {
        name: "Five Bone Shapes",
        description:
          "Long (femur, humerus, phalanges — levers), Short (carpals, tarsals — stability), Flat (cranium, sternum, ribs, scapula — organ protection & marrow), Irregular (vertebrae, hip bones, sphenoid), and Sesamoid (patella, pisiform — tendon pulleys).",
      },
      {
        name: "Axial (80) vs. Appendicular (126)",
        description:
          "Axial: 22 Skull + 6 Ear ossicles + 1 Hyoid + 26 Vertebrae + 25 Thoracic cage (sternum + 24 ribs). Appendicular: 4 Pectoral girdle + 60 Upper limbs + 2 Pelvic coxal bones + 60 Lower limbs.",
      },
      {
        name: "Joint Structural & Functional Classes",
        description:
          "Fibrous/Synarthrosis (skull sutures, gomphoses — immovable), Cartilaginous/Amphiarthrosis (pubic symphysis, intervertebral discs — slightly movable), and Synovial/Diarthrosis (hinge, ball-and-socket, pivot, saddle, condyloid, gliding — freely movable).",
      },
      {
        name: "Three Cartilage Types",
        description:
          "Hyaline (most common: articular surfaces, costal ribs, nose, trachea), Elastic (epiglottis, outer ear pinna), and Fibrocartilage (highest tensile shock absorber: intervertebral discs, knee menisci, pubic symphysis).",
      },
    ],
    overview:
      "Comprising 206 adult bones organized into the central Axial (80) and mobile Appendicular (126) divisions, the skeleton combines light trabecular bone and dense cortical osteons to shield organs, anchor muscles, mint blood cells, and bank minerals.",
    keyFunctions: [
      "Provides rigid internal structural support against gravity and anchors soft organs.",
      "Shields vital CNS and thoracic/pelvic organs (cranium, spinal canal, rib cage, pelvis).",
      "Creates mechanical levers across synovial joints for locomotion and manipulation.",
      "Manufactures erythrocytes, leukocytes, and platelets inside red bone marrow (hematopoiesis) and stores triglycerides in yellow marrow.",
      "Serves as the body's dynamic mineral bank (~99% of Ca²⁺, ~85% of phosphate) and secretes osteocalcin hormone.",
    ],
    parts: [
      {
        name: "Skull (8 Cranial + 14 Facial Bones), Hyoid & Ossicles",
        location: "Head and upper neck",
        function:
          "8 cranial bones enclose the brain (frontal, 2 parietal, 2 temporal, occipital, sphenoid, ethmoid); 14 facial bones form orbits, nose, and jaws (only mandible is freely movable); U-shaped hyoid anchors tongue muscles (only bone NOT articulating with another bone).",
        clinicalNote:
          "Weak pterion junction overlies the middle meningeal artery—temple trauma risks epidural hematoma.",
      },
      {
        name: "Vertebral Column & Thoracic Cage (Sternum + 12 Rib Pairs)",
        location: "Posterior midline axis and chest wall",
        function:
          "33 vertebrae (26 adult bones) separated by shock-absorbing intervertebral discs protect the spinal cord; sternum (manubrium, body, xiphoid) and 12 rib pairs shield heart and lungs while expanding during inspiration.",
      },
      {
        name: "Appendicular Girdles & Limbs (Pectoral, Pelvic, Arms, Legs)",
        location: "Clavicle/Scapula, Hip bone (Ilium/Ischium/Pubis), Humerus/Radius/Ulna, Femur/Tibia/Fibula",
        function:
          "Clavicle is the only horizontal long bone linking upper limb to axial sternum; deep pelvic acetabulum sacrifices some mobility for heavy weight-bearing stability.",
        clinicalNote:
          "Clavicle is the most frequently fractured bone in the body; femoral neck fractures risk avascular necrosis of the femoral head.",
      },
      {
        name: "Compact (Cortical) vs. Spongy (Trabecular) Bone & Periosteum",
        location: "Diaphysis outer wall vs. Epiphyses / flat bone diploë",
        function:
          "Compact bone packs microscopic cylindrical Osteons (Haversian canals + concentric lamellae + canaliculi); spongy bone forms lightweight stress-aligned trabeculae holding red marrow. Fibrous periosteum supplies pain nerves, vessels, and fracture-healing stem cells.",
      },
      {
        name: "Four Bone Cell Types",
        location: "Periosteum, endosteum, and lacunae",
        function:
          "Osteoprogenitor stem cells → Osteoblasts (lay down osteoid matrix & mineralize) → Osteocytes (mechanosensors trapped in lacunae) vs. Osteoclasts (macrophage-lineage multinucleated cells dissolving bone matrix).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Nutrient Artery piercing the diaphysis to feed marrow & inner cortex + Metaphyseal/Epiphyseal arteries + Periosteal arteries supplying outer third of compact bone.",
      venousDrainage:
        "Nutrient veins and emissary diploic veins draining into regional systemic veins.",
      nerveSupply:
        "Bone marrow and mineralized matrix have sparse nerves, whereas the outer PERIOSTEUM is densely packed with sensory pain fibers (explaining sharp bone-fracture pain) alongside sympathetic vasomotor nerves.",
    },
    embryologyAndHistology:
      "Arises from MESODERM (somite sclerotomes → axial; lateral plate → limbs; neural crest → facial bones) via two pathways: Intramembranous ossification (flat skull bones & clavicle directly from mesenchyme) and Endochondral ossification (most long/axial bones replacing a hyaline cartilage model).",
    clinicalConditions: [
      "Osteoporosis: Imbalanced osteoclast > osteoblast remodeling thinning trabeculae and raising hip, wrist, and vertebral compression fracture risk.",
      "Osteoarthritis vs. Rheumatoid Arthritis: Progressive wear-and-tear breakdown of hyaline articular cartilage (asymmetrical, worse with use) vs. autoimmune synovial pannus destruction (symmetrical morning stiffness).",
      "Rickets (Children) & Osteomalacia (Adults): Vitamin D deficiency impairing calcium absorption and leaving soft unmineralized osteoid (bowed legs).",
      "Gout & Paget's Disease: Monosodium urate crystal arthritis (commonly 1st MTP 'podagra') vs. chaotic disordered bone remodeling.",
    ],
    quickFacts: [
      "Mnemonic for 8 Cranial Bones: 'PEST OF' — Parietal (2), Ethmoid (1), Sphenoid (1), Temporal (2), Occipital (1), Frontal (1).",
      "Carpal bones mnemonic (8 wrist bones): 'Some Lovers Try Positions That They Can't Handle' (Scaphoid, Lunate, Triquetrum, Pisiform, Trapezium, Trapezoid, Capitate, Hamate).",
      "Femur is the longest, heaviest, and strongest bone (~1/4 of height); Stapes is the smallest; Hyoid is the only non-articulating bone.",
      "Synovial joints are freely movable because hyaline articular cartilage lacks blood vessels/nerves and slides effortlessly on hyaluronic-acid-rich synovial fluid.",
      "Fracture healing sequence: Hematoma → Fibrocartilaginous soft callus → Bony hard callus → Osteoclastic remodeling.",
    ],
  },
  {
    id: "muscles",
    name: "Muscular System",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Contractile tissues powering movement, posture, and heat production",
    image: HUMAN_BODY_IMAGES.muscles,
    whatIsIt:
      "A contractile tissue system comprising ~640–650 named skeletal muscles (~40–45% of adult body mass) along with involuntary cardiac and smooth muscle tissues powered by ATP-driven sliding actin and myosin protein filaments.",
    location:
      "Skeletal muscles span joints throughout head, trunk, and limbs anchored via collagenous tendons/aponeuroses; cardiac muscle forms the heart wall; smooth muscle wraps hollow viscera and blood vessels.",
    purpose:
      "To convert chemical ATP energy into directional mechanical tension—driving locomotion, breathing, posture, speech, heartbeat, vascular tone, peristalsis, and ~85% of core body heat.",
    keyMetrics: [
      { label: "Named Skeletal Muscles", value: "~640–650 muscles (~40% body wt)" },
      { label: "Body Heat Contribution", value: "~85% of resting & exercise heat" },
      { label: "Contractile Unit", value: "Sarcomere (Z-disc to Z-disc, ~2.2 μm)" },
      { label: "Neuromuscular Transmitter", value: "Acetylcholine (ACh → Nicotinic Nm)" },
      { label: "Trigger Ion", value: "Calcium (Ca²⁺ binding Troponin C)" },
      { label: "Largest / Smallest / Strongest", value: "Gluteus max · Stapedius · Masseter" },
    ],
    howItWorks: [
      "Excitation at Neuromuscular Junction (NMJ): A somatic α-motor neuron action potential opens voltage-gated Ca²⁺ channels, releasing ACh onto nicotinic receptors on the motor end plate, depolarizing the sarcolemma and deep T-tubules.",
      "Excitation–Contraction Coupling: T-tubule voltage sensors (DHPR) mechanically pull open RyR1 Ca²⁺ release channels on the sarcoplasmic reticulum (SR), flooding the sarcoplasm with Ca²⁺.",
      "Cross-Bridge Sliding Filament Cycle: Ca²⁺ binds Troponin C, shifting Tropomyosin off actin's myosin-binding sites; energized Myosin heads (holding ADP + Pᵢ) bind actin, execute the power stroke (pulling thin actin filaments toward the M-line), and shorten the sarcomere.",
      "ATP Detachment & Relaxation: Fresh ATP binds myosin to break the cross-bridge (lack of ATP causes rigor mortis); when neural firing stops, SERCA ATPase pumps Ca²⁺ back into the SR so troponin–tropomyosin re-covers actin.",
      "Energy Systems: Muscles burn immediate ATP + Creatine Phosphate (0–15 s), anaerobic glycolysis producing lactate (15 s–2 min), and mitochondrial aerobic oxidation (endurance).",
    ],
    types: [
      {
        name: "Skeletal Muscle (Voluntary, Striated)",
        description:
          "Long cylindrical unbranched fibers with multiple peripheral nuclei and clear A/I striations; requires somatic motor nerve input (no spontaneous firing); forms fast-twitch or endurance muscles.",
      },
      {
        name: "Cardiac Muscle (Involuntary, Striated)",
        description:
          "Short branched fibers with 1–2 central nuclei, rich mitochondria, and Intercalated Discs (desmosomes + gap junctions) functioning as an electrical syncytium with pacemaker automaticity.",
      },
      {
        name: "Smooth Muscle (Involuntary, Non-Striated)",
        description:
          "Spindle-shaped single-nucleus cells lacking sarcomeres/troponin (uses Calmodulin + MLCK instead); resists fatigue during sustained tonic contraction in gut, vessels, airways, bladder, and uterus.",
      },
      {
        name: "Three Skeletal Fiber Types (I, IIa, IIb/x)",
        description:
          "Type I (Slow oxidative / Red: high myoglobin & mitochondria, marathon posture); Type IIa (Fast oxidative-glycolytic); Type IIx/b (Fast glycolytic / White: large diameter, anaerobic power sprinting, fatigues rapidly).",
      },
    ],
    overview:
      "Comprising over 600 voluntary skeletal muscles plus involuntary cardiac and smooth tissues, the muscular system transforms ATP into mechanical force through sarcomere actin–myosin cross-bridging—enabling movement, posture, circulation, organ motility, and thermogenesis.",
    keyFunctions: [
      "Generates coordinated agonist/antagonist joint torque for walking, breathing, grasping, and facial expression.",
      "Maintains tonic upright posture and stabilizes mobile joints (e.g., rotator cuff).",
      "Generates ~85% of body heat through basal tone, exercise, and involuntary hypothalamic shivering.",
      "Squeezes deep limb veins (skeletal muscle pump) and lymphatics back toward the heart.",
      "Protects abdominal viscera (rectus abdominis, obliques) and forms voluntary sphincters (urethral, anal).",
    ],
    parts: [
      {
        name: "Connective Tissue Wrappings (Epimysium, Perimysium, Endomysium) & Tendons",
        location: "Whole muscle → Fascicles → Individual muscle fibers",
        function:
          "Three nested collagenous sheaths transmit cumulative contractile force smoothly into rope-like tendons or flat aponeuroses anchored to bone periosteum.",
        clinicalNote:
          "Overuse inflammation of a tendon sheath causes tendinitis; complete tear of the Achilles tendon prevents plantarflexion.",
      },
      {
        name: "Sarcolemma, T-Tubules & Sarcoplasmic Reticulum (Triad)",
        location: "Muscle fiber membrane & internal Ca²⁺ cisternae",
        function:
          "T-tubules conduct surface action potentials deep into the cell simultaneously, flanked by two SR terminal cisternae storing concentrated Ca²⁺ (bound to calsequestrin).",
      },
      {
        name: "Sarcomere Architecture (Z-disc, A-band, I-band, H-zone, M-line)",
        location: "Repeating ~2.2 μm units inside myofibrils",
        function:
          "Thick Myosin filaments form dark A-band; thin Actin (+ Troponin & Tropomyosin) anchor at Z-discs forming light I-band; giant Titin spring centers myosin.",
        clinicalNote:
          "During contraction, A-band length NEVER changes while I-band and H-zone narrow ('HIZ shrinks, A stays').",
      },
      {
        name: "Neuromuscular Junction (Motor Unit)",
        location: "Synapse between one α-motor neuron and all muscle fibers it innervates",
        function:
          "Small motor units (3–10 fibers/neuron) allow fine precision in eye/finger muscles; large motor units (1,000+ fibers/neuron) generate massive power in thigh/back muscles.",
        clinicalNote:
          "Botulinum toxin blocks presynaptic ACh release (flaccid paralysis); curare & myasthenia gravis block postsynaptic ACh receptors.",
      },
      {
        name: "Muscle Spindles & Golgi Tendon Organs",
        location: "Intrafusal belly fibers & myotendinous junctions",
        function:
          "Muscle spindles detect stretch/length to trigger protective stretch reflexes; Golgi tendon organs detect excessive tension to trigger protective relaxation.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Rich intramuscular capillary networks (especially dense in red Type I posture fibers) dilate massively during exercise via local adenosine, CO₂, H⁺, K⁺, and NO.",
      venousDrainage:
        "Valved deep veins accompanying arteries (venae comitantes) use muscle contractions to pump blood back toward the heart.",
      nerveSupply:
        "Skeletal muscle: Somatic α-motor neurons (excitation only — never inhibitory) & γ-motor neurons; Cardiac & Smooth muscle: Autonomic sympathetic/parasympathetic plus local pacemakers/hormones.",
    },
    embryologyAndHistology:
      "Skeletal muscles derive from paraxial MESODERM (somite myotomes) via fusion of mononucleate myoblasts into multinucleate syncytia; cardiac and smooth muscles derive from splanchnic mesoderm (except iris muscles from neuroectoderm!).",
    clinicalConditions: [
      "Myasthenia Gravis: Autoantibodies attacking postsynaptic nicotinic ACh receptors at the NMJ, causing fatigable muscle weakness (ptosis, diplopia) improving with rest or AChE inhibitors.",
      "Duchenne Muscular Dystrophy: X-linked recessive absence of structural Dystrophin protein, causing progressive myofiber tearing and pseudohypertrophy of calves.",
      "Tetanus & Botulism: Clostridium tetani blocks inhibitory spinal interneurons (rigid spastic lockjaw); C. botulinum blocks NMJ ACh release (flaccid paralysis).",
      "Malignant Hyperthermia & Rhabdomyolysis: Hypermetabolic RyR1 Ca²⁺ dump triggered by anesthetics vs. massive muscle breakdown spilling myoglobin that clogs kidney tubules.",
    ],
    quickFacts: [
      "Sarcomere contraction rule: A-band = ALWAYS constant; I-band, H-zone, and Z-to-Z distance = SHORTEN.",
      "Rigor mortis sets in 3–4 hours after death because ATP is required to DETACH myosin heads from actin, not just to cock them!",
      "Smooth muscle lacks troponin entirely—Ca²⁺ binds Calmodulin → activates Myosin Light Chain Kinase (MLCK) for slow, ATP-efficient tone.",
      "Sartorius (thigh) is the longest muscle; Stapedius (middle ear) is the smallest; Gluteus maximus is the largest by mass; Masseter exerts the highest bite force.",
      "Cori cycle in the liver converts muscle anaerobic lactate back into fresh glucose during recovery.",
    ],
  },
  {
    id: "female-reproductive-system",
    name: "Female Reproductive System",
    system: "Reproductive",
    subtitle: "Complete anatomy & physiology of oogenesis, fertilization, and gestation",
    image: HUMAN_BODY_IMAGES.femaleReproductiveSystem,
    whatIsIt:
      "An integrated system of internal pelvic reproductive organs (paired ovaries, fallopian/uterine tubes, uterus, cervix, vagina), supporting ligaments, and external genitalia (vulva) plus mammary glands, orchestrated cyclically by the hypothalamic–pituitary–ovarian (HPO) axis.",
    location:
      "Internal organs occupy the true pelvic cavity directly posterior to the urinary bladder and anterior to the rectum; external vulva occupies the anterior perineum.",
    purpose:
      "To generate haploid female gametes (oocytes), secrete cyclic estrogen and progesterone for reproduction and bone/cardiovascular health, host fertilization and 9-month fetal gestation, and deliver and nourish newborn offspring.",
    keyMetrics: [
      { label: "Mean Menstrual Cycle", value: "~28 days (ovulation ~Day 14)" },
      { label: "Primary Oocytes at Birth / Puberty", value: "~1–2M birth · ~300–400K puberty" },
      { label: "Total Lifetime Ovulations", value: "~400–450 mature oocytes" },
      { label: "Normal Vaginal Flora pH", value: "pH 3.8–4.5 (Lactobacillus lactic acid)" },
      { label: "Usual Fertilization Site", value: "Ampulla of Fallopian (Uterine) Tube" },
      { label: "Normal Gestation Length", value: "~40 weeks (280 days from LMP)" },
    ],
    howItWorks: [
      "Follicular Phase (Days 1–14): Hypothalamic pulsatile GnRH stimulates pituitary FSH and LH; FSH recruits ovarian follicles whose granulosa cells aromatize theca androgens into estradiol, rebuilding the uterine endometrium (proliferative phase).",
      "Ovulation (~Day 14): Sustained high estradiol switches from negative to POSITIVE feedback on the pituitary, triggering a sharp LH surge that completes Meiosis I (extruding 1st polar body) and ruptures the Graafian follicle to release a Metaphase-II secondary oocyte.",
      "Luteal Phase (Days 15–28): LH converts the empty follicle into the corpus luteum, secreting abundant progesterone (plus estrogen) to mature lush, glycogen-rich uterine glands (secretory phase) ready for embryo implantation.",
      "Fertilization & Implantation: Fimbriae sweep the oocyte into the tube; in the ampulla, sperm penetration triggers cortical reaction (blocking polyspermy) and Meiosis II completion. The dividing zygote → morula → blastocyst implants (~Day 6–7) and secretes hCG to rescue the corpus luteum until the placenta takes over (~week 10).",
      "Menstruation (If No Fertilization): Corpus luteum involutes into white corpus albicans after ~14 days; plunging progesterone/estrogen constricts spiral arteries, shedding the endometrial stratum functionalis.",
    ],
    types: [
      {
        name: "Internal Organs vs. External Genitalia (Vulva)",
        description:
          "Internal: Ovaries, Fallopian tubes, Uterus, Cervix, Vagina. External Vulva: Mons pubis, Labia majora/minora, Clitoris (homologous to glans penis), Vestibule, Bartholin & Skene glands.",
      },
      {
        name: "Ovarian Follicle Maturation Stages",
        description:
          "Primordial follicle (single flat granulosa) → Primary → Secondary (theca & zona pellucida) → Antral/Graafian (fluid antrum, cumulus oophorus) → Ovulation → Corpus luteum → Corpus albicans.",
      },
      {
        name: "Three Phases of the Uterine (Endometrial) Cycle",
        description:
          "1. Menstrual Phase (Days 1–5, shedding functionalis), 2. Proliferative Phase (Days 6–14, estrogen thickens glands & spiral arteries), and 3. Secretory Phase (Days 15–28, progesterone prepares receptive decidua).",
      },
      {
        name: "Three Layers of the Uterine Wall",
        description:
          "Outer Perimetrium (visceral peritoneum), thick Middle Myometrium (3 smooth-muscle layers stretching in pregnancy and contracting via oxytocin/prostaglandins in labor), and Inner Endometrium (stratum functionalis + permanent stratum basalis).",
      },
    ],
    overview:
      "Comprising internal pelvic organs (ovaries, fallopian tubes, uterus, cervix, vagina) and the external vulva under cyclic HPO-axis hormonal control, the female reproductive system coordinates oogenesis, cyclic endometrial preparation, fertilization, pregnancy, and parturition.",
    keyFunctions: [
      "Produces haploid oocytes via oogenesis and releases one mature secondary oocyte monthly (~Day 14).",
      "Secretes estrogen (proliferative repair, secondary sex traits, bone protection) and progesterone (secretory stability, pregnancy maintenance, thermogenic shift).",
      "Provides ciliated tubal transport and metabolic environment for fertilization and early cleavage.",
      "Nurtures embryonic/fetal growth inside an expandable myometrial chamber and expels the infant during labor.",
      "Maintains antimicrobial acidic vaginal barrier (pH ~4) via commensal Lactobacillus flora.",
    ],
    parts: [
      {
        name: "External Genitalia (Vulva) & Bartholin Glands",
        location: "Perineum anterior to anus",
        function:
          "Labia shield urethral/vaginal openings; erectile clitoris & vestibular bulbs provide rich sensory response; Bartholin (greater vestibular) glands secrete lubricating mucus during arousal.",
        clinicalNote:
          "Obstruction of a Bartholin duct causes painful labial cyst or abscess.",
      },
      {
        name: "Ovaries (Cortex & Medulla)",
        location: "Lateral pelvic wall (ovarian fossa), suspended by suspensory & ovarian ligaments",
        function:
          "Outer cortex houses all follicles and corpora lutea/albicantia; inner vascular medulla nourishes stroma. Two-cell steroidogenesis: Theca cells (LH) make androgens → Granulosa cells (FSH, aromatase) convert them to estradiol.",
        clinicalNote:
          "Follicles peak during fetal life (~6–7M at 20 weeks gestation)—no new oogonia form after birth.",
      },
      {
        name: "Uterine (Fallopian) Tubes (Infundibulum, Ampulla, Isthmus)",
        location: "Upper lateral uterine cornua arching toward ovaries",
        function:
          "Finger-like fimbriae sweep the ovulated egg in; wide ampulla hosts fertilization; ciliated peg-cell epithelium and peristalsis guide the early embryo to the uterus over ~3–4 days.",
        clinicalNote:
          "Tubal scarring from pelvic inflammatory disease (PID) risks ectopic tubal implantation—a rupture emergency.",
      },
      {
        name: "Uterus (Fundus, Body, Cavity) & Ligaments",
        location: "Central pelvis (normally anteverted & anteflexed over bladder)",
        function:
          "Endometrial stratum functionalis sheds monthly while deep stratum basalis regenerates it; broad, round, cardinal, and uterosacral ligaments + levator ani pelvic floor prevent prolapse.",
        clinicalNote:
          "Benign myometrial smooth-muscle tumors (uterine fibroids / leiomyomas) are the most common pelvic tumors in reproductive-age women.",
      },
      {
        name: "Cervix & Squamocolumnar Transformation Zone",
        location: "Inferior fibromuscular uterine neck protruding into upper vagina",
        function:
          "Under estrogen (mid-cycle), cervical mucus becomes thin, watery, stretchy ('spinnbarkeit') to welcome sperm; under progesterone, it forms a thick protective mucus plug sealing out microbes.",
        clinicalNote:
          "The squamocolumnar transformation zone is the primary target of high-risk HPV and the exact region sampled by Pap smears.",
      },
      {
        name: "Vagina, Vaginal Fornices & Pelvic Floor",
        location: "Distensible fibromuscular canal between bladder and rectum",
        function:
          "Lined by non-keratinized stratified squamous epithelium rich in glycogen—fermented by Lactobacillus into lactic acid (pH 3.8–4.5) to suppress pathogens.",
        clinicalNote:
          "Posterior vaginal fornix sits directly against the rectouterine Pouch of Douglas (lowest point of peritoneal cavity).",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Ovarian Arteries (directly from abdominal aorta) + Uterine & Vaginal Arteries (from anterior division of Internal Iliac Artery — crucial: uterine artery crosses ABOVE the ureter 'water under the bridge').",
      venousDrainage:
        "Uterovaginal plexus → Internal Iliac Veins. Ovarian pampiniform plexus: Right ovarian vein → IVC; Left ovarian vein → Left Renal Vein.",
      nerveSupply:
        "Upper uterus/ovaries: Sympathetic T10–L1 & Parasympathetic S2–S4 via uterovaginal plexus; Lower vagina & vulva: Somatic Pudendal Nerve (S2–S4 — target of pudendal nerve block in childbirth).",
    },
    embryologyAndHistology:
      "Ovaries arise from intermediate mesoderm (genital ridge); Absence of SRY/AMH allows Paramesonephric (Müllerian) ducts to fuse distally into Fallopian tubes, Uterus, Cervix, and upper 1/3 Vagina, while the Urogenital Sinus forms the lower 2/3 Vagina.",
    clinicalConditions: [
      "Ectopic Pregnancy: Blastocyst implantation outside the uterine cavity (>95% in fallopian tube ampulla), causing unilateral pelvic pain, missed period, and risk of life-threatening rupture.",
      "Polycystic Ovary Syndrome (PCOS): Elevated LH/FSH ratio, insulin resistance, hyperandrogenism, anovulation, and subcapsular ovarian cysts.",
      "Endometriosis & Uterine Fibroids: Ectopic endometrial glands responding to hormones (cyclic pain, adhesions) vs. benign estrogen-sensitive myometrial leiomyomas.",
      "Cervical Dysplasia & Carcinoma: HPV (especially strains 16 & 18) driving premalignant changes at the transformation zone—highly preventable via HPV vaccine & Pap screening.",
      "Pelvic Inflammatory Disease (PID): Ascending Chlamydia or Neisseria gonorrhoeae infection risking tubal scarring and infertility.",
    ],
    quickFacts: [
      "Meiosis arrests TWICE in females: Primary oocytes pause in Prophase I until ovulation, and Secondary oocytes pause in Metaphase II until sperm fertilization!",
      "Human chorionic gonadotropin (hCG) secreted by syncytiotrophoblast shares the exact same α-subunit as LH/FSH/TSH and rescues the corpus luteum for the first ~8–10 weeks of pregnancy.",
      "Surgical rule: 'Water under the bridge' — the uterine artery crosses SUPERIOR to the ureter near the cervix.",
      "Luteal phase is consistently ~14 days long; variation in overall menstrual cycle length comes from the FOLLICULAR phase.",
      "Menopause (cessation of menses for 12 months, avg age ~51) occurs when ovarian follicles are depleted—causing estrogen to fall and FSH/LH to rise sharply.",
    ],
  },
];
