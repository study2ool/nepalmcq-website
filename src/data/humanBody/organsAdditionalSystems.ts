import type { HumanBodyPart } from "./types";
import { HUMAN_BODY_IMAGES } from "../../assets/assetPaths";

export const ADDITIONAL_HUMAN_PARTS: HumanBodyPart[] = [
  {
    id: "mouth-teeth-tongue",
    name: "Mouth, Teeth & Tongue",
    system: "Digestive",
    subtitle: "Oral cavity for mastication, taste (gustation), speech, and initial starch digestion",
    image: HUMAN_BODY_IMAGES.mouthTeethTongue,
    whatIsIt:
      "The entrance of the alimentary canal (oral cavity) housing 32 permanent heterodont teeth anchored in maxillary and mandibular sockets, a muscular taste-sensing tongue covered in lingual papillae, and three pairs of exocrine salivary glands.",
    location:
      "Inferior facial region bounded anteriorly by the orbicularis oris lips, laterally by the buccinator cheeks, superiorly by the hard and soft palates, and inferiorly by the mylohyoid floor of the mouth.",
    purpose:
      "To mechanically crush solid food into a moist, cohesive bolus, chemically initiate carbohydrate and lipid digestion, sample chemical tastants via gustation, defend against oral pathogens, and articulate speech.",
    keyMetrics: [
      { label: "Permanent / Milk Teeth", value: "32 permanent · 20 deciduous" },
      { label: "Adult Dental Formula", value: "2-1-2-3 (per quadrant)" },
      { label: "Daily Saliva Output", value: "~1.0–1.5 L/day (pH 6.3–7.0)" },
      { label: "Taste Buds Count", value: "~5,000–10,000 buds" },
      { label: "Salivary Amylase Optimum", value: "pH ~6.8 (inactivated at <4.0)" },
      { label: "Enamel Mineralization", value: "~96% hydroxyapatite crystal" },
    ],
    howItWorks: [
      "Mastication (Chewing): Muscles of mastication (masseter, temporalis, medial/lateral pterygoids via CN V3) move the mandible so incisors slice, canines tear, and premolars/molars crush food.",
      "Salivation Reflex: Food taste, texture, or even sight/smell triggers parasympathetic salivatory nuclei (CN VII & IX) to stimulate serous and mucous saliva production (~1–1.5 L/day).",
      "Chemical Initiation & Defense: Salivary amylase (ptyalin) hydrolyzes ~5–30% of starch into maltose/dextrins before stomach acid stops it; lingual lipase activates in acid; lysozyme, lactoferrin, and IgA neutralize microbes.",
      "Gustation (Taste Transduction): Tastants dissolve in saliva, enter taste pores, and depolarize receptor cells (Na⁺ for salty, H⁺ for sour, GPCRs for sweet, bitter, umami), firing signals along CN VII, IX, and X to the gustatory cortex (insula).",
      "Deglutition (Swallowing): The tongue presses the bolus against the hard palate into the oropharynx (voluntary buccal stage), triggering the medullary swallowing center to elevate the soft palate, close the glottis via the epiglottis, and initiate esophageal peristalsis.",
    ],
    types: [
      {
        name: "Permanent vs. Deciduous Teeth (2-1-2-3 vs. 2-1-0-2)",
        description:
          "Adults have 32 teeth (8 incisors, 4 canines, 8 premolars, 12 molars including 4 wisdom teeth); children have 20 milk teeth (no premolars and only 8 molars).",
      },
      {
        name: "Tongue Papillae (4 Morphological Types)",
        description:
          "Circumvallate (8–12 large V-shaped row, richest in taste buds), Fungiform (mushroom-shaped on tip/sides, taste buds), Foliate (lateral folds, taste buds in childhood), and Filiform (most numerous, keratinized friction for food grip, NO taste buds).",
      },
      {
        name: "Three Paired Salivary Glands",
        description:
          "Parotid (largest, purely serous amylase via Stensen's duct opposite upper 2nd molar), Submandibular (~70% of resting saliva, mixed serous/mucous via Wharton's duct), and Sublingual (smallest, mostly mucous via Rivinus ducts).",
      },
      {
        name: "Five Primary Taste Modalities",
        description:
          "Sweet (sugars/energy), Salty (Na⁺ electrolyte balance), Sour (H⁺ acids/spoilage), Bitter (alkaloid poison warning, lowest threshold), and Umami (L-glutamate/amino acids).",
      },
    ],
    overview:
      "The oral cavity initiates both mechanical digestion (mastication by heterodont thecodont teeth) and chemical digestion (salivary amylase and lingual lipase), while the tongue coordinates taste perception, bolus formation, swallowing, and speech articulation.",
    keyFunctions: [
      "Comminutes solid food mechanically into a soft, saliva-coated bolus for safe swallowing.",
      "Initiates enzymatic digestion of starch (salivary amylase) and minor triglycerides (lingual lipase).",
      "Evaluates food palatability and safety via five primary taste qualities and trigeminal texture/spice cues.",
      "Protects teeth and oral mucosa with bicarbonate pH buffers, lysozyme, mucin, and secretory IgA.",
      "Shapes laryngeal sound waves into intelligible consonant and vowel speech sounds.",
    ],
    parts: [
      {
        name: "Tooth Layers (Enamel, Dentin, Pulp & Cementum)",
        location: "Maxillary & mandibular alveolar sockets (gomphosis joints)",
        function:
          "Acellular Enamel (~96% hydroxyapatite, hardest body substance) shields the crown; living Dentin (~70% mineral, made by odontoblasts) forms bulk; vascular/nerve-filled Pulp nourishes the tooth; Cementum & periodontal ligament anchor the root.",
        clinicalNote:
          "Streptococcus mutans ferments dietary sucrose into lactic acid, dissolving enamel to create dental caries.",
      },
      {
        name: "Tongue Muscles (Intrinsic & Extrinsic) & Frenulum",
        location: "Floor of oral cavity anchored to hyoid & mandible",
        function:
          "Intrinsic muscles alter tongue shape for speech; extrinsic muscles (genioglossus, hyoglossus, styloglossus, palatoglossus) protrude, retract, and depress the tongue. Lingual frenulum anchors the underside.",
        clinicalNote:
          "Hypoglossal nerve (CN XII) damage causes the protruding tongue to deviate TOWARD the injured side.",
      },
      {
        name: "Hard Palate, Soft Palate, Uvula & Palatine Tonsils",
        location: "Roof of oral cavity & posterior oropharyngeal arch",
        function:
          "Bony hard palate resists chewing pressure; muscular soft palate and uvula swing upward during swallowing to seal the nasopharynx; Waldeyer's tonsillar ring guards oral entry against pathogens.",
        clinicalNote:
          "Failure of embryonic palatal shelves to fuse produces cleft palate.",
      },
      {
        name: "Parotid, Submandibular & Sublingual Salivary Glands",
        location: "Pre-auricular cheek & submandibular floor of mouth",
        function:
          "Synthesize watery serous saliva (amylase, electrolytes) and lubricating mucin, delivering ~1.5 L/day via Stensen's, Wharton's, and Rivinus ducts.",
        clinicalNote:
          "Mumps virus classically causes bilateral painful swelling of the parotid glands; stones (sialolithiasis) occur most often in the submandibular duct.",
      },
      {
        name: "Oral Mucosa & Gingiva (Gums)",
        location: "Lining cheeks, alveolar ridges, and lips",
        function:
          "Stratified squamous epithelium (keratinized on gingiva/hard palate for abrasion resistance; non-keratinized on cheeks/floor for flexibility) protects underlying tissues.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "External Carotid branches: Lingual artery (tongue), Facial & Maxillary arteries (inferior/superior alveolar arteries to teeth, palatine arteries to palate).",
      venousDrainage:
        "Lingual, facial, and pterygoid venous plexuses draining into the Internal Jugular Vein.",
      nerveSupply:
        "Muscles of mastication: CN V3; Tongue motor: CN XII (except palatoglossus via CN X). Anterior 2/3 tongue: taste = CN VII (chorda tympani), general touch/temp = CN V3; Posterior 1/3: both taste & touch = CN IX; Teeth: CN V2 (upper) & V3 (lower).",
    },
    embryologyAndHistology:
      "Oral cavity forms from ectodermal stomodeum; tooth enamel derives from oral ectoderm (ameloblasts), while dentin, pulp, and cementum derive from neural crest mesenchyme (odontoblasts). Tongue mucosa derives from pharyngeal arches I–IV.",
    clinicalConditions: [
      "Dental Caries & Periodontitis: Acid demineralization of enamel/dentin and chronic gum inflammation eroding alveolar bone support.",
      "Mumps (Viral Parotitis): Paramyxovirus infection causing parotid swelling, fever, and potential orchitis in post-pubertal males.",
      "Xerostomia (Dry Mouth): Reduced salivation (from medications, Sjögren's syndrome, or radiation) accelerating tooth decay and dysphagia.",
      "Oral Candidiasis (Thrush): Opportunistic Candida albicans fungal overgrowth forming removable white plaques.",
      "Cleft Lip / Cleft Palate: Congenital failure of maxillary/medial nasal or palatine processes to fuse during weeks 5–12.",
    ],
    quickFacts: [
      "Human dentition is Heterodont (4 tooth types), Diphyodont (2 successive sets: 20 milk + 32 permanent), and Thecodont (rooted in bony sockets).",
      "Ameloblasts (enamel-making cells) are lost once a tooth erupts, meaning true enamel cannot regenerate.",
      "All 5 tastes are detected across ALL taste-bud-bearing regions of the tongue (the classic 'tongue map' myth is false).",
      "Submandibular glands produce ~70% of resting saliva, whereas parotids surge during eating to ~50% of stimulated saliva.",
      "Wisdom teeth (3rd molars) typically erupt between ages 17 and 25—and are the most commonly impacted teeth.",
    ],
  },
  {
    id: "nose",
    name: "Nose & Olfactory System",
    system: "Sensory",
    subtitle: "Airway conditioning chamber, paranasal sinus hub, and organ of smell",
    image: HUMAN_BODY_IMAGES.nose,
    whatIsIt:
      "An osteocartilaginous respiratory entrance divided by the nasal septum into dual chambers lined inferiorly by richly vascularized respiratory mucosa and superiorly by specialized bipolar olfactory neuroepithelium.",
    location:
      "Central anterior face extending from the external nostrils (nares) back through the choanae into the nasopharynx; roofed by the ethmoid cribriform plate and floored by the hard palate.",
    purpose:
      "To warm, humidify, and filter inspired air before it enters delicate alveoli, lighten the facial skull and provide vocal resonance via paranasal sinuses, drain tears and sinus mucus, and detect thousands of airborne odorants (olfaction).",
    keyMetrics: [
      { label: "Daily Air Conditioned", value: "~10,000–12,000 L/day" },
      { label: "Inhaled Air Target State", value: "~37 °C & ~95–100% humidity" },
      { label: "Olfactory Receptors", value: "~350–400 functional human genes" },
      { label: "Olfactory Neuron Lifespan", value: "~30–60 days (continuously renewed)" },
      { label: "Paranasal Sinuses", value: "4 paired cavities (F, E, S, M)" },
      { label: "Cranial Nerve Pathway", value: "CN I (bypasses thalamus)" },
    ],
    howItWorks: [
      "Turbulent Air Conditioning: Curved nasal conchae force inhaled air into swirling eddy currents across warm venous swell-bodies (corpora cavernosa), rapidly heating air to 37 °C and saturating it with moisture.",
      "Particle Filtration & Clearance: Vibrissae hairs trap large particles (>10 μm), sticky goblet-cell mucus traps fine dust/microbes, and ciliated epithelium sweeps mucus posteriorly into the pharynx to be swallowed.",
      "Odorant Dissolution & Binding: Volatile chemicals dissolve in watery mucus from Bowman's glands at the nasal roof and bind G-protein-coupled odorant receptors on non-motile olfactory cilia.",
      "Cyclic AMP Depolarization: Receptor activation raises cAMP → opens Na⁺/Ca²⁺ channels (and Cl⁻ efflux) → depolarizes bipolar olfactory receptor neurons to fire action potentials.",
      "Direct Limbic & Cortical Routing: Unmyelinated CN I axons pierce the ethmoid cribriform plate to synapse with mitral/tufted cells inside olfactory bulb glomeruli, projecting straight to the piriform olfactory cortex, amygdala, and hippocampus (bypassing the thalamus).",
    ],
    types: [
      {
        name: "Three Nasal Conchae (Turbinates) & Meatuses",
        description:
          "Superior, Middle, and Inferior conchae create underlying grooves (meatuses): Sphenoethmoidal recess drains sphenoid sinus; Middle meatus drains frontal, maxillary & anterior ethmoid sinuses; Inferior meatus drains the nasolacrimal duct.",
      },
      {
        name: "Four Paired Paranasal Sinuses",
        description:
          "Maxillary (largest, drains upward—prone to fluid trapping), Frontal, Ethmoid air cells, and Sphenoid sinuses; all lined by mucoperiosteum continuous with the nasal cavity.",
      },
      {
        name: "Respiratory vs. Olfactory Epithelium",
        description:
          "Lower 2/3 features pseudostratified ciliated columnar epithelium with goblet cells; Upper 1/3 roof features yellowish pseudostratified olfactory epithelium lacking goblet cells (uses Bowman's glands instead).",
      },
      {
        name: "Three Olfactory Epithelial Cell Types",
        description:
          "Bipolar Olfactory Receptor Neurons (chemoreceptors), Sustentacular (supporting) cells (detoxify & insulate), and Basal stem cells (regenerate new neurons every 1–2 months).",
      },
    ],
    overview:
      "Serving both the respiratory and special sensory systems, the nose warms, moistens, and purifies inspired air across scrolled turbinates while its superior roof detects airborne molecules via Cranial Nerve I directly linked to cortical and limbic memory centers.",
    keyFunctions: [
      "Conditions inspired air (warming, humidifying, and filtering pathogens/dust) to protect lungs.",
      "Detects and discriminates thousands of volatile odorants for danger detection (smoke, spoiled food) and flavor (~80% of food 'taste' is retronasal smell).",
      "Drains paranasal sinus secretions and ocular tears into the nasal passages.",
      "Lightens the anterior skull and serves as an acoustic resonance chamber for speech.",
      "Initiates protective sneeze reflexes (via trigeminal CN V irritation) to expel irritants.",
    ],
    parts: [
      {
        name: "External Nose & Nasal Septum",
        location: "Midline nasal bridge and partition",
        function:
          "Formed by paired nasal bones, hyaline alar/lateral cartilages, and a septum (perpendicular plate of ethmoid + vomer + septal cartilage) separating left and right chambers.",
        clinicalNote:
          "Deviated septum can obstruct airflow; septal hematoma after nasal trauma risks cartilage necrosis ('saddle nose').",
      },
      {
        name: "Nasal Conchae (Superior, Middle, Inferior) & Meatuses",
        location: "Lateral nasal walls",
        function:
          "Increase mucosal surface area dramatically and create turbulent airflow so particles impact mucus; alternate engorgement (nasal cycle) every few hours.",
        clinicalNote:
          "Inferior concha is an independent skull bone; superior & middle conchae are parts of the ethmoid bone.",
      },
      {
        name: "Olfactory Neuroepithelium, Cribriform Plate & Olfactory Bulb",
        location: "Superior nasal roof beneath frontal lobe",
        function:
          "Ciliated bipolar neurons bind odorants and project CN I fascicles upward through tiny ethmoid cribriform foramina into the olfactory bulbs.",
        clinicalNote:
          "Anterior skull base fractures shearing the cribriform plate cause anosmia and clear CSF rhinorrhea.",
      },
      {
        name: "Kiesselbach's Plexus (Little's Area)",
        location: "Anteroinferior nasal septum",
        function:
          "Rich arterial anastomosis of 4 arteries (sphenopalatine, greater palatine, anterior ethmoidal, superior labial) supplying warmth to dry inspired air.",
        clinicalNote:
          "Responsible for ~90% of anterior nosebleeds (epistaxis).",
      },
      {
        name: "Paranasal Sinuses & Nasolacrimal Duct",
        location: "Surrounding frontal, ethmoid, sphenoid & maxillary bones",
        function:
          "Sinuses secrete protective mucus and lighten skull weight; nasolacrimal duct empties tears from the medial eye corner into the inferior nasal meatus.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Ophthalmic artery branches (anterior & posterior ethmoidal) + Maxillary artery (sphenopalatine & greater palatine) + Facial artery (superior labial), meeting at Kiesselbach's plexus.",
      venousDrainage:
        "Sphenopalatine, facial, and ophthalmic veins (danger: facial vein communicates with cavernous sinus via ophthalmic veins).",
      nerveSupply:
        "Special sense of smell: Olfactory nerve (CN I). General touch, pain, temperature & sneeze reflex: Trigeminal nerve (CN V1 & V2). Parasympathetic secretomotor (watery mucus): Facial nerve (CN VII via pterygopalatine ganglion).",
    },
    embryologyAndHistology:
      "Nasal pits form from ectodermal olfactory placodes during weeks 4–6; olfactory epithelium is uniquely capable of adult neurogenesis from basal cells, making CN I the only cranial nerve with lifelong neuronal replacement.",
    clinicalConditions: [
      "Allergic & Viral Rhinitis: Histamine-mediated mucosal swelling, watery rhinorrhea, and sneezing (e.g., common cold or hay fever).",
      "Sinusitis: Ostial obstruction causing trapped sinus fluid, facial tenderness, and frontal/maxillary headache.",
      "Epistaxis (Nosebleed): Anterior bleeding from Kiesselbach's plexus (manageable by pinching soft nasal alae) vs. posterior bleeding from sphenopalatine artery.",
      "Anosmia / Hyposmia: Loss of smell due to viral olfactory damage, nasal polyps, aging, or cribriform plate trauma.",
    ],
    quickFacts: [
      "Olfaction is the ONLY special sense that projects directly to the cerebral cortex & limbic system WITHOUT first relaying in the thalamus.",
      "Roughly 75–80% of what we perceive as food 'flavor' actually comes from retronasal olfaction (why food tastes bland during a cold).",
      "Maxillary sinus is the largest paranasal sinus and drains near its roof (antigravity), making it the most frequent site of sinusitis.",
      "Tears drain down the nasolacrimal duct into the inferior nasal meatus—explaining why crying triggers a runny nose.",
      "Olfactory receptor neurons undergo continuous physiological replacement every 30–60 days.",
    ],
  },
  {
    id: "pituitary-gland",
    name: "Pituitary Gland & Hypothalamus",
    system: "Endocrine & Immune",
    subtitle: "Master neuroendocrine command center linking the brain to target glands",
    image: HUMAN_BODY_IMAGES.pituitaryGland,
    whatIsIt:
      "A pea-sized (~0.5–0.6 g) master endocrine gland tethered beneath the hypothalamus by the infundibulum (pituitary stalk), pairing an epithelial glandular anterior lobe (adenohypophysis) with a neural axonal posterior lobe (neurohypophysis).",
    location:
      "Seated inside the protective bony hypophyseal fossa of the sella turcica ('Turkish saddle') in the sphenoid bone at the skull base, immediately below the optic chiasm and flanked by cavernous sinuses.",
    purpose:
      "To act as the central transducer between neural brain states (stress, circadian light, hydration, nutrition, emotion) and systemic hormonal axes governing growth, metabolism, stress adaptation, water balance, lactation, and reproduction.",
    keyMetrics: [
      { label: "Size & Weight", value: "~1.3 × 1.0 cm / ~0.5–0.6 g" },
      { label: "Anterior vs. Posterior Split", value: "~75–80% anterior · ~20–25% post." },
      { label: "Total Pituitary Hormones", value: "6 anterior + 2 posterior = 8" },
      { label: "GH Peak Secretion", value: "Deep slow-wave sleep (pulsatile)" },
      { label: "Portal Vessel System", value: "Hypothalamo-hypophyseal portal" },
      { label: "Superior Neighbor", value: "Optic chiasm (vision crossover)" },
    ],
    howItWorks: [
      "Hypothalamic Integration: Hypothalamic nuclei sample blood osmolarity, glucose, hormones, and cortical stress signals to decide endocrine output.",
      "Portal Hormonal Control (Anterior): Parvocellular hypothalamic neurons secrete releasing/inhibiting peptides (TRH, CRH, GnRH, GHRH, Somatostatin, Dopamine) into primary capillaries of the median eminence, traveling down portal veins to stimulate or inhibit 5 anterior lobe cell lineages.",
      "Anterior Secretion & Target Loops: Anterior cells release trophic hormones (TSH, ACTH, FSH, LH) and direct effectors (GH, Prolactin) into systemic veins.",
      "Axonal Transport & Release (Posterior): Magnocellular neurons in the hypothalamic supraoptic and paraventricular nuclei synthesize ADH and Oxytocin, packing them in neurophysin vesicles transported down the hypothalamo-hypophyseal tract to posterior lobe Herring bodies for action-potential-triggered release.",
      "Negative & Positive Feedback: Target hormones (cortisol, T₃/T₄, IGF-1, testosterone/estrogen) feed back negatively to suppress hypothalamic/pituitary output—whereas high pre-ovulatory estrogen briefly switches to positive feedback to trigger the LH surge.",
    ],
    types: [
      {
        name: "Adenohypophysis (Anterior Pituitary — 6 Hormones)",
        description:
          "True endocrine gland (Rathke's pouch ectoderm) secreting Growth Hormone (GH), Thyroid-Stimulating Hormone (TSH), ACTH, FSH, LH, and Prolactin (PRL).",
      },
      {
        name: "Neurohypophysis (Posterior Pituitary — 2 Hormones)",
        description:
          "Downward neural extension of the diencephalon storing and secreting hypothalamic Antidiuretic Hormone (ADH / Vasopressin) and Oxytocin.",
      },
      {
        name: "Five Anterior Pituitary Cell Types",
        description:
          "Somatotropes (GH, ~50% of anterior cells), Lactotropes (PRL), Corticotropes (ACTH from POMC), Thyrotropes (TSH), and Gonadotropes (FSH & LH).",
      },
      {
        name: "Hypothalamic Releasing vs. Inhibiting Hormones",
        description:
          "Releasing: TRH, CRH, GnRH, GHRH. Inhibiting: Somatostatin (GHIH, suppresses GH & TSH) and Dopamine (PIH, tonically suppresses Prolactin).",
      },
    ],
    overview:
      "Anchored beneath the hypothalamus in the sphenoid sella turcica, the pituitary gland bridges the nervous and endocrine systems—orchestrating linear growth, thyroid and adrenal metabolism, reproduction, childbirth, lactation, and fluid osmolarity.",
    keyFunctions: [
      "Drives childhood bone/muscle growth and adult tissue anabolism via GH and hepatic IGF-1.",
      "Controls downstream thyroid (TSH → T₃/T₄), adrenal (ACTH → cortisol), and gonadal (FSH/LH → gametes & sex steroids) glands.",
      "Maintains plasma osmolarity and arterial blood volume via ADH (V₂ renal aquaporin-2 & V₁ vasoconstriction).",
      "Induces rhythmic uterine contractions during childbirth and milk let-down via oxytocin positive feedback.",
      "Initiates and sustains breast milk synthesis after delivery via prolactin.",
    ],
    parts: [
      {
        name: "Hypothalamus (Supraoptic, Paraventricular & Arcuate Nuclei)",
        location: "Ventral diencephalon forming walls/floor of 3rd ventricle",
        function:
          "True 'master' regulator: supraoptic nucleus makes primarily ADH; paraventricular nucleus makes primarily Oxytocin; arcuate/median eminence nuclei control anterior releasing hormones.",
      },
      {
        name: "Infundibulum & Hypothalamo-Hypophyseal Portal System",
        location: "Pituitary stalk connecting hypothalamus to pituitary",
        function:
          "Portal veins deliver concentrated picogram bursts of hypothalamic releasing hormones straight to anterior pituitary cells without systemic dilution, while unmyelinated tracts carry ADH/oxytocin to the posterior lobe.",
        clinicalNote:
          "Stalk transection cuts off dopamine, paradoxically RAISING prolactin (causing galactorrhea) while dropping all other anterior hormones.",
      },
      {
        name: "Anterior Pituitary (Pars Distalis, Pars Intermedia, Pars Tuberalis)",
        location: "Anterior ~75–80% of pituitary gland",
        function:
          "Synthesizes and releases GH, TSH, ACTH, FSH, LH, and Prolactin (and MSH precursor POMC in pars intermedia).",
        clinicalNote:
          "Enlarging pituitary macroadenomas push upward on the optic chiasm, classically causing bitemporal hemianopsia (loss of lateral peripheral vision).",
      },
      {
        name: "Posterior Pituitary (Pars Nervosa & Herring Bodies)",
        location: "Posterior ~20–25% of pituitary gland",
        function:
          "Stores axonal secretory swellings (Herring bodies) and glial-like pituicytes to release ADH and Oxytocin on neural demand.",
        clinicalNote:
          "Damage to supraoptic neurons or posterior pituitary causes Central Diabetes Insipidus.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Superior Hypophyseal Arteries (from internal carotid) form the primary capillary plexus of the median eminence → portal veins → anterior lobe sinusoids; Inferior Hypophyseal Arteries supply the posterior lobe directly.",
      venousDrainage:
        "Hypophyseal veins drain into adjacent Cavernous Sinuses → petrosal sinuses → Internal Jugular Veins.",
      nerveSupply:
        "Posterior lobe receives direct hypothalamo-hypophyseal axonal tracts; anterior lobe is hormonally (not synaptically) controlled via portal blood.",
    },
    embryologyAndHistology:
      "Dual embryonic origin: Anterior lobe develops upward from oral roof ectoderm (Rathke's pouch), whereas Posterior lobe grows downward from diencephalic neural ectoderm (infundibulum). Anterior lobe stains as acidophils (GH, PRL) and basophils (FSH, LH, ACTH, TSH).",
    clinicalConditions: [
      "Gigantism vs. Acromegaly: GH-secreting adenoma before epiphyseal plate closure (tall stature) vs. after closure (enlarged jaw, brow, hands, feet, organomegaly).",
      "Pituitary Dwarfism vs. Sheehan Syndrome: Childhood GH deficiency vs. postpartum pituitary ischemic necrosis following severe obstetric hemorrhage (inability to lactate, amenorrhea).",
      "Central Diabetes Insipidus: ADH deficiency causing up to 10–15 L/day of dilute polyuria and hypernatremia.",
      "SIADH (Syndrome of Inappropriate ADH): Excessive ADH causing water retention, concentrated urine, and dangerous hyponatremia.",
      "Prolactinoma: Most common hormone-secreting pituitary tumor causing galactorrhea, amenorrhea, and infertility.",
    ],
    quickFacts: [
      "Mnemonic for Anterior Pituitary hormones: FLAT PiG — FSH, LH, ACTH, TSH (Tropic), Prolactin, GH (Direct).",
      "Pituitary hormones are ALL peptides/proteins or glycoproteins (TSH, FSH, LH share an identical α-subunit with hCG!).",
      "Prolactin is the ONLY anterior pituitary hormone under predominant tonic INHIBITION (by hypothalamic dopamine).",
      "Oxytocin mediates the two classic positive-feedback loops in human physiology: Ferguson reflex in labor and milk let-down during suckling.",
      "Growth hormone (GH) promotes muscle/bone anabolism via liver-derived IGF-1 while raising blood glucose (diabetogenic/anti-insulin effect).",
    ],
  },
  {
    id: "lymphatic-system",
    name: "Lymphatic System & Thymus",
    system: "Endocrine & Immune",
    subtitle: "Fluid-recovery drainage network, fat transporter, and adaptive immune hub",
    image: HUMAN_BODY_IMAGES.lymphaticSystem,
    whatIsIt:
      "A one-way open-ended drainage and immune surveillance system composed of blind-ended lymphatic capillaries, valved collecting vessels, hundreds of lymph nodes, primary lymphoid organs (thymus & red bone marrow), and mucosa-associated lymphoid tissue (tonsils, Peyer's patches, appendix).",
    location:
      "Permeates nearly every vascularized tissue (absent in CNS parenchyma, cornea, cartilage, epidermis, and bone marrow), with dense node clusters in cervical, axillary, mediastinal, mesenteric, and inguinal regions, and the thymus in the superior mediastinum.",
    purpose:
      "To recover ~3 L/day of leaked capillary fluid and plasma proteins back into venous blood, transport absorbed long-chain dietary fats from the intestine, educate self-tolerant T lymphocytes, and filter pathogens to trigger adaptive immunity.",
    keyMetrics: [
      { label: "Daily Lymph Returned", value: "~2–4 L/day back to subclavian veins" },
      { label: "Lymph Nodes in Body", value: "~500–700 nodes" },
      { label: "Thoracic Duct Drainage", value: "~75% of body (via cisterna chyli)" },
      { label: "Thymus Peak Weight", value: "~35–40 g at puberty (then involutes)" },
      { label: "Lymph Flow Direction", value: "One-way only (tissues → veins)" },
      { label: "B vs. T Maturation Sites", value: "B = Bone marrow · T = Thymus" },
    ],
    howItWorks: [
      "Interstitial Fluid Uptake: Overlapping endothelial minivalves in blind-ended lymphatic capillaries swing inward like one-way flaps when tissue fluid pressure rises, admitting water, leaked albumin, cell debris, and bacteria.",
      "Valved One-Way Propulsion: Smooth muscle peristalsis in collecting vessels, skeletal muscle compression, arterial pulsations, and thoracic respiratory suction pump lymph past semilunar valves toward the trunk.",
      "Lymph Node Screening: Afferent lymph enters the node's subcapsular sinus and slows dramatically; macrophages phagocytose debris while dendritic cells present antigens to cortical B cells (forming plasma cells & antibodies) and paracortical T cells.",
      "Chyle Transport: Intestinal villus lacteals absorb chylomicrons (dietary triglycerides + cholesterol), turning clear lymph milky-white ('chyle') and draining into the cisterna chyli.",
      "Venous Return & T-Cell Education: Thoracic duct empties into the left venous angle (left subclavian + internal jugular veins) while the right lymphatic duct empties into the right venous angle. Simultaneously, the thymus trains immature thymocytes via positive/negative selection, destroying >95% that fail self-tolerance.",
    ],
    types: [
      {
        name: "Primary (Central) Lymphoid Organs",
        description:
          "Red Bone Marrow (produces all blood/immune cells & matures B lymphocytes) and Thymus (matures T lymphocytes into self-tolerant CD4+ helper and CD8+ cytotoxic T cells).",
      },
      {
        name: "Secondary (Peripheral) Lymphoid Organs",
        description:
          "Lymph Nodes (filter tissue lymph), Spleen (filters circulating blood), and MALT — Tonsils, Peyer's patches, and Appendix (screen inhaled & ingested pathogens).",
      },
      {
        name: "Terminal Collecting Ducts (2 Main Trunks)",
        description:
          "Right Lymphatic Duct (drains right head/neck, right arm, right thorax) vs. Thoracic Duct (~40 cm long, starts at L1–L2 cisterna chyli and drains bilateral lower body, abdomen, and left upper body).",
      },
      {
        name: "Adaptive Lymphocytes (B Cells, T Cells, NK Cells)",
        description:
          "B cells mediate humoral immunity (plasma cells secreting IgG/IgA/IgM/IgE/IgD); T cells mediate cell-mediated immunity (CD4+ orchestrators, CD8+ killers); NK cells kill virus-infected/tumor cells innately.",
      },
    ],
    overview:
      "Complementing the cardiovascular and immune systems, the lymphatic network prevents tissue edema by reclaiming ~3 L/day of interstitial fluid, delivers dietary chylomicrons to blood, educates T cells in the thymus, and screens lymph through ~600 lymph nodes.",
    keyFunctions: [
      "Returns excess interstitial fluid and escaped plasma proteins to blood to maintain blood volume and prevent edema.",
      "Absorbs and transports fat-soluble vitamins (A, D, E, K) and long-chain fatty acids as chylomicrons.",
      "Educates T cells in the thymus via thymosin and strict positive/negative selection (preventing autoimmunity).",
      "Filters pathogens, cellular debris, and metastatic cancer cells inside lymph nodes.",
      "Coordinates mucosal immune defense at respiratory and digestive portals via tonsils and Peyer's patches.",
    ],
    parts: [
      {
        name: "Lymphatic Capillaries & Lacteals",
        location: "Interstitial capillary beds & small intestinal villi",
        function:
          "Anchored to collagen by anchoring filaments so rising interstitial pressure opens endothelial minivalves; specialized intestinal lacteals absorb lipid chyle.",
        clinicalNote:
          "Unlike blood capillaries, lymphatic capillaries lack a continuous basement membrane and tight junctions.",
      },
      {
        name: "Lymph Nodes (Cortex, Paracortex & Medulla)",
        location: "Superficial & deep clusters (cervical, axillary, inguinal, mesenteric)",
        function:
          "Outer cortex houses B-cell germinal centers; paracortex houses T cells & high endothelial venules; medulla houses plasma cells and macrophages. More afferent vessels than efferent vessels slow flow for thorough screening.",
        clinicalNote:
          "Painful mobile nodes suggest infection; painless hard fixed nodes suggest lymphoma or metastatic cancer.",
      },
      {
        name: "Thymus Gland",
        location: "Superior anterior mediastinum behind sternum, anterior to great vessels",
        function:
          "Bilobed organ with cortex (immature T-cell selection) and medulla (Hassall's corpuscles & negative selection); secretes thymosin/thymopoietin; undergoes fatty involution after puberty.",
        clinicalNote:
          "DiGeorge syndrome (22q11.2 deletion) causes thymic aplasia and severe T-cell immunodeficiency.",
      },
      {
        name: "Thoracic Duct, Cisterna Chyli & Right Lymphatic Duct",
        location: "Prevertebral thorax emptying into subclavian–internal jugular junctions",
        function:
          "Deliver filtered lymph and intestinal chylomicrons back into low-pressure central venous blood.",
        clinicalNote:
          "Thoracic duct injury after chest surgery leaks milky chyle into the pleural cavity (chylothorax).",
      },
      {
        name: "MALT (Waldeyer's Tonsillar Ring, Peyer's Patches & Appendix)",
        location: "Pharynx, distal ileum, and cecum",
        function:
          "Unencapsulated lymphoid follicles with M cells sampling luminal antigens to produce protective secretory IgA.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Thymus supplied by internal thoracic & inferior thyroid arteries; lymph nodes supplied via hilar nutrient arterioles branching into cortical capillaries.",
      venousDrainage:
        "Thymic veins empty into left brachiocephalic vein; lymph node venules drain alongside efferent lymphatics; terminal lymph ducts empty into left and right venous angles.",
      nerveSupply:
        "Autonomic sympathetic and parasympathetic fibers modulate smooth muscle peristalsis in large collecting lymphatic vessels and lymph node capsules.",
    },
    embryologyAndHistology:
      "Lymphatic vessels sprout from embryonic cardinal veins (mesoderm) around week 5–6; the Thymus uniquely has a dual origin—endodermal 3rd pharyngeal pouch epithelium forming Hassall's corpuscles populated by bone-marrow-derived lymphoid precursors.",
    clinicalConditions: [
      "Lymphedema & Elephantiasis: Obstruction of lymphatics (e.g., Wuchereria bancrofti filarial worms or axillary node dissection) causing chronic protein-rich swelling.",
      "Hodgkin & Non-Hodgkin Lymphoma: Malignant clonal expansion of lymphocytes inside lymph nodes (Reed–Sternberg cells in Hodgkin lymphoma).",
      "Tonsillitis & Infectious Mononucleosis: Acute pharyngeal lymphoid enlargement from bacterial/viral (EBV) infection.",
      "Severe Combined Immunodeficiency / DiGeorge Syndrome: Absent T or B cell development causing life-threatening opportunistic infections.",
    ],
    quickFacts: [
      "Virchow's node (left supraclavicular lymph node) receives thoracic duct drainage and often enlarges in abdominal/gastric malignancies.",
      "Lymph has NO red blood cells and lower protein concentration than blood plasma—except intestinal chyle, which is rich in fat.",
      "T cells undergo positive selection in the thymic cortex (can recognize self-MHC) and negative selection in the medulla (do not attack self-antigens).",
      "Unlike the spleen (blood filter with no afferent lymphatics), lymph nodes are the ONLY organs that filter lymph.",
      "Thymus retains functional capacity in adults despite shrinking and filling with adipose tissue after puberty.",
    ],
  },
  {
    id: "male-reproductive-system",
    name: "Male Reproductive System",
    system: "Reproductive",
    subtitle: "Anatomy & physiology of spermatogenesis, testosterone synthesis, and semen transport",
    image: HUMAN_BODY_IMAGES.maleReproductiveSystem,
    whatIsIt:
      "An integrated reproductive system consisting of paired gonads (testes housed in the scrotum), a sperm maturation and transport ductal tract (epididymis, vas deferens, ejaculatory duct, urethra), three accessory sex glands, and the copulatory penis.",
    location:
      "The testes hang externally in the scrotal pouch (~2–3 °C cooler than core temperature), while the prostate, seminal vesicles, and bulbourethral glands sit inside the pelvic cavity inferior to the urinary bladder.",
    purpose:
      "To continuously generate haploid male gametes (spermatozoa) from puberty onward, synthesize testosterone for sexual development and anabolism, nourish/store sperm, and deposit semen inside the female reproductive tract.",
    keyMetrics: [
      { label: "Optimal Scrotal Temp", value: "~34–35 °C (2–3 °C below core)" },
      { label: "Spermatogenesis Duration", value: "~64–74 days (millions/day)" },
      { label: "Normal Semen Volume / pH", value: "~2–5 mL / pH 7.2–7.8" },
      { label: "Normal Sperm Concentration", value: "≥15–20 million/mL (~40–300M)" },
      { label: "Semen Fluid Composition", value: "65% SV · 25% Prostate · <5% Sperm" },
      { label: "Prostate Location", value: "Inferior to bladder (prostatic urethra)" },
    ],
    howItWorks: [
      "HPG Hormonal Axis: Hypothalamic GnRH stimulates anterior pituitary LH (acting on interstitial Leydig cells to synthesize testosterone) and FSH (acting on Sertoli cells to drive spermatogenesis and secrete androgen-binding protein & inhibin).",
      "Spermatogenesis (~64–74 Days): Diploid spermatogonia at the basement membrane of seminiferous tubules divide mitotically, enter meiosis I/II to yield 4 haploid spermatids per primary spermatocyte, and remodel via spermiogenesis into streamlined sperm.",
      "Epididymal Maturation & Storage: Non-motile sperm sweep through rete testis and efferent ductules into the ~6 m coiled epididymis, gaining forward motility and fertilizing potential while stored in the tail.",
      "Emission & Erection: Parasympathetic sacral nerves (S2–S4) release nitric oxide (NO), dilating helicine arteries and engorging erectile tissue; during climax, sympathetic impulses trigger smooth muscle peristalsis moving sperm up the vas deferens to mix with seminal vesicle and prostate fluids.",
      "Ejaculation: Somatic pudendal nerves trigger rhythmic contractions of bulbospongiosus muscles, expelling ~2–5 mL of alkaline semen through the spongy urethra.",
    ],
    types: [
      {
        name: "Testicular Cells: Sertoli vs. Leydig",
        description:
          "Sertoli (sustentacular) cells inside tubules form the tight blood–testis barrier, phagocytose excess cytoplasm, respond to FSH, and secrete inhibin; Leydig (interstitial) cells outside tubules respond to LH to secrete testosterone.",
      },
      {
        name: "Three Male Accessory Glands",
        description:
          "Seminal Vesicles (~60–70% semen volume, yellow fructose & prostaglandins), Prostate Gland (~25–30%, milky citrate, clotting enzymes & PSA), and Bulbourethral / Cowper's Glands (clear alkaline pre-ejaculate neutralizing urethral urine acidity).",
      },
      {
        name: "Three Regions of a Spermatozoon",
        description:
          "Head (condensed haploid 23-chromosome nucleus capped by enzyme-rich Acrosome with hyaluronidase/acrosin), Midpiece (helical sheath of Mitochondria generating ATP), and Tail / Flagellum (9+2 axoneme).",
      },
      {
        name: "Three Segments of Male Urethra",
        description:
          "Prostatic urethra (passes through prostate, receives ejaculatory ducts), Membranous urethra (passes urogenital diaphragm/external sphincter), and Spongy/Penile urethra (longest, ~15 cm inside corpus spongiosum).",
      },
    ],
    overview:
      "Comprises paired testes (sperm & testosterone synthesis), epididymis & vas deferens (maturation & propulsion), seminal vesicles, prostate & bulbourethral glands (seminal plasma production), and the dual-purpose erectile urethra-bearing penis.",
    keyFunctions: [
      "Generates continuous haploid spermatozoa (23,X or 23,Y) via meiosis and spermiogenesis.",
      "Synthesizes testosterone (converted partly to more potent DHT by 5α-reductase in prostate/skin) for secondary sexual traits and libido.",
      "Maintains testicular thermoregulation via dartos muscle, cremaster muscle, and pampiniform plexus.",
      "Formulates alkaline, fructose-rich seminal fluid to fuel sperm mitochondria and buffer acidic vaginal pH.",
      "Coordinates autonomic erection (parasympathetic 'Point') and ejaculation (sympathetic 'Shoot').",
    ],
    parts: [
      {
        name: "Scrotum & Testes (Tunica Albuginea & Seminiferous Tubules)",
        location: "External scrotal sac divided by midline septum",
        function:
          "Each testis holds ~250–300 lobules packed with coiled seminiferous tubules (site of spermatogenesis) and interstitial Leydig cells; cremaster & dartos muscles raise/lower testes to regulate temperature.",
        clinicalNote:
          "Testicular torsion twists the spermatic cord, cutting off venous/arterial flow—a surgical emergency within 6 hours.",
      },
      {
        name: "Epididymis & Vas Deferens (inside Spermatic Cord)",
        location: "Posterior testis ascending through inguinal canal into pelvis",
        function:
          "6 m coiled epididymis concentrates and matures sperm for ~12–21 days; muscular vas deferens transports sperm rapidly over the ureter and behind the bladder to join the seminal vesicle duct.",
        clinicalNote:
          "Bilateral ligation of the vas deferens (vasectomy) provides permanent contraception while testosterone levels remain unchanged.",
      },
      {
        name: "Seminal Vesicles & Ejaculatory Ducts",
        location: "Posterior base of urinary bladder",
        function:
          "Secrete ~65% of semen volume rich in fructose (ATP fuel for sperm), prostaglandins (stimulate female tract contractions), and semenogelin (temporarily coagulates semen).",
      },
      {
        name: "Prostate Gland & Bulbourethral (Cowper's) Glands",
        location: "Inferior to bladder neck & within deep perineal pouch",
        function:
          "Prostate secretes citrate, zinc, and Prostate-Specific Antigen (PSA, which liquefies semen coagulum after ~20 min); bulbourethral glands secrete lubricating mucus that flushes acidic urine traces.",
        clinicalNote:
          "Benign Prostatic Hyperplasia (BPH) compresses the prostatic urethra causing weak urinary stream; peripheral zone is the classic site of prostate cancer.",
      },
      {
        name: "Penis (Paired Corpora Cavernosa & Corpus Spongiosum)",
        location: "External anterior perineum",
        function:
          "Erectile vascular sinusoids engorge with arterial blood (compressing emissary veins to trap blood for rigidity); midline corpus spongiosum expands into the glans penis and keeps the urethra open during ejaculation.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Testicular Arteries arising directly from the abdominal aorta (reflecting abdominal embryonic origin); Internal Pudendal Artery supplies penis and perineum.",
      venousDrainage:
        "Pampiniform venous plexus wraps the testicular artery (cooling warm arterial blood by countercurrent exchange) → Right testicular vein drains to IVC; Left testicular vein drains at 90° into Left Renal Vein.",
      nerveSupply:
        "Parasympathetic S2–S4 pelvic splanchnic nerves trigger erection (NO/cGMP); Sympathetic T12–L2 hypogastric nerves trigger emission; Somatic pudendal nerve (S2–S4) drives ejaculation.",
    },
    embryologyAndHistology:
      "Gonads arise from intermediate mesoderm (genital ridge): SRY gene on Y chromosome triggers Sertoli cells to secrete Anti-Müllerian Hormone (AMH, regressing paramesonephric ducts) and Leydig testosterone to preserve Wolffian (mesonephric) ducts (epididymis, vas deferens, seminal vesicles). Testes descend through the inguinal canal via the gubernaculum before birth.",
    clinicalConditions: [
      "Benign Prostatic Hyperplasia (BPH): Age-related DHT-driven enlargement of the transitional zone compressing the prostatic urethra.",
      "Cryptorchidism: Undescended testis arrested along the inguinal path—impairs fertility and elevates germ-cell tumor risk if uncorrected.",
      "Varicocele: Dilated pampiniform plexus ('bag of worms' usually on the left side due to perpendicular renal vein drainage) raising scrotal heat.",
      "Erectile Dysfunction & Testicular Torsion: Impaired NO/cGMP arterial engorgement vs. acute twisting of the spermatic cord.",
      "Prostate Carcinoma: Most common non-skin malignancy in men, monitored via digital rectal exam and serum PSA levels.",
    ],
    quickFacts: [
      "Left varicocele is far more common (~85–90%) because the left testicular vein enters the left renal vein at a sharp 90° angle against higher pressure.",
      "One primary spermatocyte yields 4 equal functional spermatozoa, whereas one primary oocyte yields 1 ovum + polar bodies.",
      "Sperm gain full motility in the epididymis, but require 'capacitation' inside the female reproductive tract before the acrosome reaction can fertilize an oocyte.",
      "Autonomic mnemonic: 'Point' (Erection) = Parasympathetic; 'Shoot' (Ejaculation) = Sympathetic + Somatic.",
      "Pampiniform plexus acts as a countercurrent heat exchanger, cooling 37 °C aortic arterial blood down to ~34–35 °C before entering the testis.",
    ],
  },
];
