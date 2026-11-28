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

export interface OrganSubPart {
  name: string;
  location?: string;
  function: string;
  clinicalNote?: string;
}

export interface HumanBodyPart {
  id: string;
  name: string;
  system: BodySystem;
  subtitle: string;
  /**
   * Path to the image inside `website/public/`.
   * Drop your image files in `website/public/images/human-body/` using these filenames
   * (or update the `image` path below to match your file extension).
   */
  image: string;
  overview: string;
  keyFunctions: string[];
  parts: OrganSubPart[];
  quickFacts: string[];
}

export const BODY_SYSTEMS: Array<"All" | BodySystem> = [
  "All",
  "Nervous",
  "Cardiovascular",
  "Respiratory",
  "Digestive",
  "Urinary",
  "Endocrine & Immune",
  "Reproductive",
  "Sensory",
  "Musculoskeletal & Integumentary",
];

export const HUMAN_BODY_PARTS: HumanBodyPart[] = [
  {
    id: "brain",
    name: "Brain",
    system: "Nervous",
    subtitle: "Command center of the central nervous system",
    image: "/images/human-body/brain.jpg",
    overview:
      "Located inside the cranial cavity and protected by the skull, meninges, and cerebrospinal fluid (CSF), the brain is the control center of the human body. It integrates sensory input, directs voluntary and involuntary actions, and governs cognition, memory, and homeostasis.",
    keyFunctions: [
      "Processes sensory information (vision, hearing, touch, taste, smell).",
      "Coordinates voluntary movement, posture, and fine motor skills.",
      "Regulates vital autonomic functions (breathing, heart rate, blood pressure).",
      "Controls higher cognitive functions: memory, language, reasoning, and emotion.",
    ],
    parts: [
      {
        name: "Cerebrum (Cerebral Cortex)",
        location: "Largest superior region; divided into left & right hemispheres",
        function:
          "Frontal lobe: executive function, speech (Broca's area), motor control. Parietal lobe: somatosensory processing. Temporal lobe: hearing, memory, language comprehension (Wernicke's area). Occipital lobe: vision.",
        clinicalNote: "Stroke in motor cortex causes contralateral paralysis.",
      },
      {
        name: "Cerebellum",
        location: "Posterior cranial fossa, beneath occipital lobes",
        function:
          "Coordinates smooth voluntary movements, posture, muscle tone, and balance.",
        clinicalNote: "Damage leads to ataxia (uncoordinated gait and tremors).",
      },
      {
        name: "Brainstem (Midbrain, Pons, Medulla Oblongata)",
        location: "Base of the brain connecting to the spinal cord",
        function:
          "Midbrain: visual/auditory reflexes. Pons: relays signals and helps regulate breathing rhythm. Medulla: vital centers for heart rate, blood pressure, respiration, swallowing, and vomiting.",
        clinicalNote: "Medullary injury can be rapidly fatal due to respiratory arrest.",
      },
      {
        name: "Thalamus",
        location: "Diencephalon, deep within forebrain",
        function:
          "Main sensory relay station (except olfaction) directing signals to the cerebral cortex.",
      },
      {
        name: "Hypothalamus",
        location: "Below the thalamus, above the pituitary gland",
        function:
          "Master regulator of homeostasis (temperature, hunger, thirst, circadian rhythm) and controls the pituitary via releasing hormones.",
      },
      {
        name: "Limbic System (Hippocampus & Amygdala)",
        location: "Medial temporal lobe & deep forebrain",
        function:
          "Hippocampus consolidates short-term memory into long-term memory; amygdala processes fear, emotion, and survival responses.",
      },
      {
        name: "Meninges & Cerebrospinal Fluid (CSF)",
        location: "Three membranes (Dura, Arachnoid, Pia mater) & ventricles",
        function:
          "Cushions the brain mechanically, supplies nutrients, and removes metabolic waste.",
        clinicalNote: "Infection of meninges causes meningitis.",
      },
    ],
    quickFacts: [
      "Average adult weight: ~1.3–1.4 kg (~2% of body weight), using ~20% of body O₂ and glucose.",
      "Contains ~86 billion neurons; Circle of Willis provides collateral arterial blood supply.",
      "Blood–brain barrier (BBB) restricts toxins and many drugs from entering neural tissue.",
    ],
  },
  {
    id: "spinal-cord",
    name: "Spinal Cord",
    system: "Nervous",
    subtitle: "Primary neural highway between brain and body",
    image: "/images/human-body/spinal-cord.jpg",
    overview:
      "A cylindrical bundle of nervous tissue extending from the medulla oblongata at the foramen magnum down through the vertebral canal to L1–L2. It relays sensory and motor signals and mediates rapid spinal reflexes.",
    keyFunctions: [
      "Conducts ascending sensory impulses from the body to the brain.",
      "Conducts descending motor commands from the brain to skeletal muscles and glands.",
      "Executes fast, involuntary spinal reflexes without waiting for brain processing.",
    ],
    parts: [
      {
        name: "Gray Matter (H-shaped core)",
        location: "Central butterfly-shaped region of the cord",
        function:
          "Dorsal (posterior) horn receives sensory neurons; ventral (anterior) horn houses motor neuron cell bodies; lateral horn (T1–L2) houses sympathetic preganglionic neurons.",
      },
      {
        name: "White Matter (Funiculi / Tracts)",
        location: "Outer region surrounding gray matter",
        function:
          "Myelinated axons organized into ascending sensory tracts (e.g., spinothalamic, dorsal columns) and descending motor tracts (e.g., corticospinal).",
      },
      {
        name: "Dorsal & Ventral Roots (31 Pairs of Spinal Nerves)",
        location: "Exiting via intervertebral foramina",
        function:
          "Dorsal root carries sensory afferent fibers (with dorsal root ganglion); ventral root carries motor efferent fibers; both merge into mixed spinal nerves.",
        clinicalNote: "Bell–Magendie law: dorsal = sensory, ventral = motor.",
      },
      {
        name: "Cauda Equina & Conus Medullaris",
        location: "Inferior end below L1–L2",
        function:
          "Tapered end of the cord (conus) and descending nerve root bundle (cauda equina) supplying pelvis and lower limbs.",
        clinicalNote: "Lumbar puncture is safely performed at L3–L4 or L4–L5 below the conus.",
      },
    ],
    quickFacts: [
      "Length in adults: ~42–45 cm; 31 spinal nerve pairs (8C, 12T, 5L, 5S, 1Co).",
      "Reflex arc order: Receptor → Sensory neuron → Interneuron → Motor neuron → Effector.",
      "Cervical and lumbar enlargements accommodate nerves for upper and lower limbs.",
    ],
  },
  {
    id: "heart",
    name: "Heart",
    system: "Cardiovascular",
    subtitle: "Four-chambered muscular pump of double circulation",
    image: "/images/human-body/heart.jpg",
    overview:
      "A hollow, cone-shaped muscular organ in the middle mediastinum, tilted slightly to the left. It drives continuous double circulation—pulmonary circulation to the lungs and systemic circulation to the rest of the body.",
    keyFunctions: [
      "Pumps deoxygenated blood to the lungs for oxygenation.",
      "Pumps oxygenated blood to all systemic tissues at high pressure.",
      "Maintains unidirectional blood flow via four one-way valves.",
      "Generates its own rhythmic electrical impulses (myogenic contraction).",
    ],
    parts: [
      {
        name: "Right Atrium & Right Ventricle",
        location: "Right side of the heart",
        function:
          "Right atrium receives deoxygenated blood from SVC, IVC, and coronary sinus; right ventricle pumps it to the lungs via the pulmonary trunk.",
      },
      {
        name: "Left Atrium & Left Ventricle",
        location: "Left side of the heart",
        function:
          "Left atrium receives oxygenated blood from 4 pulmonary veins; left ventricle (thickest wall, ~3x right) pumps blood into the aorta for systemic circulation.",
        clinicalNote: "Left ventricular hypertrophy occurs in chronic hypertension.",
      },
      {
        name: "Heart Valves (Tricuspid, Pulmonary, Mitral/Bicuspid, Aortic)",
        location: "Atrioventricular and semilunar orifices",
        function:
          "Prevent backflow of blood. Closure of AV valves (mitral/tricuspid) produces 'Lub' (S1); closure of semilunar valves (aortic/pulmonary) produces 'Dub' (S2).",
        clinicalNote: "Valve stenosis or regurgitation causes audible heart murmurs.",
      },
      {
        name: "Conduction System (SA Node, AV Node, Bundle of His, Purkinje Fibers)",
        location: "Embedded in atrial & ventricular myocardium",
        function:
          "SA node (natural pacemaker, ~70–75 bpm) initiates impulse → AV node delays slightly for atrial emptying → Bundle of His & Purkinje fibers trigger coordinated ventricular contraction.",
      },
      {
        name: "Heart Wall Layers & Pericardium",
        location: "Endocardium (inner), Myocardium (middle), Epicardium (outer) + Pericardial sac",
        function:
          "Myocardium provides contractile force; pericardium protects the heart and reduces friction via pericardial fluid.",
      },
      {
        name: "Coronary Arteries & Cardiac Veins",
        location: "Branching off the ascending aorta",
        function:
          "Supply oxygenated blood to the heart muscle itself during diastole.",
        clinicalNote: "Blockage of coronary arteries leads to myocardial infarction (heart attack).",
      },
    ],
    quickFacts: [
      "Normal resting heart rate: 60–100 bpm; stroke volume ~70 mL; cardiac output ~5 L/min.",
      "Normal adult blood pressure: ~120/80 mmHg.",
      "Cardiac muscle cells are striated, branched, uninucleate, and joined by intercalated discs.",
    ],
  },
  {
    id: "blood-vessels",
    name: "Blood & Blood Vessels",
    system: "Cardiovascular",
    subtitle: "Transport network for oxygen, nutrients, hormones, and waste",
    image: "/images/human-body/blood-vessels.jpg",
    overview:
      "A closed vascular system of arteries, arterioles, capillaries, venules, and veins circulating blood throughout the body. It delivers oxygen, nutrients, and hormones while removing CO₂ and metabolic wastes, and supports immunity and thermoregulation.",
    keyFunctions: [
      "Transports respiratory gases (O₂ and CO₂), nutrients, hormones, and heat.",
      "Defends against pathogens via leukocytes and antibodies.",
      "Prevents blood loss through platelet aggregation and coagulation.",
      "Maintains fluid, electrolyte, and pH homeostasis.",
    ],
    parts: [
      {
        name: "Arteries & Arterioles",
        location: "Carry blood away from the heart",
        function:
          "Thick elastic and smooth-muscle walls withstand high pressure; arterioles regulate systemic vascular resistance and blood distribution.",
        clinicalNote: "Atherosclerosis narrows arterial lumen, raising blood pressure.",
      },
      {
        name: "Capillaries",
        location: "Microscopic beds between arterioles and venules",
        function:
          "Single-cell-thick endothelium allows diffusion and exchange of O₂, CO₂, glucose, water, and wastes with interstitial fluid.",
      },
      {
        name: "Veins & Venules",
        location: "Return blood toward the heart",
        function:
          "Thinner walls, larger lumen, and one-way venous valves prevent backflow against gravity (assisted by skeletal muscle pump).",
        clinicalNote: "Incompetent leg vein valves cause varicose veins.",
      },
      {
        name: "Plasma (55% of blood)",
        location: "Liquid extracellular matrix",
        function:
          "~90% water plus plasma proteins (albumin for osmotic pressure, globulins for immunity, fibrinogen for clotting), ions, and nutrients.",
      },
      {
        name: "Red Blood Cells (Erythrocytes)",
        location: "Formed in red bone marrow",
        function:
          "Biconcave, anucleate cells packed with hemoglobin to transport O₂ (and some CO₂).",
        clinicalNote: "Lifespan ~120 days; low count or hemoglobin causes anemia.",
      },
      {
        name: "White Blood Cells (Leukocytes) & Platelets (Thrombocytes)",
        location: "Circulating blood & lymphoid tissues",
        function:
          "WBCs (neutrophils, lymphocytes, monocytes, eosinophils, basophils) mediate innate and adaptive immunity; platelets initiate blood clotting.",
      },
    ],
    quickFacts: [
      "Total adult blood volume: ~4.5–5.5 L (~7–8% of body weight); normal pH: 7.35–7.45.",
      "Pulmonary artery is the only artery carrying deoxygenated blood (post-birth); pulmonary vein carries oxygenated blood.",
      "Universal RBC donor: O−; universal plasma donor: AB.",
    ],
  },
  {
    id: "lungs",
    name: "Lungs",
    system: "Respiratory",
    subtitle: "Spongy thoracic organs of external gas exchange",
    image: "/images/human-body/lungs.jpg",
    overview:
      "A pair of elastic, cone-shaped organs filling the thoracic cavity on either side of the mediastinum. They bring inhaled air into close contact with pulmonary capillary blood across millions of alveoli to oxygenate blood and expel CO₂.",
    keyFunctions: [
      "External respiration: O₂ diffuses into pulmonary blood; CO₂ diffuses into alveoli.",
      "Regulates blood pH by adjusting CO₂ exhalation rate.",
      "Produces pulmonary surfactant to keep alveoli open.",
      "Filters small blood clots and converts angiotensin I to II via ACE.",
    ],
    parts: [
      {
        name: "Right Lung (3 Lobes) & Left Lung (2 Lobes)",
        location: "Thoracic cavity",
        function:
          "Right lung has superior, middle, and inferior lobes; left lung has superior and inferior lobes plus a cardiac notch accommodating the heart.",
      },
      {
        name: "Trachea, Bronchi & Bronchioles",
        location: "Conducting airway tree",
        function:
          "C-shaped cartilaginous rings keep trachea/bronchi open; ciliated pseudostratified epithelium and mucus trap and clear dust (mucociliary escalator).",
        clinicalNote: "Bronchospasm of smooth muscle in bronchioles occurs in asthma.",
      },
      {
        name: "Alveoli & Respiratory Membrane",
        location: "Terminal air sacs (~300–500 million)",
        function:
          "Type I pneumocytes form thin gas-exchange wall; Type II pneumocytes secrete surfactant to lower surface tension; alveolar macrophages clear debris.",
        clinicalNote: "Destruction of alveolar walls causes emphysema.",
      },
      {
        name: "Pleura (Visceral & Parietal) & Pleural Cavity",
        location: "Double-layered serous membrane around each lung",
        function:
          "Negative intrapleural pressure keeps lungs expanded; pleural fluid lubricates breathing movements.",
        clinicalNote: "Air in pleural space causes pneumothorax (collapsed lung).",
      },
      {
        name: "Diaphragm & Intercostal Muscles",
        location: "Floor and walls of thorax",
        function:
          "Diaphragm contraction flattens it, increasing thoracic volume (Boyle's law) to draw air in during inspiration.",
      },
    ],
    quickFacts: [
      "Total alveolar surface area is ~70 m²; resting breathing rate is 12–20 breaths/min.",
      "Tidal volume ~500 mL; vital capacity ~4.5–5 L.",
      "Medulla and pons control breathing rate primarily via CO₂/H⁺ levels in CSF.",
    ],
  },
  {
    id: "stomach",
    name: "Stomach",
    system: "Digestive",
    subtitle: "Acidic muscular chamber for mechanical & protein digestion",
    image: "/images/human-body/stomach.jpg",
    overview:
      "A J-shaped, distensible muscular organ in the upper left abdomen (epigastric/left hypochondriac region) between the esophagus and duodenum. It stores food, churns it into chyme, sterilizes microbes, and initiates protein digestion.",
    keyFunctions: [
      "Mechanical churning mixes food with gastric juice into semi-liquid chyme.",
      "Hydrochloric acid (HCl) denatures proteins, kills ingested bacteria, and activates pepsinogen.",
      "Initiates enzymatic protein digestion via pepsin.",
      "Secretes intrinsic factor required for vitamin B₁₂ absorption.",
    ],
    parts: [
      {
        name: "Cardia, Fundus, Body & Pylorus",
        location: "Four anatomical regions",
        function:
          "Cardia receives food via lower esophageal sphincter; fundus/body store and mix food; pyloric sphincter regulates controlled release of chyme into the duodenum.",
      },
      {
        name: "Rugae & Three Smooth Muscle Layers",
        location: "Inner mucosal folds & muscularis externa",
        function:
          "Rugae allow expansion as the stomach fills; oblique, circular, and longitudinal muscle layers churn food effectively.",
      },
      {
        name: "Parietal (Oxyntic) Cells",
        location: "Gastric glands in fundus/body",
        function:
          "Secrete HCl (maintaining pH 1.5–2.5) and intrinsic factor for vitamin B₁₂ absorption in the ileum.",
        clinicalNote: "Loss of intrinsic factor causes pernicious anemia.",
      },
      {
        name: "Chief (Zymogenic) Cells",
        location: "Base of gastric glands",
        function:
          "Secrete pepsinogen (activated to pepsin by HCl) and gastric lipase.",
      },
      {
        name: "Mucous Neck Cells & G Cells",
        location: "Surface epithelium & pyloric antrum",
        function:
          "Mucous cells secrete protective alkaline mucus barrier; G cells secrete the hormone gastrin to stimulate acid secretion and motility.",
        clinicalNote: "Breakdown of the mucus barrier (often by H. pylori or NSAIDs) causes peptic ulcers.",
      },
    ],
    quickFacts: [
      "Empty volume ~50 mL; expands to ~1.5–2 L after a meal.",
      "Gastric pH is 1.5–2.5; virtually no nutrients are absorbed here except alcohol and aspirin.",
      "Gastric emptying into the duodenum typically takes 2–4 hours.",
    ],
  },
  {
    id: "liver",
    name: "Liver",
    system: "Digestive",
    subtitle: "Largest internal organ and metabolic powerhouse",
    image: "/images/human-body/liver.jpg",
    overview:
      "Located in the upper right quadrant directly beneath the diaphragm, the liver is the largest internal organ and gland. It receives nutrient-rich blood from the gut via the hepatic portal vein and performs over 500 metabolic, synthetic, and detoxifying functions.",
    keyFunctions: [
      "Produces bile salts to emulsify dietary fats in the small intestine.",
      "Regulates blood glucose (glycogenesis, glycogenolysis, gluconeogenesis).",
      "Synthesizes plasma proteins (albumin, prothrombin, fibrinogen) and converts ammonia to urea.",
      "Detoxifies drugs, alcohol, and toxins; stores vitamins (A, D, E, K, B₁₂) and iron.",
    ],
    parts: [
      {
        name: "Right & Left Lobes (with Falciform Ligament)",
        location: "Right & left upper abdominal quadrants",
        function:
          "Main anatomical divisions; falciform ligament anchors the liver to the anterior abdominal wall.",
      },
      {
        name: "Hepatic Lobules & Hepatocytes",
        location: "Hexagonal microscopic functional units",
        function:
          "Hepatocytes process nutrients, synthesize plasma proteins, detoxify blood, and secrete bile into bile canaliculi.",
      },
      {
        name: "Hepatic Sinusoids & Kupffer Cells",
        location: "Vascular channels between hepatocyte plates",
        function:
          "Sinusoids mix oxygen-rich hepatic artery blood with nutrient-rich portal vein blood; Kupffer cells (macrophages) destroy aged RBCs and bacteria.",
      },
      {
        name: "Portal Triad (Hepatic Artery, Portal Vein, Bile Duct)",
        location: "Corners of each hepatic lobule",
        function:
          "Delivers dual blood supply (25% arterial, 75% portal venous) and drains newly formed bile toward the common hepatic duct.",
        clinicalNote: "Chronic scarring (cirrhosis) blocks portal flow, causing portal hypertension and ascites.",
      },
    ],
    quickFacts: [
      "Adult weight ~1.4–1.6 kg; only visceral organ with remarkable regenerative capacity.",
      "Bile contains bile salts, bilirubin (from hemoglobin breakdown), cholesterol, and water—no digestive enzymes.",
      "Urea cycle in hepatocytes converts toxic ammonia (from amino acid deamination) into urea.",
    ],
  },
  {
    id: "gallbladder",
    name: "Gallbladder",
    system: "Digestive",
    subtitle: "Muscular sac for storing and concentrating bile",
    image: "/images/human-body/gallbladder.jpg",
    overview:
      "A small, pear-shaped hollow sac nestled in a fossa on the visceral (inferior) surface of the right lobe of the liver. It stores and concentrates liver-produced bile between meals and releases it when fatty chyme enters the duodenum.",
    keyFunctions: [
      "Stores bile continuously produced by hepatocytes between meals.",
      "Concentrates bile 5–10x by absorbing water and electrolytes.",
      "Contracts in response to cholecystokinin (CCK) to eject bile for fat emulsification.",
    ],
    parts: [
      {
        name: "Fundus, Body & Neck",
        location: "Inferior surface of right liver lobe",
        function:
          "Fundus projects anteriorly; body is the main storage chamber; neck tapers into the cystic duct.",
      },
      {
        name: "Cystic Duct & Common Bile Duct",
        location: "Biliary tree",
        function:
          "Cystic duct allows bidirectional flow of bile into/out of gallbladder; joins common hepatic duct to form common bile duct opening at the duodenal ampulla (Sphincter of Oddi).",
        clinicalNote: "Gallstones (cholelithiasis) blocking the cystic or common bile duct cause severe biliary colic or obstructive jaundice.",
      },
    ],
    quickFacts: [
      "Measures ~7–10 cm long and holds ~30–50 mL of bile.",
      "CCK (secreted by duodenal I cells when fats/proteins arrive) stimulates gallbladder contraction and relaxes the Sphincter of Oddi.",
      "Humans can live normally after cholecystectomy; bile flows directly from liver to duodenum.",
    ],
  },
  {
    id: "pancreas",
    name: "Pancreas",
    system: "Digestive",
    subtitle: "Dual exocrine digestive gland and endocrine hormone organ",
    image: "/images/human-body/pancreas.jpg",
    overview:
      "A retroperitoneal, leaf-shaped gland lying horizontally behind the stomach between the duodenum and spleen. It serves both as an exocrine gland producing potent digestive enzymes and an endocrine gland regulating blood glucose.",
    keyFunctions: [
      "Secretes alkaline pancreatic juice (HCO₃⁻) to neutralize acidic gastric chyme.",
      "Produces digestive enzymes for all macronutrients (carbohydrates, proteins, fats, nucleic acids).",
      "Regulates blood glucose levels via insulin and glucagon.",
    ],
    parts: [
      {
        name: "Head, Neck, Body & Tail",
        location: "Head in C-loop of duodenum; tail extends to spleen",
        function:
          "Anatomical divisions housing exocrine acini, ductal network, and endocrine islets.",
      },
      {
        name: "Exocrine Acinar & Ductal Cells",
        location: "~98–99% of pancreatic mass",
        function:
          "Acinar cells secrete pancreatic amylase, lipase, nucleases, and inactive zymogens (trypsinogen, chymotrypsinogen). Ductal cells secrete bicarbonate-rich fluid via the main pancreatic duct.",
        clinicalNote: "Premature activation of trypsinogen inside the pancreas causes acute pancreatitis.",
      },
      {
        name: "Islets of Langerhans (Endocrine)",
        location: "Scattered clusters (~1–2% of mass, richest in tail)",
        function:
          "Alpha cells secrete glucagon (raises blood glucose); Beta cells (~70%) secrete insulin (lowers blood glucose); Delta cells secrete somatostatin (inhibits both).",
        clinicalNote: "Autoimmune destruction of beta cells causes Type 1 diabetes mellitus.",
      },
    ],
    quickFacts: [
      "Trypsinogen is activated to trypsin in the duodenum by brush-border enzyme enterokinase.",
      "Insulin promotes cellular glucose uptake and glycogenesis; glucagon promotes glycogenolysis.",
      "Secretin stimulates bicarbonate secretion; CCK stimulates enzyme-rich acinar secretion.",
    ],
  },
  {
    id: "intestines",
    name: "Small & Large Intestines",
    system: "Digestive",
    subtitle: "Primary sites of chemical digestion, nutrient absorption, and water recovery",
    image: "/images/human-body/intestines.jpg",
    overview:
      "A continuous coiled muscular tube extending from the pyloric sphincter to the anus. The small intestine completes enzymatic digestion and absorbs nearly all nutrients, while the large intestine reclaims water, electrolytes, and forms feces.",
    keyFunctions: [
      "Completes digestion of carbohydrates, proteins, and lipids using brush-border and pancreatic enzymes.",
      "Absorbs monosaccharides, amino acids, fatty acids, vitamins, minerals, and ~90% of water.",
      "Large intestine absorbs remaining water/electrolytes and hosts beneficial gut flora.",
      "Eliminates undigested waste via peristalsis and defecation.",
    ],
    parts: [
      {
        name: "Duodenum (~25 cm)",
        location: "C-shaped first segment of small intestine",
        function:
          "Receives chyme, bile, and pancreatic juice; Brunner's glands secrete alkaline mucus; major site of iron and calcium absorption.",
      },
      {
        name: "Jejunum (~2.5 m) & Ileum (~3.5 m)",
        location: "Central/lower abdomen",
        function:
          "Jejunum absorbs most carbohydrates, amino acids, and fats. Ileum absorbs vitamin B₁₂ (with intrinsic factor) and bile salts; contains Peyer's patches (immune tissue).",
      },
      {
        name: "Villi, Microvilli & Lacteals",
        location: "Small intestinal mucosa",
        function:
          "Increase absorptive surface area (~250 m²). Capillaries absorb sugars/amino acids into portal blood; lacteals (lymphatics) absorb chylomicrons (fats).",
      },
      {
        name: "Cecum, Appendix & Colon (Ascending, Transverse, Descending, Sigmoid)",
        location: "Frames the small intestine in the abdomen",
        function:
          "Absorbs water and electrolytes; gut bacteria synthesize vitamin K and B-complex vitamins; haustra churn contents slowly.",
        clinicalNote: "Inflammation of the appendix causes appendicitis.",
      },
      {
        name: "Rectum & Anal Canal",
        location: "Pelvic floor",
        function:
          "Stores feces temporarily; internal (involuntary smooth) and external (voluntary skeletal) anal sphincters control defecation.",
      },
    ],
    quickFacts: [
      "Small intestine length: ~6 m; large intestine length: ~1.5 m (wider diameter, has teniae coli & haustra).",
      "Peristalsis propels food forward; segmentation mixes chyme with digestive juices.",
      "Appendicular/colonic flora play a key role in immunity and vitamin K synthesis.",
    ],
  },
  {
    id: "kidneys",
    name: "Kidneys",
    system: "Urinary",
    subtitle: "Bean-shaped blood filters and fluid–electrolyte regulators",
    image: "/images/human-body/kidneys.jpg",
    overview:
      "A pair of retroperitoneal, bean-shaped organs on the posterior abdominal wall (T12–L3). They continuously filter blood plasma to excrete nitrogenous wastes (urea, creatinine, uric acid) while tightly regulating water, electrolytes, pH, and blood pressure.",
    keyFunctions: [
      "Filters plasma and forms urine via glomerular filtration, tubular reabsorption, and tubular secretion.",
      "Maintains water, electrolyte (Na⁺, K⁺, Ca²⁺), and acid–base (H⁺/HCO₃⁻) balance.",
      "Regulates blood pressure via the renin–angiotensin–aldosterone system (RAAS).",
      "Secretes erythropoietin (EPO) for RBC production and activates vitamin D (calcitriol).",
    ],
    parts: [
      {
        name: "Renal Cortex & Renal Medulla (Pyramids)",
        location: "Outer cortex & inner striated medullary pyramids",
        function:
          "Cortex houses renal corpuscles, PCT, and DCT; medulla houses Loops of Henle and collecting ducts that establish the osmotic gradient for urine concentration.",
      },
      {
        name: "Renal Pelvis & Calyces",
        location: "Medial hilum of kidney",
        function:
          "Minor and major calyces collect urine from renal papillae and funnel it into the renal pelvis and ureter.",
        clinicalNote: "Mineral precipitation here forms kidney stones (nephrolithiasis).",
      },
      {
        name: "Glomerulus & Bowman's Capsule (Renal Corpuscle)",
        location: "Renal cortex (~1 million nephrons per kidney)",
        function:
          "High-pressure capillary tuft filters water and small solutes into Bowman's space (ultrafiltration), retaining blood cells and large plasma proteins.",
      },
      {
        name: "Proximal Convoluted Tubule (PCT)",
        location: "Renal cortex",
        function:
          "Reabsorbs ~65–70% of filtered water and Na⁺, and 100% of glucose and amino acids (under normal glycemia).",
      },
      {
        name: "Loop of Henle",
        location: "Dips into renal medulla",
        function:
          "Descending limb is permeable to water; thick ascending limb actively pumps out Na⁺/Cl⁻, creating a countercurrent multiplier to concentrate urine.",
      },
      {
        name: "Distal Convoluted Tubule (DCT) & Collecting Duct",
        location: "Cortex to medulla",
        function:
          "Fine-tunes Na⁺/K⁺ (via aldosterone) and water reabsorption (via ADH/vasopressin aquaporins) and secretes H⁺/NH₃ for pH balance.",
      },
      {
        name: "Juxtaglomerular Apparatus (JGA)",
        location: "Between afferent arteriole & DCT",
        function:
          "Detects low blood pressure or low Na⁺ and releases renin to activate RAAS.",
      },
    ],
    quickFacts: [
      "Right kidney sits slightly lower than the left due to the liver.",
      "GFR (glomerular filtration rate) is ~125 mL/min (~180 L/day), yet only ~1.5 L of urine is excreted.",
      "Diabetes insipidus results from ADH deficiency or resistance, causing large volumes of dilute urine.",
    ],
  },
  {
    id: "urinary-bladder",
    name: "Urinary Bladder",
    system: "Urinary",
    subtitle: "Distensible muscular reservoir for temporary urine storage",
    image: "/images/human-body/urinary-bladder.jpg",
    overview:
      "A hollow, collapsible muscular organ in the pelvic cavity posterior to the pubic symphysis. It stores urine delivered continuously by the two ureters until voluntary micturition.",
    keyFunctions: [
      "Stores urine at low internal pressure without reflux back into ureters.",
      "Maintains continence via internal and external urethral sphincters.",
      "Contracts forcefully during micturition to expel urine through the urethra.",
    ],
    parts: [
      {
        name: "Detrusor Muscle",
        location: "Smooth muscle wall of the bladder",
        function:
          "Relaxes during filling (sympathetic) and contracts during voiding (parasympathetic) to expel urine.",
      },
      {
        name: "Transitional Epithelium (Urothelium) & Rugae",
        location: "Inner mucosal lining",
        function:
          "Stretches smoothly without tearing as the bladder expands and forms a watertight barrier against toxic urine.",
      },
      {
        name: "Trigone",
        location: "Smooth triangular area at the bladder base",
        function:
          "Bounded by the two ureteral openings and the internal urethral orifice; acts as a funnel directing urine into the urethra.",
      },
      {
        name: "Internal & External Urethral Sphincters",
        location: "Bladder neck and pelvic floor",
        function:
          "Internal sphincter (smooth muscle, involuntary) prevents leakage; external sphincter (skeletal muscle, voluntary via pudendal nerve) allows conscious control.",
      },
    ],
    quickFacts: [
      "Comfortable adult capacity: ~300–500 mL; urge begins around 150–250 mL.",
      "Oblique entry of ureters through the bladder wall prevents vesicoureteral reflux when full.",
      "Female urethra (~4 cm) is much shorter than male urethra (~20 cm), increasing UTI susceptibility.",
    ],
  },
  {
    id: "spleen",
    name: "Spleen",
    system: "Endocrine & Immune",
    subtitle: "Blood-filtering organ and largest secondary lymphoid organ",
    image: "/images/human-body/spleen.jpg",
    overview:
      "Located in the left upper quadrant beneath the 9th–11th ribs behind the stomach, the spleen is the largest lymphatic organ. Unlike lymph nodes (which filter lymph), the spleen filters circulating blood directly.",
    keyFunctions: [
      "Removes old, damaged, or abnormal red blood cells and platelets.",
      "Recycles iron from hemoglobin and sends bilirubin to the liver.",
      "Mounts adaptive immune responses against blood-borne pathogens.",
      "Stores a reserve of platelets and monocytes.",
    ],
    parts: [
      {
        name: "Red Pulp (Splenic Cords & Sinusoids)",
        location: "~75% of splenic volume",
        function:
          "Macrophages phagocytose worn-out RBCs (after ~120 days), recycle iron onto transferrin, and clear blood-borne debris.",
      },
      {
        name: "White Pulp (Periarteriolar Lymphoid Sheath & Follicles)",
        location: "Surrounding central arterioles",
        function:
          "Houses T cells and B cells that detect blood-borne antigens, proliferate, and produce antibodies.",
      },
      {
        name: "Fibrous Capsule & Trabeculae",
        location: "Outer covering and inward extensions",
        function:
          "Provides structural support and carries blood vessels into the splenic parenchyma.",
        clinicalNote: "Blunt left-upper-quadrant trauma can rupture the spleen, causing life-threatening internal bleeding.",
      },
    ],
    quickFacts: [
      "Size of a clenched fist (~150–200 g); acts as a fetal site of hematopoiesis before birth.",
      "Asplenic patients (after splenectomy) require vaccinations against encapsulated bacteria (e.g., S. pneumoniae).",
      "Enlargement of the spleen is termed splenomegaly (seen in malaria, leukemia, portal hypertension).",
    ],
  },
  {
    id: "thyroid",
    name: "Thyroid Gland",
    system: "Endocrine & Immune",
    subtitle: "Butterfly-shaped master regulator of basal metabolism",
    image: "/images/human-body/thyroid.jpg",
    overview:
      "A bilobed, butterfly-shaped endocrine gland wrapping around the anterior trachea just below the larynx. Using dietary iodine, it synthesizes thyroid hormones that set the body's basal metabolic rate (BMR) and support growth and brain maturation.",
    keyFunctions: [
      "Increases basal metabolic rate, oxygen consumption, and heat production.",
      "Essential for normal physical growth and fetal/infant CNS development.",
      "Enhances sensitivity to catecholamines (heart rate, alertness).",
      "Helps lower elevated blood calcium levels via calcitonin.",
    ],
    parts: [
      {
        name: "Left & Right Lobes + Isthmus",
        location: "Anterior neck (C5–T1 level)",
        function:
          "Two lateral lobes connected by a central isthmus overlying tracheal rings 2–4.",
      },
      {
        name: "Thyroid Follicles (Follicular Cells & Colloid)",
        location: "Microscopic spherical units",
        function:
          "Follicular cells trap iodide and synthesize thyroxine (T₄, main circulating form) and triiodothyronine (T₃, more potent active form) stored in thyroglobulin colloid.",
        clinicalNote: "Iodine deficiency reduces T₃/T₄, raising TSH and causing endemic goiter.",
      },
      {
        name: "Parafollicular (C) Cells",
        location: "Between thyroid follicles",
        function:
          "Secrete calcitonin when blood Ca²⁺ is high, inhibiting osteoclasts to lower blood calcium.",
      },
      {
        name: "Parathyroid Glands (4 tiny glands)",
        location: "Embedded on posterior surface of thyroid lobes",
        function:
          "Secrete parathyroid hormone (PTH) when blood Ca²⁺ is low—stimulating bone resorption, renal Ca²⁺ reabsorption, and vitamin D activation.",
      },
    ],
    quickFacts: [
      "Controlled by Hypothalamus (TRH) → Anterior Pituitary (TSH) → Thyroid (T₃/T₄) via negative feedback.",
      "Hypothyroidism in infants causes cretinism (stunted growth & intellectual disability); in adults causes myxedema.",
      "Hyperthyroidism (e.g., Graves' disease) causes weight loss, heat intolerance, tachycardia, and exophthalmos.",
    ],
  },
  {
    id: "adrenal-glands",
    name: "Adrenal Glands",
    system: "Endocrine & Immune",
    subtitle: "Suprarenal glands of stress response, blood pressure, and electrolytes",
    image: "/images/human-body/adrenal-glands.jpg",
    overview:
      "A pair of triangular endocrine glands sitting atop each kidney (suprarenal glands). Each gland consists of two distinct functional organs: an outer mesodermal cortex (steroid hormones) and an inner neuroectodermal medulla (catecholamines).",
    keyFunctions: [
      "Mediates short-term fight-or-flight stress response via adrenaline/noradrenaline.",
      "Mediates long-term stress adaptation and glucose/protein metabolism via cortisol.",
      "Regulates Na⁺, K⁺, and blood volume/pressure via aldosterone.",
    ],
    parts: [
      {
        name: "Zona Glomerulosa (Outer Cortex)",
        location: "Outermost layer of adrenal cortex",
        function:
          "Secretes mineralocorticoids (chiefly aldosterone), which acts on renal DCT/collecting duct to reabsorb Na⁺/water and excrete K⁺.",
        clinicalNote: "Controlled mainly by RAAS and plasma K⁺, not ACTH.",
      },
      {
        name: "Zona Fasciculata (Middle Cortex)",
        location: "Thickest cortical layer",
        function:
          "Secretes glucocorticoids (chiefly cortisol) under ACTH control—raises blood glucose (gluconeogenesis), suppresses inflammation/immunity, and maintains vascular tone.",
        clinicalNote: "Excess cortisol causes Cushing's syndrome; deficiency causes Addison's disease.",
      },
      {
        name: "Zona Reticularis (Inner Cortex)",
        location: "Innermost cortical layer",
        function:
          "Secretes weak adrenal androgens (DHEA), contributing to secondary sexual hair in both sexes.",
      },
      {
        name: "Adrenal Medulla (Chromaffin Cells)",
        location: "Central core of adrenal gland",
        function:
          "Acts like a modified sympathetic ganglion; secretes epinephrine (~80%) and norepinephrine (~20%) into blood during acute stress.",
        clinicalNote: "Tumor of chromaffin cells (pheochromocytoma) causes episodic severe hypertension.",
      },
    ],
    quickFacts: [
      "Mnemonic for cortex layers (outside → in): GFR — Glomerulosa (Salt), Fasciculata (Sugar), Reticularis (Sex).",
      "Cortisol secretion peaks in the early morning and troughs around midnight.",
      "Epinephrine increases heart rate, bronchodilation, and glycogenolysis in liver/muscle.",
    ],
  },
  {
    id: "eyes",
    name: "Eyes",
    system: "Sensory",
    subtitle: "Photoreceptive organs converting light into vision",
    image: "/images/human-body/eyes.jpg",
    overview:
      "Paired spherical sensory organs housed in the bony orbits of the skull. They refract incoming light onto the light-sensitive retina, transducing photons into electrical impulses sent via the optic nerve to the occipital visual cortex.",
    keyFunctions: [
      "Focuses light accurately onto the retina for near and distant objects (accommodation).",
      "Regulates light entry via pupillary constriction and dilation.",
      "Transduces light into neural signals for color, detail, and dim-light vision.",
    ],
    parts: [
      {
        name: "Cornea & Sclera (Outer Fibrous Tunic)",
        location: "Outermost layer",
        function:
          "Sclera ('white of eye') gives shape and protection; transparent cornea provides ~70% of the eye's refractive power.",
      },
      {
        name: "Iris, Pupil & Ciliary Body (Middle Vascular Tunic / Uvea)",
        location: "Anterior vascular layer",
        function:
          "Iris smooth muscles adjust pupil size (parasympathetic constricts, sympathetic dilates); ciliary muscle alters lens shape for accommodation and secretes aqueous humor.",
        clinicalNote: "Blocked aqueous humor drainage raises intraocular pressure (glaucoma).",
      },
      {
        name: "Lens",
        location: "Behind the iris, suspended by zonular fibers",
        function:
          "Flexible, transparent biconvex structure that fine-tunes focus onto the retina.",
        clinicalNote: "Clouding of the lens is a cataract.",
      },
      {
        name: "Retina (Rods, Cones & Fovea Centralis)",
        location: "Innermost neural layer",
        function:
          "Rods (rhodopsin) mediate dim-light/black-and-white vision; cones (red, green, blue photopsins) mediate sharp color vision. Fovea centralis (cones only) gives highest visual acuity.",
      },
      {
        name: "Optic Disc (Blind Spot) & Optic Nerve (CN II)",
        location: "Posterior pole of retina",
        function:
          "Exit point of retinal ganglion cell axons to the brain; lacks photoreceptors.",
      },
    ],
    quickFacts: [
      "Myopia (nearsightedness): eyeball too long, corrected by concave lens; Hyperopia (farsightedness): eyeball too short, corrected by convex lens.",
      "Vitamin A (retinal) is essential for rhodopsin synthesis; deficiency causes night blindness (nyctalopia).",
      "Six extraocular muscles (4 recti, 2 obliques) control eye movement via CN III, IV, and VI.",
    ],
  },
  {
    id: "ears",
    name: "Ears",
    system: "Sensory",
    subtitle: "Dual sensory organs for hearing (audition) and balance (equilibrium)",
    image: "/images/human-body/ears.jpg",
    overview:
      "Divided into outer, middle, and inner ear within the temporal bone, the ear converts airborne sound waves into neural impulses and detects head acceleration and orientation for balance.",
    keyFunctions: [
      "Collects and amplifies acoustic vibrations for hearing.",
      "Equalizes middle-ear air pressure with atmospheric pressure.",
      "Detects linear acceleration, gravity, and rotational head movement for balance.",
    ],
    parts: [
      {
        name: "Outer Ear (Pinna, External Auditory Canal & Tympanic Membrane)",
        location: "External to eardrum",
        function:
          "Pinna funnels sound waves; canal directs them (with protective cerumen/earwax) to vibrate the tympanic membrane (eardrum).",
      },
      {
        name: "Middle Ear Ossicles (Malleus, Incus, Stapes) & Eustachian Tube",
        location: "Air-filled tympanic cavity",
        function:
          "Ossicles mechanically amplify vibrations ~20x and transmit them to the oval window; Eustachian tube connects to nasopharynx to equalize pressure.",
        clinicalNote: "Upper respiratory infections can spread via the Eustachian tube causing otitis media.",
      },
      {
        name: "Cochlea & Organ of Corti",
        location: "Anterior inner ear (bony & membranous labyrinth)",
        function:
          "Fluid waves in perilymph/endolymph bend stereocilia of hair cells on the basilar membrane, converting mechanical energy into auditory nerve (CN VIII) impulses.",
      },
      {
        name: "Vestibular Apparatus (Semicircular Canals, Utricle, Saccule)",
        location: "Posterior inner ear",
        function:
          "Three perpendicular semicircular canals detect rotational acceleration (dynamic equilibrium); utricle and saccule (with otoliths) detect gravity and linear acceleration (static equilibrium).",
        clinicalNote: "Inner ear fluid disturbances cause vertigo.",
      },
    ],
    quickFacts: [
      "Stapes is the smallest bone in the human body (~3 mm).",
      "Human audible frequency range: ~20 Hz to 20,000 Hz.",
      "Vestibulocochlear nerve (CN VIII) carries both hearing and balance signals to the brainstem.",
    ],
  },
  {
    id: "skin",
    name: "Skin",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Largest organ and protective outer barrier",
    image: "/images/human-body/skin.jpg",
    overview:
      "The body's largest organ by surface area and weight, forming the integumentary system. Composed of the epidermis, dermis, and subcutaneous hypodermis, it shields internal tissues from microbes, UV radiation, dehydration, and mechanical injury.",
    keyFunctions: [
      "Provides physical, chemical (acid mantle), and immune barrier against pathogens.",
      "Regulates body temperature via eccrine sweat evaporation and dermal vasodilation/vasoconstriction.",
      "Synthesizes vitamin D₃ (cholecalciferol) upon UVB exposure.",
      "Detects touch, pressure, vibration, temperature, and pain via cutaneous receptors.",
    ],
    parts: [
      {
        name: "Epidermis (5 Strata: Basale to Corneum)",
        location: "Superficial avascular keratinized stratified squamous epithelium",
        function:
          "Keratinocytes produce waterproofing keratin; melanocytes produce melanin (UV protection); Langerhans cells act as antigen-presenting immune cells; Merkel cells detect light touch.",
      },
      {
        name: "Dermis (Papillary & Reticular Layers)",
        location: "Thick connective tissue layer beneath epidermis",
        function:
          "Contains collagen and elastin fibers (strength/elasticity), blood vessels, lymphatics, nerve endings (Meissner's & Pacinian corpuscles), hair follicles, and sweat/sebaceous glands.",
      },
      {
        name: "Hypodermis (Subcutaneous Tissue)",
        location: "Deepest layer beneath dermis",
        function:
          "Loose connective tissue and adipose (fat) tissue for thermal insulation, energy storage, and shock absorption.",
      },
      {
        name: "Appendages (Sweat Glands, Sebaceous Glands, Hair, Nails)",
        location: "Derived from epidermis, rooted in dermis",
        function:
          "Eccrine glands cool the body; sebaceous glands secrete sebum to lubricate skin/hair and inhibit bacteria.",
      },
    ],
    quickFacts: [
      "Surface area ~1.5–2 m²; accounts for ~15% of adult body weight.",
      "Epidermal cells renew completely roughly every 28–30 days.",
      "Thick skin (palms & soles) has stratum lucidum and lacks hair follicles.",
    ],
  },
  {
    id: "skeleton",
    name: "Skeletal System (Bones)",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Living structural framework, organ shield, and mineral bank",
    image: "/images/human-body/skeleton.jpg",
    overview:
      "A dynamic, living framework of 206 bones, cartilage, and joints divided into the axial skeleton (80 bones: skull, vertebral column, thoracic cage) and appendicular skeleton (126 bones: limbs and girdles).",
    keyFunctions: [
      "Supports soft tissues and provides levers for skeletal muscle movement.",
      "Protects vital organs (cranium → brain; rib cage → heart/lungs; vertebrae → spinal cord).",
      "Produces all blood cells (hematopoiesis) in red bone marrow.",
      "Stores and releases calcium and phosphate for mineral homeostasis.",
    ],
    parts: [
      {
        name: "Axial Skeleton (80 Bones)",
        location: "Skull, hyoid, auditory ossicles, vertebral column, sternum, ribs",
        function:
          "Forms the central vertical axis, protects the CNS and thoracic viscera, and transmits weight to the pelvis.",
      },
      {
        name: "Appendicular Skeleton (126 Bones)",
        location: "Pectoral & pelvic girdles, upper & lower limbs",
        function:
          "Enables locomotion, grasping, and wide-range limb movements.",
      },
      {
        name: "Compact (Cortical) & Spongy (Cancellous) Bone",
        location: "Outer dense shaft vs. inner trabecular ends",
        function:
          "Compact bone (organized into osteons/Haversian systems) resists bending; spongy bone lightens weight and houses red marrow.",
      },
      {
        name: "Bone Cells (Osteoblasts, Osteocytes, Osteoclasts)",
        location: "Bone matrix & periosteum/endosteum",
        function:
          "Osteoblasts build new bone matrix; osteocytes maintain bone; osteoclasts resorb bone to release Ca²⁺.",
        clinicalNote: "Net bone resorption exceeding formation causes osteoporosis.",
      },
      {
        name: "Joints, Cartilage & Ligaments",
        location: "Articulations between bones",
        function:
          "Synovial joints (hinge, ball-and-socket, pivot) allow smooth movement via articular cartilage and synovial fluid; ligaments connect bone to bone.",
      },
    ],
    quickFacts: [
      "Adult skeleton has 206 bones (infants have ~270 that fuse during growth).",
      "Femur is the longest and strongest bone; stapes is the smallest.",
      "Vertebral formula: 7 Cervical, 12 Thoracic, 5 Lumbar, 5 Sacral (fused), 4 Coccygeal (fused).",
    ],
  },
  {
    id: "muscles",
    name: "Muscular System",
    system: "Musculoskeletal & Integumentary",
    subtitle: "Contractile tissues powering movement, posture, and heat production",
    image: "/images/human-body/muscles.jpg",
    overview:
      "Comprises over 600 skeletal muscles plus cardiac and smooth muscle tissues. By converting chemical energy (ATP) into mechanical tension via actin–myosin cross-bridge cycling, muscles drive locomotion, circulation, respiration, and organ motility.",
    keyFunctions: [
      "Generates force for voluntary movement and joint stabilization.",
      "Maintains upright posture and body alignment against gravity.",
      "Produces ~85% of body heat through contraction and shivering.",
      "Drives involuntary vital processes (heartbeat, peristalsis, vasoconstriction).",
    ],
    parts: [
      {
        name: "Skeletal Muscle (Voluntary, Striated, Multinucleate)",
        location: "Attached to bones via tendons",
        function:
          "Controlled by somatic motor neurons at the neuromuscular junction (ACh); powers locomotion, breathing, and facial expression.",
      },
      {
        name: "Cardiac Muscle (Involuntary, Striated, Branched)",
        location: "Heart wall (myocardium)",
        function:
          "Contracts rhythmically and continuously; intercalated discs with gap junctions synchronize electrical spread.",
      },
      {
        name: "Smooth Muscle (Involuntary, Non-striated, Spindle-shaped)",
        location: "Walls of hollow organs (gut, blood vessels, bladder, uterus, airways)",
        function:
          "Performs slow, sustained, fatigue-resistant contractions regulated by the autonomic nervous system and hormones.",
      },
      {
        name: "Sarcomere (Actin, Myosin, Troponin, Tropomyosin)",
        location: "Basic contractile unit between two Z-discs",
        function:
          "Ca²⁺ released from sarcoplasmic reticulum binds troponin, exposing actin binding sites so myosin heads pull actin inward (sliding filament theory).",
      },
    ],
    quickFacts: [
      "Rigor mortis occurs after death because ATP is absent to detach myosin heads from actin.",
      "Tendons connect muscle to bone; ligaments connect bone to bone.",
      "Red (slow-twitch, Type I) fibers are rich in myoglobin/mitochondria for endurance; white (fast-twitch, Type II) fibers generate rapid power.",
    ],
  },
  {
    id: "female-reproductive-system",
    name: "Female Reproductive System",
    system: "Reproductive",
    subtitle: "Complete anatomy & physiology of oogenesis, fertilization, and gestation",
    image: "/images/human-body/female-reproductive-system.jpg",
    overview:
      "Consists of internal organs (ovaries, uterine tubes, uterus, cervix, vagina) and external genitalia (vulva), supported by pelvic ligaments, pelvic floor muscles, blood vessels, lymphatics, and autonomic/somatic nerves. Regulated by the hypothalamic–pituitary–ovarian (HPO) axis.",
    keyFunctions: [
      "Produces oocytes (oogenesis) and regulates folliculogenesis and ovulation.",
      "Secretes estrogen, progesterone, and inhibin to govern the menstrual cycle.",
      "Provides the site for fertilization (ampulla), implantation, and fetal development.",
      "Forms the birth canal for delivery and protects the upper reproductive tract.",
    ],
    parts: [
      {
        name: "External Genitalia (Vulva)",
        location: "Perineum (mons pubis, labia majora/minora, clitoris, vestibule)",
        function:
          "Protects urethral and vaginal openings, provides rich sensory/erectile function (clitoris & vestibular bulbs), and supplies lubrication via Bartholin (greater vestibular) and Skene (paraurethral) glands.",
      },
      {
        name: "Ovaries (Right & Left)",
        location: "Pelvic cavity on either side of uterus",
        function:
          "Outer cortex houses developing follicles (primordial → primary → secondary → antral → Graafian) and forms the corpus luteum (progesterone) then corpus albicans; inner medulla carries vessels and nerves.",
        clinicalNote: "Primary site of oogenesis, estrogen/progesterone synthesis, and inhibin secretion.",
      },
      {
        name: "Uterine (Fallopian) Tubes",
        location: "Extend from uterine cornua toward ovaries",
        function:
          "Infundibulum & fimbriae sweep the ovulated secondary oocyte into the tube; ampulla is the usual site of fertilization; ciliated cells and smooth muscle transport the zygote/morula toward the uterus.",
        clinicalNote: "Implantation inside the tube causes an ectopic (tubal) pregnancy.",
      },
      {
        name: "Uterus (Fundus, Body, Cavity & 3 Wall Layers)",
        location: "Central pelvis, normally anteverted & anteflexed",
        function:
          "Perimetrium (outer serosa) protects; Myometrium (smooth muscle) contracts during menstruation and labor; Endometrium (stratum functionalis shed in menses, stratum basalis regenerates it) receives the blastocyst for implantation.",
      },
      {
        name: "Cervix & Transformation Zone",
        location: "Lower narrow neck connecting uterus to vagina (Internal Os → Canal → External Os)",
        function:
          "Produces mucus (thin/watery under estrogen at ovulation; thick plug under progesterone), protects uterine cavity, and dilates during childbirth.",
        clinicalNote: "Squamocolumnar junction (transformation zone) is the key site sampled in Pap smears.",
      },
      {
        name: "Vagina & Vaginal Fornices",
        location: "Fibromuscular canal between bladder/urethra (anterior) and rectum (posterior)",
        function:
          "Receives penis during intercourse, conducts menstrual flow, and forms the birth canal. Rugae allow distension; non-keratinized stratified squamous epithelium + lactobacilli maintain protective acidity.",
      },
      {
        name: "Pelvic Support, Blood Supply, Lymphatics & Nerves",
        location: "Pelvic cavity & perineum",
        function:
          "Broad, round, ovarian, suspensory, uterosacral, and cardinal ligaments + levator ani support organs. Ovarian arteries arise from aorta; uterine arteries from internal iliacs. Pudendal nerve provides somatic perineal sensation; autonomic plexuses regulate vessels/smooth muscle.",
      },
      {
        name: "HPO Axis & 28-Day Menstrual Cycle",
        location: "Hypothalamus → Anterior Pituitary → Ovaries → Uterus",
        function:
          "Pulsatile GnRH triggers FSH (follicular growth & estrogen) and LH (theca androgens, LH surge → ovulation, corpus luteum). Proliferative phase (estrogen) precedes ovulation (~day 14); secretory phase (progesterone) prepares endometrium for implantation.",
      },
    ],
    quickFacts: [
      "Primary oocytes arrest in Prophase I until puberty; secondary oocytes arrest in Metaphase II until fertilization.",
      "Right ovarian vein drains into IVC; left ovarian vein drains into left renal vein.",
      "Fertilized zygote divides (morula → blastocyst); trophoblast implants into endometrium while inner cell mass forms the embryo.",
    ],
  },
];
