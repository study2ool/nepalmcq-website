import type { ChemistryTopic } from "./types";

export const EXTENDED_NEB_CHEMISTRY_TOPICS: ChemistryTopic[] = [
  {
    id: "volumetric-analysis-titrations",
    name: "Volumetric Analysis & Titration Chemistry",
    domain: "Physical Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Primary/secondary standards, normality equations, acid-base, redox KMnO₄/K₂Cr₂O₇ & iodometry",
    image: "/images/chemistry/volumetric-analysis-titrations.svg",
    heroFormula: "N₁V₁ = N₂V₂  |  2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂  |  I₂ + 2S₂O₃²⁻",
    whatIsIt:
      "Volumetric (titrimetric) analysis determines unknown solution concentration by measuring the exact volume of a standardized titrant required to react completely at the equivalence point.",
    whereApplied:
      "Applies to NEB Grade 12 practical lab titrations (oxalic acid vs. KMnO₄, Na₂CO₃ vs. HCl, Mohr's salt vs. K₂Cr₂O₇, CuSO₄ iodometry, and EDTA water hardness).",
    purpose:
      "To prepare primary standard solutions accurately, choose appropriate indicators, perform back/double-indicator titrations, and compute g/L strength and % purity.",
    keyMetrics: [
      { label: "Law of Equivalence", value: "N₁V₁ = N₂V₂  (Gram-eq of A = Gram-eq of B)" },
      { label: "Normality ↔ Strength", value: "Strength (g/L) = Normality × Equivalent Weight" },
      { label: "Methyl Orange pH Range", value: "3.1 (Red) – 4.4 (Yellow)  [Weak Base + Strong Acid]" },
      { label: "Phenolphthalein pH Range", value: "8.3 (Colorless) – 10.0 (Pink)  [Weak Acid + Strong Base]" },
      { label: "Oxalic Acid Eq. Weight", value: "H₂C₂O₄·2H₂O: 126 / 2 = 63 g/eq (Acid & Redox)" },
      { label: "Mohr's Salt Eq. Weight", value: "FeSO₄·(NH₄)₂SO₄·6H₂O: 392 / 1 = 392 g/eq" },
    ],
    howItWorks: [
      "Primary vs. Secondary Standards: Primary standards (anhydrous Na₂CO₃, oxalic acid dihydrate, K₂Cr₂O₇, Mohr's salt) are pure, non-hygroscopic, and weighable directly; secondary standards (NaOH, HCl, KMnO₄) must first be standardized.",
      "End Point vs. Equivalence Point: Equivalence point is stoichiometric theoretical completion (N₁V₁ = N₂V₂); end point is the visible indicator color transition ideally matching the equivalence pH jump.",
      "Acidimetry & Alkalimetry Indicator Selection: Match indicator transition interval inside the steep pH vertical jump—phenolphthalein for weak acid–strong base (pH ~8.7), methyl orange for strong acid–weak base (pH ~5.3), neither for weak acid–weak base!",
      "Redox Titrations (KMnO₄ vs. K₂Cr₂O₇): KMnO₄ acts as a self-indicator in dilute H₂SO₄ medium (heated to 60–70°C for oxalic acid!); K₂Cr₂O₇ requires an internal indicator like diphenylamine or N-phenylanthranilic acid.",
      "Iodimetry vs. Iodometry: Iodimetry directly titrates reducing agents (As₂O₃, Na₂S₂O₃) with standard I₂; Iodometry treats an oxidizer (Cu²⁺, Cl₂, Cr₂O₇²⁻) with excess KI to liberate equivalent I₂, then titrates with Na₂S₂O₃ (starch indicator).",
    ],
    types: [
      {
        name: "Acid–Base Double-Indicator Titration",
        formula: "V_Na₂CO₃ = 2(V_MO − V_Ph)  |  V_NaOH = 2V_Ph − V_MO",
        description:
          "With a NaOH + Na₂CO₃ mixture: Phenolphthalein marks complete NaOH + ½ Na₂CO₃ (to NaHCO₃); Methyl orange thereafter marks remaining ½ Na₂CO₃ → CO₂ + H₂O.",
      },
      {
        name: "Permanganometry (Self-Indicated Redox)",
        formula: "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O  [dil. H₂SO₄ ONLY]",
        description:
          "Always acidify KMnO₄ with dil. H₂SO₄ ONLY! Never HCl (KMnO₄ oxidizes Cl⁻ to Cl₂) and never HNO₃ (HNO₃ itself is an oxidizing agent).",
      },
      {
        name: "Iodometric Titration of Copper(II)",
        formula: "2Cu²⁺ + 4I⁻ → Cu₂I₂↓ + I₂  |  I₂ + 2Na₂S₂O₃ → Na₂S₄O₆ + 2NaI",
        description:
          "Add starch only near the pale-straw end point so blue starch-I₃⁻ doesn't trap iodine permanently.",
      },
      {
        name: "Back Titration & % Purity",
        formula: "Eq(sample) = Eq(total added) − Eq(back-titrated)",
        description:
          "Add a known excess volume of standard acid/base to an insoluble sample (e.g., CaCO₃), then titrate leftover reagent to assay % purity.",
      },
    ],
    overview:
      "Volumetric analysis connects stoichiometry directly to laboratory execution—using exact normality relations, acid selection rules, and indicator pH windows to assay unknown samples rapidly.",
    keyPrinciples: [
      "During dilution (adding pure water), total milliequivalents and millimoles remain strictly conserved: N₁V₁ = N₂V₂ and M₁V₁ = M₂V₂.",
      "KMnO₄ solutions are never primary standards because traces of organic matter or MnO₂ in water catalyze decomposition.",
      "NaOH pellets cannot be weighed as a primary standard because NaOH is deliquescent and absorbs atmospheric CO₂ to form Na₂CO₃.",
      "Starch indicator turns deep blue with triiodide (I₃⁻) only in cold solutions; hot solutions break the amylose-iodine complex.",
    ],
    concepts: [
      {
        name: "Normality–Molarity–Percentage Strength Bridge",
        formula: "M = (10 × d × %w/w) / M_molar  |  N = n-factor × M  |  S (g/L) = N × E",
        explanation:
          "Allows immediate conversion from commercial reagent bottle density d and mass percentage into molarity and normality.",
        examNote:
          "Decimolar (M/10) = 0.1 M; Semimolar (M/2) = 0.5 M; Centinormal (N/100) = 0.01 N.",
      },
      {
        name: "KMnO₄ + Oxalic Acid Autocatalysis",
        formula: "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂↑ + 8H₂O",
        explanation:
          "Initially slow at room temperature; heating to ~60–70°C speeds up initial reaction until Mn²⁺ product acts as an autocatalyst!",
      },
      {
        name: "Sodium Thiosulfate Equivalent Weight in Iodometry",
        formula: "2S₂O₃²⁻ (+2) → S₄O₆²⁻ (+2.5);  ΔON per mole Na₂S₂O₃ = 1 → Eq.Wt = M",
        explanation:
          "Although 2 moles of Na₂S₂O₃ lose 2 electrons overall, each mole of Na₂S₂O₃ loses 1 electron, so Equivalent Weight = Molar Mass (158 anhydrous / 248 pentahydrate).",
      },
      {
        name: "Mohr Precipitation Titration (Cl⁻ vs. AgNO₃)",
        formula: "Ag⁺ + Cl⁻ → AgCl↓ (white)  →  2Ag⁺ + CrO₄²⁻ → Ag₂CrO₄↓ (brick red)",
        explanation:
          "K₂CrO₄ indicator precipitates brick-red Ag₂CrO₄ only after practically all Cl⁻ precipitates as less-soluble AgCl (must stay neutral pH 6.5–9).",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "N₁V₁ = N₂V₂;  V₁ + V₂ titration of NaOH/Na₂CO₃/NaHCO₃;  2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻",
      unitsAndConditions:
        "Burette reads to ±0.05 mL; Titre values must be concordant within 0.1 mL; Oxalic acid vs KMnO₄ must be titrated warm (60–70°C).",
      laboratoryAndIndustrialApplications:
        "NEB Grade 12 volumetric practicals, vinegar acetic acid assay, vitamin C iodimetric estimation, dissolved oxygen (Winkler method), and water hardness (EDTA).",
    },
    mechanismAndConditionNotes:
      "When mixing multiple acids or bases, compute Net Milliequivalents = |Σ(N_a V_a) − Σ(N_b V_b)| divided by Total Volume (V₁ + V₂ + ...); excess H⁺ or OH⁻ directly fixes final pH.",
    commonMistakes: [
      "Using conc. HCl to acidify KMnO₄ in Fe²⁺ titration — Cl⁻ gets oxidized to Cl₂ gas, inflating the titre reading!",
      "Reading the lower meniscus for dark-colored KMnO₄ — KMnO₄ hides the lower meniscus, so always read the UPPER meniscus in the burette.",
      "Thinking Na₂S₂O₃ has n-factor 2 because of two sulfur atoms — average oxidation state changes from +2 to +2.5 per S (+0.5 × 2 S = 1 e⁻/mol), so n-factor = 1.",
      "Adding starch at the very start of an iodometric titration — excess I₂ forms an insoluble complex with starch that reacts sluggishly near the end point.",
    ],
    quickFacts: [
      "Primary standards must be >99.9% pure, non-hygroscopic, stable in air, and have high equivalent mass.",
      "Anhydrous Na₂CO₃ (Eq.Wt = 106/2 = 53) is the gold-standard primary standard for standardizing HCl.",
      "For K₂Cr₂O₇ vs Fe²⁺, diphenylamine turns violet-blue at oxidation; K₃[Fe(CN)₆] serves as external indicator (no blue color at end point).",
      "In Winkler's Dissolved Oxygen test, Mn²⁺ oxidizes to Mn⁴⁺, then liberates I₂ equivalent to O₂.",
    ],
  },
  {
    id: "chemical-kinetics-catalysis",
    name: "Chemical Kinetics, Rate Laws & Catalysis",
    domain: "Physical Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Rate expressions, order vs. molecularity, zero/1st/2nd-order half-lives, Arrhenius & catalysts",
    image: "/images/chemistry/chemical-kinetics-catalysis.svg",
    heroFormula: "Rate = k[A]^x[B]^y  |  t₁/₂ = 0.693/k (1st)  |  k = A e^(−E_a/RT)",
    whatIsIt:
      "Chemical kinetics quantifies reaction speeds, rate laws, reaction mechanisms (rate-determining steps), temperature sensitivity via activation energy, and catalytic acceleration.",
    whereApplied:
      "Applies to industrial catalyst selection (Haber, Contact), pharmaceutical shelf-life estimation, radioactive/first-order decay, and atmospheric reaction modeling.",
    purpose:
      "To determine reaction order experimentally, compute rate constants and half-lives, evaluate activation energy from Arrhenius plots, and distinguish order from molecularity.",
    keyMetrics: [
      { label: "General Units of k", value: "(mol L⁻¹)^(1−n) s⁻¹  (n = overall order)" },
      { label: "Zero-Order Rate & t₁/₂", value: "[A] = [A]₀ − kt  |  t₁/₂ = [A]₀ / (2k)" },
      { label: "First-Order Rate & t₁/₂", value: "k = (2.303/t)log([A]₀/[A])  |  t₁/₂ = 0.693 / k" },
      { label: "Second-Order Half-Life", value: "t₁/₂ = 1 / (k[A]₀)  (∝ 1/[A]₀)" },
      { label: "First-Order t₉₉.₉% Rule", value: "t₉₉.₉% = 10 × t₅₀% (10 half-lives ≈ 99.9% done)" },
      { label: "Temperature Coefficient", value: "k(T+10°C) / k(T) ≈ 2 to 3 (doubles/triples per 10 K)" },
    ],
    howItWorks: [
      "Differential Rate & Stoichiometry: For aA + bB → cC + dD, Rate = −(1/a)d[A]/dt = −(1/b)d[B]/dt = +(1/c)d[C]/dt = +(1/d)d[D]/dt.",
      "Rate Law & Order: Rate = k[A]^x[B]^y where x and y are determined ONLY experimentally (not necessarily a and b!); overall order n = x + y (can be 0, integer, fractional, or negative).",
      "Molecularity vs. Order: Molecularity is the integer count (1, 2, rarely 3) of species colliding simultaneously in a single ELEMENTARY step; complex multi-step reactions have no single molecularity—their overall rate matches the slowest Rate-Determining Step (RDS).",
      "Arrhenius Energy Barrier: Only molecules colliding with kinetic energy ≥ Threshold Energy (E_t) and proper spatial orientation form products; fraction of successful collisions scales with e^(−E_a/RT).",
      "Catalysis Mechanism: A positive catalyst opens an alternative reaction pathway with LOWER activation energy (E_a,cat < E_a), accelerating BOTH forward and reverse rates equally without shifting equilibrium constant K!",
    ],
    types: [
      {
        name: "Zero-Order Reactions (t₁/₂ ∝ [A]₀)",
        formula: "H₂(g) + Cl₂(g) —(hν)→ 2HCl  |  2NH₃ —(Pt/W, high P)→ N₂ + 3H₂",
        description:
          "Rate = k (independent of reactant concentration). Classics: Photochemical H₂ + Cl₂ over water; Ammonia decomposition on hot Pt/W surface; Enzyme kinetics at saturation.",
      },
      {
        name: "First-Order Reactions (t₁/₂ Independent of [A]₀)",
        formula: "2N₂O₅ → 4NO₂ + O₂  |  2H₂O₂ → 2H₂O + O₂  |  k = (2.303/t)log(a/(a−x))",
        description:
          "Radioactive decay, N₂O₅ decomposition, SO₂Cl₂ dissociation, H₂O₂ decomposition, and inversion of cane sugar / acidic ester hydrolysis.",
      },
      {
        name: "Pseudo-First-Order Reactions",
        formula: "CH₃COOC₂H₅ + H₂O(excess) —(H⁺)→ CH₃COOH + C₂H₅OH  [Rate = k'[Ester]]",
        description:
          "True bimolecular reactions behave kinetically as 1st order because excess [H₂O] (~55.5 M) stays practically constant.",
      },
      {
        name: "Homogeneous, Heterogeneous & Autocatalysis",
        formula: "NO(g) in 2SO₂+O₂  |  Fe/Mo in N₂+3H₂  |  Mn²⁺ autocatalyst in MnO₄⁻+C₂O₄²⁻",
        description:
          "Homogeneous: catalyst & reactants in same phase. Heterogeneous: solid catalyst + gas reactants. Autocatalysis: Mn²⁺ product accelerates KMnO₄ + oxalic acid!",
      },
    ],
    overview:
      "While thermodynamics answers whether a reaction is spontaneous (ΔG < 0), chemical kinetics governs how fast equilibrium is reached—making diamond → graphite or H₂ + O₂ inert without activation.",
    keyPrinciples: [
      "Half-life power law for nth order: t₁/₂ ∝ [A]₀^(1−n) (so 0th ∝ a¹, 1st ∝ a⁰ = constant, 2nd ∝ a⁻¹).",
      "In a 1st-order reaction, equal time intervals produce equal fractional reductions in reactant concentration.",
      "Plotting ln k vs. 1/T yields a straight line with slope = −E_a/R and y-intercept = ln A.",
      "Thermodynamics ΔH = E_a(forward) − E_a(backward); catalysts lower both E_a(f) and E_a(b) by the exact same amount, leaving ΔH and ΔG unchanged.",
    ],
    concepts: [
      {
        name: "Gas-Phase & Titration First-Order Formulae",
        formula: "k = (2.303/t) log(P_i / (2P_i − P_t))  [for A(g) → B(g)+C(g)]  |  H₂O₂ vs KMnO₄: log(V₀/V_t)",
        explanation:
          "Replace [A]₀/[A] with observable pressure or titre volume directly proportional to remaining reactant.",
        examNote:
          "For A(g) → 2B(g), total pressure P_t = P_i + x, so remaining P_A = P_i − x = 2P_i − P_t!",
      },
      {
        name: "Two-Temperature Arrhenius Equation",
        formula: "log₁₀(k₂ / k₁) = (E_a / 2.303 R) × [(T₂ − T₁) / (T₁ T₂)]",
        explanation:
          "If a reaction rate doubles from 300 K to 310 K, plug k₂/k₁ = 2 and R = 8.314 J/mol·K to find E_a ≈ 53.6 kJ/mol.",
      },
      {
        name: "Initial Rate Method (Differential Determination)",
        formula: "Rate₁ / Rate₂ = ([A]₁/[A]₂)^x ([B]₁/[B]₂)^y",
        explanation:
          "Hold [B] constant while doubling [A]: if rate doubles → x=1; quadruples → x=2; unchanged → x=0.",
      },
      {
        name: "Time-Fraction Ratios for First Order",
        formula: "t₇₅% = 2 × t₅₀%  |  t₈₇.₅% = 3 × t₅₀%  |  t₉₉.₉% ≈ 10 × t₅₀%",
        explanation:
          "After 1, 2, 3, and 10 half-lives, remaining fractions are 50%, 25%, 12.5%, and ~0.1% respectively.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "Rate = k[A]^x[B]^y;  k = (2.303/t)log(a/(a−x));  t₁/₂ = 0.693/k;  k = A e^(−E_a/RT)",
      unitsAndConditions:
        "Zero-order k: mol·L⁻¹·s⁻¹; First-order k: s⁻¹ (unitless concentration cancels!); Second-order k: L·mol⁻¹·s⁻¹. Always use Kelvin T and E_a in Joules when paired with R = 8.314.",
      laboratoryAndIndustrialApplications:
        "Catalytic converters in cars (Pt/Pd/Rh), shelf-life expiration modeling of medicines, ammonia Haber optimization, and enzyme kinetics.",
    },
    mechanismAndConditionNotes:
      "When a fast reversible pre-equilibrium precedes a slow Rate-Determining Step (e.g., 2NO + O₂ → 2NO₂ via N₂O₂), substitute the intermediate concentration from K_eq into the slow-step rate expression.",
    commonMistakes: [
      "Reading reaction order directly from stoichiometric coefficients in an overall balanced equation — order is strictly experimental unless stated as an elementary step!",
      "Saying molecularity can be zero or fractional — order can be 0 or fractional (e.g., CH₃CHO pyrolysis order 1.5), whereas molecularity is ALWAYS a small positive integer (1, 2, 3).",
      "Forgetting to multiply E_a by 1000 when converting kJ/mol to J/mol inside the Arrhenius equation with R = 8.314 J/mol·K.",
      "Claiming a catalyst increases the equilibrium yield — it only speeds up attainment of equilibrium!",
    ],
    quickFacts: [
      "Zero-order reaction completes in finite time t_100% = [A]₀ / k; a first-order reaction theoretically never reaches 100%!",
      "For a first-order reaction, t₇₅% is always exactly twice t₅₀%.",
      "Rate constant k depends ONLY on temperature and catalyst, NEVER on initial reactant concentration.",
      "Graph of log[A] vs. t is linear with slope = −k / 2.303 for first-order kinetics.",
    ],
  },
  {
    id: "surface-chemistry-colloids",
    name: "Surface Chemistry, Adsorption & Colloids",
    domain: "Physical Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Physisorption vs. chemisorption, Freundlich isotherm, Hardy-Schulze rule, gold number & emulsions",
    image: "/images/chemistry/surface-chemistry-colloids.svg",
    heroFormula: "x/m = k P^(1/n)  |  As₂S₃(−): Al³⁺ > Ba²⁺ > Na⁺  |  Fe(OH)₃(+): [Fe(CN)₆]⁴⁻ > SO₄²⁻",
    whatIsIt:
      "Studies phenomena concentrated at phase boundaries—surface adsorption of gases/solutes, heterogeneous catalysis, and colloidal dispersions (particle size 1 nm – 1000 nm).",
    whereApplied:
      "Applies to gas masks (activated charcoal), delta formation where rivers meet the sea, water alum purification, dialysis, milk/butter emulsions, and heterogeneous catalytic beds.",
    purpose:
      "To distinguish physical vs. chemical adsorption, apply the Freundlich isotherm, classify sols/emulsions, and predict colloidal coagulation via the Hardy-Schulze law.",
    keyMetrics: [
      { label: "Colloidal Particle Size", value: "1 nm to 1000 nm (10 Å – 10,000 Å)" },
      { label: "Adsorption Thermodynamics", value: "ΔH < 0, ΔS < 0  (Spontaneous when |ΔH| > |TΔS|)" },
      { label: "Freundlich Isotherm", value: "x / m = k · P^(1/n)   (0 ≤ 1/n ≤ 1)" },
      { label: "Physisorption vs Chemisorption ΔH", value: "20–40 kJ/mol (van der Waals) vs 80–240 kJ/mol" },
      { label: "As₂S₃ Sol (−) Coagulation Order", value: "Al³⁺ > Ba²⁺ > Na⁺ (Hardy-Schulze Rule)" },
      { label: "Fe(OH)₃ Sol (+) Coagulation Order", value: "[Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻" },
    ],
    howItWorks: [
      "Surface Unbalanced Forces: Surface atoms lack neighbors above them, creating residual inward attraction that spontaneously adsorbs gases/solutes (exothermic ΔH < 0, entropy drops ΔS < 0).",
      "Physisorption vs. Chemisorption: Physisorption is non-specific, multilayer, reversible, and decreases steadily with rising T; Chemisorption is highly specific, monolayer, irreversible, requires activation energy, and rises first then falls with T.",
      "Colloidal Stability & Charge: Colloidal particles selectively adsorb a common ion from solution (e.g., AgI in excess KI adsorbs I⁻ → negative sol; in excess AgNO₃ adsorbs Ag⁺ → positive sol), repelling each other until neutralized.",
      "Optical & Kinetic Properties: Colloids scatter light (Tyndall effect, requires particle diameter ~λ and large refractive index gap) and undergo zig-zag Brownian motion preventing gravitational settling.",
      "Coagulation & Protection: Adding an electrolyte supplies oppositely charged ions that neutralize the zeta potential; mixing a lyophilic protective colloid (gelatin, gum) shields a lyophobic sol from coagulation.",
    ],
    types: [
      {
        name: "Lyophilic vs. Lyophobic Sols",
        formula: "Lyophilic: Starch, Gelatin, Gum  |  Lyophobic: Au, As₂S₃(−), Fe(OH)₃(+)",
        description:
          "Lyophilic: solvent-loving, reversible, stable, low coagulation sensitivity. Lyophobic: solvent-hating, irreversible, require stabilizing agents, easily coagulated!",
      },
      {
        name: "Multimolecular, Macromolecular & Associated Colloids",
        formula: "Multimol: S₈, Auₙ  |  Macromol: Starch  |  Micelle: C₁₇H₃₅COO⁻Na⁺ (>CMC)",
        description:
          "Multimolecular: clusters of small molecules. Macromolecular: huge single polymers. Associated (Micelles): soaps/detergents aggregating ONLY above CMC and Kraft temperature!",
      },
      {
        name: "Emulsions (O/W vs. W/O)",
        formula: "O/W: Milk, Vanishing Cream  |  W/O: Butter, Cold Cream, Cod Liver Oil",
        description:
          "Oil-in-Water (conducts electricity, dilutes with water) vs. Water-in-Oil (non-conducting, dilutes with oil).",
      },
      {
        name: "Purification & Preparation",
        formula: "Fe(OH)₃↓ + trace FeCl₃ → [Fe(OH)₃]Fe³⁺(sol)  [Peptization]",
        description:
          "Bredig's electrical arc (metal sols); Peptization (fresh precipitate + small common-ion electrolyte → sol); Dialysis / Electrodialysis (separates ionic crystalloids from sols).",
      },
    ],
    overview:
      "Surface chemistry explains how catalysts lower activation barriers via adsorption and how colloidal dispersions remain suspended via electrical double layers (Helmholtz zeta potential).",
    keyPrinciples: [
      "Hardy-Schulze Rule: Greater the valence of the oppositely charged flocculating ion, enormously greater is its coagulating power (Coagulation value = millimoles/L needed; smaller value = higher power!).",
      "Gold Number (Zsigmondy): Minimum mg of dry protective lyophilic colloid preventing coagulation of 10 mL standard red gold sol upon adding 1 mL of 10% NaCl—LOWER Gold Number means STRONGER protective power!",
      "Peptization converts a freshly prepared precipitate into a colloidal sol by shaking with an electrolyte containing a common ion.",
      "At high pressure, Freundlich exponent 1/n → 0 so adsorption saturates (x/m = constant); at low pressure 1/n = 1 (x/m ∝ P).",
    ],
    concepts: [
      {
        name: "Freundlich Adsorption Isotherm Log Form",
        formula: "log(x/m) = log k + (1/n) log P   (Slope = 1/n, Intercept = log k)",
        explanation:
          "x is mass of gas adsorbed by mass m of adsorbent; gases with higher critical temperature T_c (NH₃, SO₂, CO₂) adsorb far more strongly than H₂ or N₂.",
        examNote:
          "Easier liquefaction (higher 'a' and T_c) = Greater physical adsorption!",
      },
      {
        name: "Gold Number Protective Power Ranking",
        formula: "Gelatin (0.005–0.01) > Hemoglobin (0.03) > Egg Albumin (0.15) > Gum Arabic > Potato Starch (~25)",
        explanation:
          "Gelatin has the smallest gold number and is therefore the best protective colloid; starch is one of the weakest.",
      },
      {
        name: "Micelle Formation (CMC & Kraft Temperature)",
        formula: "Sodium Stearate (C₁₇H₃₅COO⁻Na⁺): Hydrophobic tail inward, Hydrophilic −COO⁻ outward",
        explanation:
          "Soap behaves as a normal strong electrolyte below Critical Micelle Concentration (CMC ~10⁻⁴ to 10⁻³ mol/L) and forms colloidal micelles only above both CMC and Kraft temperature T_k.",
      },
      {
        name: "Positive vs. Negative Colloidal Sols",
        formula: "+ve Sols: Fe(OH)₃, Al(OH)₃, TiO₂, Hemoglobin, Basic dyes | −ve Sols: As₂S₃, Metals (Au,Ag), Starch, Clay, Acid dyes",
        explanation:
          "Mutual coagulation occurs when a positive sol (Fe(OH)₃) and negative sol (As₂S₃) are mixed together in proper proportions.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "x/m = kP^(1/n);  FeCl₃ + 3H₂O(hot) → Fe(OH)₃(sol) + 3HCl;  As₂O₃ + 3H₂S → As₂S₃(sol) + 3H₂O",
      unitsAndConditions:
        "True solution < 1 nm, Colloid 1–1000 nm, Suspension > 1000 nm; Coagulation value in mmol/L (reciprocal of coagulating power).",
      laboratoryAndIndustrialApplications:
        "Alum [Al³⁺] purifying muddy river water (negatively charged clay), Cottrell electrostatic smoke precipitator, sewage treatment, leather tanning, and rubber latex coagulation.",
    },
    mechanismAndConditionNotes:
      "Delta formation at river mouths occurs because negatively charged silt/clay colloids in freshwater meet high concentrations of Na⁺, Mg²⁺, and Ca²⁺ electrolytes in seawater and coagulate.",
    commonMistakes: [
      "Thinking a higher Gold Number means better protective power — smaller Gold Number means less colloid is needed, so Gelatin (0.005) beats Starch (25)!",
      "Confusing Coagulation Value with Coagulating Power — Al³⁺ has the HIGHEST coagulating power and therefore the LOWEST coagulation value (smallest mmol/L needed) for negative sols.",
      "Assuming blood (hemoglobin) is negatively charged — hemoglobin is a positively charged sol (while blood albumin/plasma proteins vary, classic NEB exams list Hemoglobin & Fe(OH)₃ as +ve sols!).",
      "Calling adsorption an endothermic process — surface free-energy reduction makes adsorption exothermic (ΔH < 0).",
    ],
    quickFacts: [
      "Blue sky & blue ocean color arise from Tyndall/Rayleigh scattering by colloidal dust & water droplets.",
      "Poisoning of catalysts (e.g., As₂O₃ poisoning Pt in Contact process) happens by preferential irreversible chemisorption blocking active sites.",
      "Zeolites (ZSM-5) act as shape-selective molecular sieve catalysts converting alcohols directly into gasoline.",
      "Artificial rain seeds silver iodide (AgI) or dry ice into supercooled colloidal clouds to induce coagulation.",
    ],
  },
  {
    id: "nuclear-chemistry-radioactivity",
    name: "Nuclear Chemistry, Radioactivity & Isotopes",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "n/p stability belt, α/β/γ/K-capture, Soddy-Fajans law, binding energy, fission & C-14 dating",
    image: "/images/chemistry/nuclear-chemistry-radioactivity.svg",
    heroFormula: "E = Δm·c² (1 u = 931.5 MeV)  |  N = N₀ e^(−λt)  |  t₁/₂(¹⁴C) = 5730 yr",
    whatIsIt:
      "Studies spontaneous and induced transformations of atomic nuclei—nuclear binding energy, α/β/γ emission pathways, decay kinetics, nuclear fission/fusion, and radioisotopic dating.",
    whereApplied:
      "Applies to radiocarbon archaeological dating, uranium rock age estimation, cancer radiotherapy (⁶⁰Co), thyroid diagnostics (¹³¹I), and nuclear power/stellar fusion.",
    purpose:
      "To balance nuclear reactions, predict decay modes from neutron-to-proton ratios, calculate half-lives and binding energies, and apply Soddy-Fajans displacement laws.",
    keyMetrics: [
      { label: "Nuclear Mass–Energy", value: "1 amu (u) = 931.5 MeV  (ΔE = Δm · c²)" },
      { label: "Stable Light Nucleus n/p", value: "n/p ≈ 1.0 (Z ≤ 20)  →  n/p ≈ 1.5–1.6 (heavy Z ≤ 82)" },
      { label: "First-Order Decay Law", value: "N = N₀ e^(−λt)  |  t₁/₂ = 0.693 / λ  |  τ_avg = 1.44 t₁/₂" },
      { label: "Nuclear Radius Relation", value: "R = R₀ · A^(1/3)   (R₀ ≈ 1.2–1.3 × 10⁻¹⁵ m = 1.2 fm)" },
      { label: "Nuclear Density", value: "~2.3 × 10¹⁷ kg/m³ (Constant, independent of A!)" },
      { label: "¹⁴C Half-Life (Dating)", value: "5,730 years (⁶C¹⁴ → ⁷N¹⁴ + ₋₁e⁰)" },
    ],
    howItWorks: [
      "Nuclear Stability Belt (n/p Ratio): Nuclei above the stability belt (neutron-rich, high n/p) undergo β⁻ emission (n → p + e⁻ + ν̄); nuclei below the belt (proton-rich) undergo β⁺ positron emission or K-electron capture (p + e⁻ → n).",
      "Alpha Decay (Heavy Nuclei Z > 83): Emits ²He⁴ nucleus, dropping mass number A by 4 and atomic number Z by 2; brings high-Z nuclei back toward stability.",
      "Soddy-Fajans Group Displacement Law: α-emission shifts the daughter element 2 groups to the LEFT in the periodic table; β⁻-emission shifts it 1 group to the RIGHT; β⁺ shifts 1 group LEFT; γ-emission causes zero shift.",
      "Mass Defect & Binding Energy: Actual nuclear mass is always less than the sum of constituent protons and neutrons (Δm); Binding Energy per nucleon peaks at ⁵⁶Fe (~8.8 MeV/nucleon)—hence light nuclei fuse and heavy nuclei fission to climb toward ⁵⁶Fe!",
      "Natural Radioactive Series: Heavy radioisotopes decay sequentially through 4n (Thorium), 4n+1 (Neptunium, artificial), 4n+2 (Uranium, ²³⁸U → ²⁰⁶Pb), and 4n+3 (Actinium) chains ending at stable Lead or Bismuth.",
    ],
    types: [
      {
        name: "Isotopes, Isobars, Isotones & Nuclear Isomers",
        formula: "Isotopes: ¹H, ²H, ³H  |  Isobars: ₆C¹⁴, ₇N¹⁴  |  Isotones: ¹⁴Si³⁰, ¹⁵P³¹, ¹⁶S³²",
        description:
          "Isotopes: same Z; Isobars: same A; Isotones: same neutron count (A − Z = 16); Isomers: same Z & A, different nuclear energy state (⁶⁰ᵐCo → ⁶⁰Co + γ).",
      },
      {
        name: "Penetrating vs. Ionizing Power",
        formula: "Ionizing: α (⁴He²⁺) > β (e⁻) > γ  |  Penetrating: γ > β > α",
        description:
          "Ionizing power: α (10,000×) > β (100×) > γ (1×). Penetrating power: γ (thick Pb) > β (Al sheet) > α (stopped by sheet of paper!).",
      },
      {
        name: "Nuclear Fission vs. Nuclear Fusion",
        formula: "²³⁵U + ¹n⁰ → ¹⁴¹Ba + ⁹²Kr + 3¹n⁰ + 200 MeV  |  ²H + ³H → ⁴He + ¹n⁰ + 17.6 MeV",
        description:
          "Fission controlled in reactors via Cd/B rods & D₂O/graphite moderators. Fusion powers stars & H-bombs at ~10⁷–10⁸ K!",
      },
      {
        name: "Radioisotope Applications",
        formula: "¹⁴C (5730 yr)  |  ²³⁸U→²⁰⁶Pb  |  ⁶⁰Co (Cancer)  |  ¹³¹I (Thyroid)  |  ³²P  |  ²⁴Na",
        description:
          "¹⁴C (archaeological dating); ²³⁸U/²⁰⁶Pb (rock age); ⁶⁰Co (γ-cancer therapy); ¹³¹I (thyroid); ³²P (plant uptake & leukemia); ²⁴Na (blood clot tracing).",
      },
    ],
    overview:
      "Nuclear chemistry explores changes inside the femtometer-scale nucleus itself—releasing millions of times more energy per mole than chemical valence bond rearrangements.",
    keyPrinciples: [
      "Radioactive decay rate depends strictly on nuclear constants and is COMPLETELY unaffected by temperature, pressure, magnetic fields, or chemical combination (Ra and RaCl₂ decay identically!).",
      "Average (mean) life τ = 1/λ = 1.443 × t₁/₂; after 1 mean life τ, ~36.8% (1/e) of nuclei remain undecayed.",
      "Loss of 1 α particle followed by 2 β⁻ particles produces an ISOTOPE of the original parent element (same Z, mass A − 4!).",
      "In nuclear reactors, Moderators (D₂O, graphite, BeO) slow down fast neutrons to thermal energies; Control rods (Cadmium, Boron) absorb excess neutrons.",
    ],
    concepts: [
      {
        name: "Counting α and β Emissions in a Decay Chain",
        formula: "n_α = (A_parent − A_daughter) / 4  |  n_β = 2n_α − (Z_parent − Z_daughter)",
        explanation:
          "Since β particles have negligible mass (A=0), mass change comes solely from α particles; charge balance then uniquely determines β⁻ count.",
        examNote:
          "Classic test: ⁹²U²³⁸ → ⁸²Pb²⁰⁶ emits (238−206)/4 = 8 α particles and 2(8) − (92−82) = 6 β⁻ particles!",
      },
      {
        name: "Radiocarbon Dating Formula",
        formula: "t = (2.303 / λ) log₁₀(A₀ / A) = (5730 / 0.3010) log₁₀(R₀ / R)",
        explanation:
          "Living plants maintain steady ¹⁴C/¹²C equilibrium with cosmic-ray atmosphere; upon death ¹⁴C decays exponentially.",
      },
      {
        name: "Half-Life & Fraction Remaining",
        formula: "N / N₀ = (1 / 2)^n   where n = t / t₁/₂",
        explanation:
          "In 3 half-lives, 1/8 (12.5%) remains and 7/8 (87.5%) has decayed; Activity A = λN decays at the identical rate.",
      },
      {
        name: "K-Electron Capture vs. Positron Decay",
        formula: "¹p¹ + ₋₁e⁰(K-shell) → ⁰n¹ + ν  |  ¹p¹ → ⁰n¹ + ₊₁e⁰ + ν",
        explanation:
          "Both lower atomic number Z by 1 while keeping mass number A unchanged (producing an isobar).",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "N = N₀ e^(−λt);  t₁/₂ = 0.693/λ;  1 u = 931.5 MeV;  ⁹²U²³⁵ + ⁰n¹ → Ba + Kr + 3⁰n¹",
      unitsAndConditions:
        "1 Becquerel (Bq) = 1 decay/s; 1 Curie (Ci) = 3.7 × 10¹⁰ Bq; 1 Rutherford (Rd) = 10⁶ Bq; Energy in MeV (1 MeV = 1.602 × 10⁻¹³ J).",
      laboratoryAndIndustrialApplications:
        "Radiometric geology, PET medical imaging (¹⁸F), food gamma irradiation, nuclear electricity fission plants, and tokamak fusion research.",
    },
    mechanismAndConditionNotes:
      "For fusion vs. fission: per nucleon, fusion releases less absolute MeV per event (~17.6 MeV vs ~200 MeV for U-235) yet releases FAR more energy per gram of fuel because H/D/T molar mass is ~40–100× lighter!",
    commonMistakes: [
      "Thinking chemical state or heating changes radioactive half-life — nuclear decay rate λ is completely invariant under temperature, pressure, and chemical bonding.",
      "Confusing β⁻ decay (Z increases by 1) with β⁺ decay (Z decreases by 1): in β⁻, a neutron turns into a proton so Z goes UP!",
      "Assuming nuclear density increases with mass number A — since volume V ∝ R³ ∝ A, density = Mass/Volume stays ~2.3 × 10¹⁷ kg/m³ for all nuclei!",
      "Saying ¹⁴C dating works for million-year-old rocks — ¹⁴C (t₁/₂ = 5730 yr) only works up to ~50,000 years; rocks use ²³⁸U/²⁰⁶Pb (4.5 billion yr).",
    ],
    quickFacts: [
      "1 α + 2 β⁻ emissions always yield an isotope of the parent element.",
      "⁵⁶Fe has the highest binding energy per nucleon (~8.8 MeV), making it the most stable nucleus.",
      "Energy of the Sun comes from proton–proton nuclear fusion converting H into He.",
      "Magic numbers for extra nuclear stability (protons or neutrons): 2, 8, 20, 28, 50, 82, 126.",
    ],
  },
  {
    id: "oxygen-ozone-water-chemistry",
    name: "Oxygen, Ozone, Oxides & Water Hardness",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Paramagnetic O₂, bent diamagnetic O₃, tailing of mercury, oxide types & water softening",
    image: "/images/chemistry/oxygen-ozone-water-chemistry.svg",
    heroFormula: "3O₂ ⇌ 2O₃ (116.8°, BO=1.5)  |  2Hg + O₃ → Hg₂O + O₂  |  Na₂[Na₄(PO₃)₆] (Calgon)",
    whatIsIt:
      "Covers the chemistry of molecular oxygen (O₂), its triatomic allotrope ozone (O₃), systematic oxide classification, heavy water (D₂O), and quantitative water hardness & softening.",
    whereApplied:
      "Applies to municipal water treatment (ion exchange, Calgon), ozone sterilization & atmospheric UV shielding, rust/oxide reactions, and industrial steam boilers.",
    purpose:
      "To explain O₂ vs. O₃ structures and redox properties, classify oxides (acidic/basic/amphoteric/neutral), and calculate/soften temporary and permanent water hardness.",
    keyMetrics: [
      { label: "O₂ vs. O₃ Bond Orders", value: "O₂ = 2.0 (Paramagnetic)  |  O₃ = 1.5 (Diamagnetic, 116.8°)" },
      { label: "O₃ O–O Bond Length", value: "128 pm (intermediate between O–O 148 & O=O 121 pm)" },
      { label: "Temporary Hardness Cause", value: "Dissolved Ca(HCO₃)₂ and Mg(HCO₃)₂" },
      { label: "Permanent Hardness Cause", value: "Dissolved Chlorides & Sulfates of Ca²⁺ and Mg²⁺" },
      { label: "1 ppm CaCO₃ Hardness", value: "1 mg CaCO₃ equivalent per 1 Liter (10⁶ mg) water" },
      { label: "Heavy Water (D₂O) Boiling Pt", value: "101.42°C (Freezing pt 3.82°C; denser than H₂O)" },
    ],
    howItWorks: [
      "Ozonizer Synthesis (Silent Electric Discharge): 3O₂(g) ⇌ 2O₃(g) (ΔH = +142 kJ/mol, endothermic); silent sparkless electric discharge prevents decomposition of thermally unstable O₃ back into O₂.",
      "Ozone Oxidation & Estimation: O₃ is second only to F₂ in oxidizing power; oxidizes PbS → PbSO₄, KI → I₂ (estimated by titrating liberated I₂ with Na₂S₂O₃!), and destroys mercury's meniscus ('tailing of mercury').",
      "Oxide Classification by Acid-Base Behavior: Non-metal higher oxides are Acidic (SO₃, CO₂, N₂O₅, Cl₂O₇); alkali/alkaline-earth oxides are Basic (Na₂O, CaO, BaO); metalloid/transition middle oxides are Amphoteric (Al₂O₃, ZnO, PbO, SnO, BeO, Cr₂O₃); CO, NO, N₂O are Neutral.",
      "Water Hardness Softening Chemistry: Temporary hardness decomposes upon boiling or Clark's calculated Ca(OH)₂ into insoluble CaCO₃/Mg(OH)₂; Permanent hardness exchanges Ca²⁺/Mg²⁺ for Na⁺ via Washing soda, Calgon [Na₆P₆O₁₈], Permutit (Na₂Al₂Si₂O₈·xH₂O), or synthetic H⁺/OH⁻ demineralization resins.",
      "Auto-Protolysis & Ice Density Anomaly: Ice floats on water because each H₂O forms 4 tetrahedral H-bonds creating an open cage structure; D₂O has slightly stronger D-bonds, slowing biological enzyme kinetics.",
    ],
    types: [
      {
        name: "Amphoteric vs. Neutral Oxides (Must Memorize)",
        formula: "Amphoteric: BeO, Al₂O₃, ZnO, PbO, SnO, Cr₂O₃  |  Neutral: CO, NO, N₂O",
        description:
          "Amphoteric oxides react with BOTH acid and NaOH. Neutral oxides react with neither acid nor base.",
      },
      {
        name: "Peroxides, Superoxides & Mixed Oxides",
        formula: "Peroxides (O₂²⁻): Na₂O₂, BaO₂  |  Dioxides (O²⁻): PbO₂, MnO₂  |  Mixed: Fe₃O₄, Pb₃O₄",
        description:
          "True peroxides (O = −1) give H₂O₂ with cold dil. H₂SO₄; Dioxides PbO₂/MnO₂ (O = −2) give NO H₂O₂! Mixed oxides: Fe₃O₄ (FeO·Fe₂O₃), Pb₃O₄ (2PbO·PbO₂).",
      },
      {
        name: "Calgon vs. Ion-Exchange Resins",
        formula: "Calgon: Na₂[Na₄(PO₃)₆] + Ca²⁺ → Na₂[Ca(PO₃)₆]²⁻  |  Resins: R–SO₃H + R–NMe₃OH",
        description:
          "Calgon sequesters Ca²⁺/Mg²⁺ into soluble complexes; Synthetic cation/anion-exchange resins remove BOTH cations and anions giving pure deionized water!",
      },
      {
        name: "Tailing of Mercury Test for O₃",
        formula: "2Hg + O₃ → Hg₂O (dissolves in Hg) + O₂",
        description:
          "Liquid Hg loses its meniscus and sticks as a tail on glass when exposed to O₃ due to mercurous oxide formation; shaken with water, Hg regains meniscus.",
      },
    ],
    overview:
      "Oxygen chemistry anchors acid-base behavior across the periodic table via oxide trends, while ozone and water hardness treatments showcase industrial gas-phase and ion-exchange equilibria.",
    keyPrinciples: [
      "Across a period, oxide acidity INCREASES steadily: Na₂O (strongly basic) → MgO (basic) → Al₂O₃ (amphoteric) → SiO₂ → P₄O₁₀ → SO₃ → Cl₂O₇ (most acidic).",
      "For a single element with multiple oxidation states, higher oxidation state = MORE acidic oxide: MnO (basic) < MnO₂ (amphoteric) < Mn₂O₇ (strongly acidic!).",
      "Only temporary hardness of Magnesium precipitates Mg(OH)₂ (not MgCO₃!) upon boiling because K_sp of Mg(OH)₂ is smaller than MgCO₃.",
      "Total Degree of Hardness (ppm CaCO₃) = [ (mass_salt / EqWt_salt) × 50 / Volume_water(L) ] mg/L.",
    ],
    concepts: [
      {
        name: "Ozone Estimation by KI + Thiosulfate",
        formula: "2KI + H₂O + O₃ → 2KOH + I₂ + O₂   (Buffered at pH 9.2 with borate)",
        explanation:
          "One mole of O₃ liberates exactly 1 mole of I₂ without changing overall O₂ gas volume (3O₂ → 2O₃).",
        examNote:
          "Turpentine oil absorbs O₃ selectively, allowing measurement of O₃ % in ozonized oxygen!",
      },
      {
        name: "Why MnO₂ and PbO₂ Are NOT Peroxides",
        formula: "BaO₂ + H₂SO₄(cold) → BaSO₄ + H₂O₂  |  PbO₂ + H₂SO₄ → NO H₂O₂",
        explanation:
          "BaO₂ and Na₂O₂ contain the −O−O− peroxide bond (O in −1); PbO₂ (+4 Pb) and MnO₂ (+4 Mn) contain O²⁻ oxide ions.",
      },
      {
        name: "Clark's Softening Precipitates",
        formula: "Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O  |  Mg(HCO₃)₂ + 2Ca(OH)₂ → 2CaCO₃↓ + Mg(OH)₂↓ + 2H₂O",
        explanation:
          "Requires 1 mol Ca(OH)₂ per mol Ca(HCO₃)₂, but 2 mol Ca(OH)₂ per mol Mg(HCO₃)₂!",
      },
      {
        name: "Water Auto-Ionization & Ice Structure",
        formula: "Ice density = 0.917 g/cm³ < Water (1.00 g/cm³ max at 4°C / 277 K)",
        explanation:
          "At 4°C, thermal expansion and hydrogen-bonded cage collapse balance cleanly to yield maximum liquid density.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "3O₂ ⇌ 2O₃;  2Hg + O₃ → Hg₂O + O₂;  Ca²⁺ + Na₂[Na₄(PO₃)₆] → Na₂[Ca₂(PO₃)₆] + 4Na⁺",
      unitsAndConditions:
        "1° Clark = 1 part CaCO₃ per 70,000 parts water; 1° French = 1 part per 100,000; 1 ppm = 1 part per 10⁶ (mg/L).",
      laboratoryAndIndustrialApplications:
        "Municipal drinking water ozonation, boiler scale prevention in thermal power plants, pharmaceutical deionized water, and heavy-water nuclear moderators.",
    },
    mechanismAndConditionNotes:
      "Note that H₂O₂ and O₃ together act as mutual reducing agents or destroy each other: H₂O₂ + O₃ → H₂O + 2O₂ (both oxygen molecules originate from O₃/H₂O₂ decomposition!).",
    commonMistakes: [
      "Calling PbO₂ or MnO₂ peroxides — they are dioxides (O²⁻) and do NOT yield H₂O₂ with dilute acid.",
      "Classifying CO, NO, or N₂O as acidic oxides — all three are NEUTRAL oxides (N₂O₃ and N₂O₅ are acidic, CO₂ is acidic).",
      "Saying boiling water removes CaSO₄ permanent hardness — boiling ONLY decomposes soluble bicarbonates (temporary hardness).",
      "Forgetting that boiling Mg(HCO₃)₂ precipitates Mg(OH)₂ (not MgCO₃) as white boiler scale.",
    ],
    quickFacts: [
      "Water reaches maximum density (1.000 g/cm³) at 4°C (277 K).",
      "Ozone is a pale blue gas with a sharp smell, strongly absorbing UV-B radiation (220–300 nm) in the stratosphere.",
      "Red lead (Pb₃O₄) acts as an oxidizing agent because it is structurally 2PbO · PbO₂.",
      "Sodium chloride does NOT cause water hardness — only multivalent ions like Ca²⁺, Mg²⁺, Fe²⁺ form insoluble scum with soap.",
    ],
  },
  {
    id: "boron-carbon-silicon-pblock",
    name: "Boron, Aluminium & Group 14 (Carbon, Silicon, Silicates)",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Borax bead, boric acid, diborane 3c-2e bonds, AlCl₃ dimer, carbides, silicones & silicates",
    image: "/images/chemistry/boron-carbon-silicon-pblock.svg",
    heroFormula: "B₂H₆ (3c-2e)  |  B₃N₃H₆ (Borazine)  |  Na₂B₄O₇·10H₂O  |  BI₃ > BBr₃ > BCl₃ > BF₃",
    whatIsIt:
      "Covers Groups 13 (Boron & Aluminium) and 14 (Carbon & Silicon) of the p-block—electron-deficient 3-center-2-electron bonding, borax/boric acid chemistry, CO/CO₂/carbides, silicones, and silicate networks.",
    whereApplied:
      "Applies to Pyrex borosilicate glass, antiseptics (boric acid), silicone polymers/sealants, zeolites (water softeners & petrochemicals), and refractory SiC abrasives.",
    purpose:
      "To explain Boron-Silicon diagonal similarity, Lewis acidity of B(OH)₃ and BF₃, banana bonds in B₂H₆, and structural polymerization in silicates and silicones.",
    keyMetrics: [
      { label: "Boric Acid Formula & Strength", value: "H₃BO₃ = B(OH)₃ (Monobasic Lewis acid, NOT proton donor!)" },
      { label: "Diborane (B₂H₆) Bonds", value: "4 terminal (2c-2e) B–H + 2 bridged (3c-2e) B–H–B bonds" },
      { label: "Borazine ('Inorganic Benzene')", value: "B₃N₃H₆ (Isoelectronic & isostructural with C₆H₆)" },
      { label: "BF₃ > BCl₃ > BBr₃ Back-Bonding", value: "Lewis Acid Order: BI₃ > BBr₃ > BCl₃ > BF₃!" },
      { label: "Graphite vs. Diamond Hybridization", value: "Graphite: sp² (conductor)  |  Diamond: sp³ (insulator)" },
      { label: "Portland / Pyrex Additive", value: "Borax / B₂O₃ lowers thermal expansion (Pyrex)" },
    ],
    howItWorks: [
      "Electron Deficiency & Back-Bonding (Group 13): Boron halides (BX₃) have an incomplete octet (6 e⁻); BF₃ is surprisingly the WEAKEST Lewis acid because 2pπ(F) → 2pπ(B) back-bonding is strongest in BF₃ and weakest in BI₃!",
      "Diborane & Banana Bonding: Two sp³ Boron atoms share two bridging H atoms via 3-center-2-electron ('banana') bonds; reacting B₂H₆ with NH₃ at 200°C produces planar aromatic Borazine (B₃N₃H₆).",
      "Boric Acid Monobasic Behavior: H₃BO₃ does NOT donate H⁺; instead, electron-deficient Boron accepts OH⁻ from water: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺ (titratable only after adding cis-diols like glycerol!).",
      "Aluminium Amphoteric & Dimeric Chemistry: Al dissolves in BOTH HCl and NaOH (liberating H₂!); anhydrous AlCl₃ exists as a covalent chlorine-bridged dimer Al₂Cl₆, turning ionic/hexaaqua [Al(H₂O)₆]³⁺ in water.",
      "Silicates & Silicones (Group 14): Tetrahedral SiO₄⁴⁻ units link by sharing 0, 1, 2, 3, or 4 oxygen corners to form orthosilicates, pyrosilicates, chains (asbestos), sheets (mica/talc), and 3D frameworks (quartz/zeolites).",
    ],
    types: [
      {
        name: "Ionic & Covalent Carbides Hydrolysis",
        formula: "Al₄C₃ + 12H₂O → 3CH₄  |  CaC₂ + 2H₂O → C₂H₂  |  Mg₂C₃ + 4H₂O → CH₃C≡CH",
        description:
          "Methanides (Be₂C, Al₄C₃ → CH₄); Acetylides (CaC₂ → acetylene C₂H₂); Allylides (Mg₂C₃ → propyne); Covalent SiC (carborundum, diamond-like abrasive).",
      },
      {
        name: "Silicone Polymers (R₂SiO)_n",
        formula: "n R₂SiCl₂ + H₂O → −(R₂Si–O)−ₙ (Linear)  |  RSiCl₃ (Cross-linked)  |  R₃SiCl (Cap)",
        description:
          "Hydrolysis of R₂SiCl₂ yields linear chain silicone oils/rubbers; RSiCl₃ forms cross-linked silicone resins; R₃SiCl acts as a chain-terminating end-capper!",
      },
      {
        name: "Carbon Monoxide & Fuel Gases",
        formula: "Water Gas = CO + H₂  |  Producer Gas = CO + N₂  |  Hb + CO → HbCO",
        description:
          "Water gas / Syngas (steam over red-hot coke); Producer gas (air over coke). CO binds Hemoglobin ~200–300× stronger than O₂!",
      },
      {
        name: "Borax Bead Chemistry",
        formula: "Na₂B₄O₇·10H₂O —(Δ)→ 2NaBO₂ + B₂O₃  |  CuO + B₂O₃ → Cu(BO₂)₂ (Blue)",
        description:
          "Glassy B₂O₃ reacts with CoO/CuO/Cr₂O₃ oxides in a Bunsen flame to give characteristic colored transition metal metaborates.",
      },
    ],
    overview:
      "Groups 13 and 14 reveal dramatic structural contrasts—from boron's 3c-2e banana bonds and boric acid's sheet H-bonding to carbon's π-catenation vs. silicon's huge 3D Si–O–Si silicate macromolecular chains.",
    keyPrinciples: [
      "Boron shows strong diagonal similarity to Silicon: both are non-metallic semiconductors forming acidic oxides (B₂O₃, SiO₂), covalent hydrides, and glassy borates/silicates.",
      "CO₂ is a discrete linear gas (O=C=O with pπ-pπ double bonds), whereas SiO₂ is a hard 3D covalent network solid because larger 3p orbitals of Si cannot form stable π bonds with 2p of O!",
      "Inert Pair Effect makes Tl⁺ more stable than Tl³⁺ and Pb²⁺ more stable than Pb⁴⁺ (so PbO₂ is a powerful oxidizing agent!).",
      "Potash alum formula: K₂SO₄·Al₂(SO₄)₃·24H₂O (a double salt giving all tests of K⁺, Al³⁺, and SO₄²⁻ in solution).",
    ],
    concepts: [
      {
        name: "Borax Aqueous Alkaline Hydrolysis",
        formula: "Na₂B₄O₇ + 7H₂O → 2NaOH (strong) + 4H₃BO₃ (weak)",
        explanation:
          "Aqueous borax is alkaline and acts as a classic primary-like acidimetric buffer.",
        examNote:
          "1 mole of borax neutralizes exactly 2 moles of HCl (only the 2 OH⁻ equivalents react with strong acid!).",
      },
      {
        name: "Allotropes of Carbon & Conductance",
        formula: "Graphite: sp² layers (340 pm apart, conducts along sheets)  |  C₆₀ Fullerene: 20 hexagons + 12 pentagons",
        explanation:
          "Thermodynamically, Graphite is the standard state of carbon (ΔH_f° = 0), slightly more stable than Diamond.",
      },
      {
        name: "Silicate Oxygen-Sharing Count",
        formula: "Orthosilicate (SiO₄⁴⁻, 0 shared) → Pyrosilicate (Si₂O₇⁶⁻, 1) → Single Chain (SiO₃²⁻, 2) → 3D Quartz (SiO₂, 4)",
        explanation:
          "Replacing some Si⁴⁺ with Al³⁺ in 3D SiO₂ introduces negative charge balanced by Na⁺/Ca²⁺—forming Aluminosilicates (Feldspar & Zeolites).",
      },
      {
        name: "B₂H₆ Symmetrical vs. Unsymmetrical Cleavage",
        formula: "B₂H₆ + 2NMe₃ → 2[H₃B←NMe₃] (symmetrical)  |  B₂H₆ + 2NH₃ → [BH₂(NH₃)₂]⁺[BH₄]⁻ (unsymmetrical)",
        explanation:
          "Bulky Lewis bases (NMe₃, CO) cleave B₂H₆ symmetrically, while small bases (NH₃ at low T) cleave unsymmetrically before heating to borazine.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑;  CaC₂ + 2H₂O → C₂H₂;  Al₄C₃ + 12H₂O → 4Al(OH)₃ + 3CH₄",
      unitsAndConditions:
        "Boric acid forms slippery hexagonal layered sheets via intermolecular H-bonds (soft, soapy texture); anhydrous AlCl₃ sublimes at 180°C as Al₂Cl₆.",
      laboratoryAndIndustrialApplications:
        "Thermite welding (Fe₂O₃ + 2Al → 2Fe + Al₂O₃), fire-resistant Borosilicate Pyrex glassware, waterproof Silicone coatings, and Zeolite water softeners.",
    },
    mechanismAndConditionNotes:
      "Why CCl₄ resists hydrolysis while SiCl₄ hydrolyzes explosively with water: Carbon (Period 2) has NO vacant 2d orbitals to accept H₂O lone pairs, whereas Silicon (Period 3) uses vacant 3d orbitals for rapid SN2 attack by water!",
    commonMistakes: [
      "Thinking BF₃ is the strongest Lewis acid among boron trihalides — pπ–pπ back-donation stabilizes BF₃ most, making BI₃ > BBr₃ > BCl₃ > BF₃!",
      "Saying H₃BO₃ is a tribasic acid — boric acid is strictly a MONOBASIC Lewis acid (accepts ONE OH⁻ from water).",
      "Assuming Al₄C₃ and CaC₂ give the same gas with water — CaC₂ yields acetylene (C₂H₂), whereas Al₄C₃ yields methane (CH₄)!",
      "Thinking SiO₂ consists of discrete O=Si=O molecules like CO₂ — SiO₂ is a continuous 3D tetrahedral network crystal.",
    ],
    quickFacts: [
      "Graphite conducts electricity ONLY parallel to its hexagonal sheets, making it anisotropic.",
      "Orthoboric acid imparts a green-edged flame when heated with ethanol and conc. H₂SO₄ (ethyl borate test).",
      "Borazine (B₃N₃H₆) is called inorganic benzene, yet it is much more reactive toward HCl addition than benzene due to polar B–N bonds.",
      "Dry ice (solid CO₂) sublimes at −78.5°C directly to gas.",
    ],
  },
  {
    id: "heavy-metals-hg-ag-compounds",
    name: "Heavy Metals: Mercury, Silver & Important Metal Salts",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Cinnabar Hg, Calomel vs. HgCl₂, Silver photography/hypo, Blue/Green/White vitriols & steel",
    image: "/images/chemistry/heavy-metals-hg-ag-compounds.svg",
    heroFormula: "Hg₂Cl₂ (Calomel) vs HgCl₂  |  AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂]  |  CuSO₄·5H₂O",
    whatIsIt:
      "Covers the NEB Class 12 Heavy Metals curriculum—specifically Mercury (Hg) and Silver (Ag) extraction & compounds alongside vital industrial salts of Copper, Iron, and Zinc (vitriols, oxides, and steel-making).",
    whereApplied:
      "Applies to NEB Grade 12 Inorganic Chemistry exams (calomel, corrosive sublimate, Nessler's reagent, lunar caustic, photography fixing, rusting prevention, and steel alloys).",
    purpose:
      "To master Mercury and Silver extractions, contrast Hg₂Cl₂ vs. HgCl₂ reactions, learn the three Vitriol hydrates, and understand Bessemer/Open-Hearth steel manufacture & rusting.",
    keyMetrics: [
      { label: "Mercury Main Ore", value: "Cinnabar (HgS) → Auto-reduction / Iron roasting" },
      { label: "Calomel vs. Corrosive Sublimate", value: "Hg₂Cl₂ (insoluble, mild) vs. HgCl₂ (soluble, toxic)" },
      { label: "Silver Cyanide Extraction", value: "Argentite Ag₂S + NaCN + O₂ → Na[Ag(CN)₂] + Zn → Ag" },
      { label: "Blue, Green & White Vitriols", value: "CuSO₄·5H₂O  |  FeSO₄·7H₂O  |  ZnSO₄·7H₂O" },
      { label: "Philosopher's Wool", value: "ZnO (white solid when cold, turns YELLOW on heating!)" },
      { label: "Wrought vs. Cast Iron Carbon", value: "Wrought (purest) 0.1–0.25% C  |  Steel 0.25–1.5% C" },
    ],
    howItWorks: [
      "Mercury Extraction & Purification: Concentrate HgS by froth flotation, roast in limited air (HgS + O₂ → Hg + SO₂) or heat with Fe filings; purify crude Hg from Pb/Zn impurities by dropping through dilute HNO₃ (dissolves base metals) followed by vacuum distillation.",
      "Calomel (Hg₂Cl₂) vs. Corrosive Sublimate (HgCl₂): Hg₂²⁺ contains a real Hg–Hg covalent bond! With NH₄OH, Hg₂Cl₂ turns jet BLACK (Hg + Hg(NH₂)Cl), whereas HgCl₂ precipitates white infusible precipitate Hg(NH₂)Cl; HgCl₂ + SnCl₂ gives silky white Hg₂Cl₂ turning grey Hg with excess SnCl₂.",
      "Silver Extraction & Cupellation: MacArthur-Forrest cyanide process leaches Ag₂S/AgCl with aerated NaCN (O₂ oxidizes S²⁻ to SO₄²⁻ driving equilibrium!), then Zn displaces pure Ag; lead-bearing silver undergoes cupellation (Pb → volatile PbO litharge absorbed by bone-ash cupel).",
      "Silver Nitrate & Photography Chemistry: AgNO₃ (Lunar Caustic, stored in amber bottles, blackens skin in light) reacts with Na₂S₂O₃ ('Hypo') during black-and-white film fixing by dissolving unexposed AgBr into soluble Na₃[Ag(S₂O₃)₂]!",
      "Steel Manufacture & Corrosion Control: Cast iron (2–4.5% C) oxidizes excess C, Si, P, Mn in Bessemer / L.D. oxygen converters into Steel; Iron rusting (Fe₂O₃·xH₂O) is an electrochemical cell suppressed by cathodic Galvanization (Zn coating) or sacrificial Mg blocks.",
    ],
    types: [
      {
        name: "Mercury(I) vs. Mercury(II) Diagnostics",
        formula: "Hg₂Cl₂ + 2NH₃ → Hg↓ + Hg(NH₂)Cl↓ (Black)  |  HgI₂ + 2KI → K₂[HgI₄] (Nessler)",
        description:
          "Hg₂Cl₂ (Calomel, purgative, insoluble); HgCl₂ (Corrosive sublimate, linear Cl–Hg–Cl, soluble); HgI₂ + excess KI → K₂[HgI₄] (Nessler's reagent for NH₄⁺!).",
      },
      {
        name: "The Three Hydrated Vitriols",
        formula: "Blue: CuSO₄·5H₂O  |  Green: FeSO₄·7H₂O  |  White: ZnSO₄·7H₂O  |  Red: CoSO₄·7H₂O",
        description:
          "Blue Vitriol ([Cu(H₂O)₄]SO₄·H₂O, white anhydrous >250°C); Green Vitriol (FeSO₄·7H₂O); White Vitriol (ZnSO₄·7H₂O). Oil of vitriol = conc. H₂SO₄!",
      },
      {
        name: "Iron Varieties & Steel Alloys",
        formula: "Wrought Fe (<0.25% C)  |  Steel (0.2–1.5% C)  |  Stainless = Fe + Cr + Ni",
        description:
          "Cast/Pig Iron (brittle, 2.5–4.5% C); Steel (0.2–1.5% C, tempered/quenched); Wrought Iron (malleable, fibrous, purest commercial iron <0.25% C).",
      },
      {
        name: "Copper(II) Tests & Fehling Action",
        formula: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺ (Deep Blue)  |  2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]↓",
        description:
          "Cu²⁺ + excess NH₄OH → deep royal blue tetraammine complex; Cu²⁺ + K₄[Fe(CN)₆] → chocolate-brown precipitate Cu₂[Fe(CN)₆].",
      },
    ],
    overview:
      "Heavy metals chemistry completes NEB Class 12 Inorganic Chemistry—linking extraction redox chemistry directly to classic salt tests (calomel, Nessler's, photography hypo, vitriol hydration, and rust electrochemistry).",
    keyPrinciples: [
      "Mercury is the only metal liquid at room temperature and forms amalgams with almost all metals EXCEPT Iron (Fe), Platinum (Pt), and Tungsten (W)—so Hg is stored and shipped in iron flasks!",
      "Zinc oxide (ZnO, Philosopher's wool) turns yellow upon heating due to metal-excess non-stoichiometric defect (trapped electrons) and reverts to white on cooling.",
      "Galvanized iron resists rusting even when the Zn coating is scratched because Zn has more negative reduction potential (−0.76 V) than Fe (−0.44 V), acting as a sacrificial anode!",
      "Tin-plated iron (Sn, E° = −0.14 V) rusts FASTER than bare iron once scratched!",
    ],
    concepts: [
      {
        name: "HgCl₂ + SnCl₂ Two-Step Reduction",
        formula: "2HgCl₂ + SnCl₂ → Hg₂Cl₂↓ (white) + SnCl₄  |  Hg₂Cl₂ + SnCl₂ → 2Hg↓ (grey/black) + SnCl₄",
        explanation:
          "Classic mutual confirmatory test for both Sn²⁺ and Hg²⁺ ions in qualitative labs.",
        examNote:
          "Excess SnCl₂ drives the reaction all the way to grey elemental mercury droplets!",
      },
      {
        name: "Photography Fixing Reaction (Sodium Thiosulfate)",
        formula: "AgBr(unexposed) + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂](soluble) + NaBr",
        explanation:
          "Fixes the photographic negative by washing away light-sensitive unreduced AgBr.",
      },
      {
        name: "Blue Vitriol Stepwise Dehydration",
        formula: "CuSO₄·5H₂O(blue) —(100°C)→ CuSO₄·H₂O(pale blue) —(230°C)→ CuSO₄(white) —(800°C)→ CuO + SO₃",
        explanation:
          "Only 1 of the 5 water molecules is hydrogen-bonded outside the square-planar [Cu(H₂O)₄]²⁺ coordination sphere.",
      },
      {
        name: "Electrochemical Rusting of Iron",
        formula: "Anode: Fe → Fe²⁺ + 2e⁻  |  Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O  →  Fe₂O₃·xH₂O",
        explanation:
          "Requires BOTH oxygen and moisture (plus dissolved CO₂/electrolytes); inhibited cleanly in alkaline medium (high pH).",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "HgS + O₂ → Hg + SO₂;  Hg₂Cl₂ + 2NH₃ → Hg + Hg(NH₂)Cl + NH₄Cl;  AgBr + 2S₂O₃²⁻ → [Ag(S₂O₃)₂]³⁻ + Br⁻",
      unitsAndConditions:
        "Parkes process uses molten Zinc (immiscible with Pb) to extract trace Silver from argentiferous lead; AgCl dissolves in NH₄OH forming linear [Ag(NH₃)₂]⁺.",
      laboratoryAndIndustrialApplications:
        "Thermometers/barometers (Hg), dental silver-tin amalgams, photographic film fixing, galvanized roofing sheets, Bordeaux mixture fungicide (CuSO₄ + Ca(OH)₂), and stainless surgical instruments.",
    },
    mechanismAndConditionNotes:
      "Why AgNO₃ stains skin black in sunlight: organic skin proteins reduce Ag⁺ photochemically to finely divided black colloidal metallic Silver (Ag⁰).",
    commonMistakes: [
      "Writing Mercury(I) chloride as HgCl instead of dimeric Hg₂Cl₂ — mercurous ion exists strictly as a [Hg–Hg]²⁺ dimer!",
      "Thinking Tin (Sn) plating protects scratched iron better than Zinc — once scratched, Fe becomes the anode against Sn and rusts faster; Zn protects sacrificially!",
      "Saying Hg forms amalgams with Iron — Hg does NOT amalgamate with Fe, Pt, Co, Ni, or W, which is why Hg is transported in iron bottles.",
      "Thinking all 5 water molecules in CuSO₄·5H₂O are bound identically — 4 coordinate to Cu²⁺ and 1 is H-bonded to SO₄²⁻ (lost only above 230°C).",
    ],
    quickFacts: [
      "Nessler's reagent is alkaline K₂[HgI₄], turning brown/orange with even trace NH₃ or NH₄⁺.",
      "Bronze = Cu + Sn; Brass = Cu + Zn; German Silver = Cu + Zn + Ni (contains ZERO silver!).",
      "Lunar caustic is AgNO₃ (used to mark indelible election ink on fingers!).",
      "Bordeaux mixture (CuSO₄ + slaked lime) is an agricultural fungicide.",
    ],
  },
  {
    id: "carboxylic-acids-derivatives",
    name: "Carboxylic Acids & Acid Derivatives (RCOCl, Ester, Amide)",
    domain: "Organic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Resonance acidity, nucleophilic acyl substitution, Fischer esterification, HVZ & acid chlorides",
    image: "/images/chemistry/carboxylic-acids-derivatives.svg",
    heroFormula: "RCOCl > (RCO)₂O > RCOOR' > RCONH₂  |  CF₃COOH > HCOOH > PhCOOH > CH₃COOH",
    whatIsIt:
      "Covers carboxylic acids (RCOOH) and their four acyl derivatives—acyl chlorides (RCOCl), acid anhydrides ((RCO)₂O), esters (RCOOR'), and amides (RCONH₂)—governed by nucleophilic acyl substitution.",
    whereApplied:
      "Applies to ester fragrance/soap saponification, acetylation of salicylic acid into aspirin, polyamides/polyesters, and NEB Class 12 functional interconversions.",
    purpose:
      "To rank carboxylic acid strengths, interconvert acyl derivatives down the reactivity ladder, and master ester, anhydride, and amide reactions.",
    keyMetrics: [
      { label: "Acyl Derivative Reactivity Order", value: "RCOCl > (RCO)₂O > RCOOR' > RCONH₂" },
      { label: "Acid Strength Order (pKa)", value: "CF₃COOH (0.2) > HCOOH (3.75) > PhCOOH (4.2) > CH₃COOH (4.76)" },
      { label: "Aliphatic vs. Benzoic Ortho Effect", value: "o-Substituted benzoic acids are ALL stronger than PhCOOH!" },
      { label: "Formic Acid Anomaly", value: "HCOOH reduces Tollens', Fehling's & HgCl₂ (has −CHO motif!)" },
      { label: "Acetic Acid Vapor State", value: "H-bonded cyclic dimer (apparent Mol. Wt ≈ 120 in benzene!)" },
      { label: "Dicarboxylic Heating Rule", value: "Oxalic (CO+CO₂) | Malonic (−CO₂) | Succinic/Phthalic (Anhydride)" },
    ],
    howItWorks: [
      "Carboxylate Resonance & Acidity: Deprotonation yields RCOO⁻ with two EXACTLY equivalent resonance structures (unlike phenol's non-equivalent charge-separated forms), making RCOOH strong enough to effervesce NaHCO₃ (CO₂↑)!",
      "Nucleophilic Acyl Substitution (Addition–Elimination): Nucleophile attacks carbonyl C forming a tetrahedral intermediate, then kicks out leaving group Y⁻; better leaving group (Cl⁻ > RCOO⁻ > OR'⁻ > NH₂⁻) = faster reaction.",
      "Fischer Esterification (Equilibrium): RCOOH + R'OH ⇌ RCOOR' + H₂O (conc. H₂SO₄ catalyst); isotopic ¹⁸O tracing proves the ester oxygen comes from the ALCOHOL (R'–¹⁸OH) while −OH comes from the acid!",
      "Saponification vs. Acid Ester Hydrolysis: Acid hydrolysis is reversible equilibrium; Base hydrolysis (NaOH) is IRREVERSIBLE because formed RCOOH converts immediately to resonance-locked RCOO⁻Na⁺ (soap!).",
      "Derivative Interconversions: More reactive derivatives easily make less reactive ones (RCOCl → anhydride → ester → amide), while reversing upward requires converting RCOOH back to RCOCl via SOCl₂, PCl₅, or PCl₃.",
    ],
    types: [
      {
        name: "Acyl Chlorides (RCOCl) Key Reactions",
        formula: "RCOOH + SOCl₂ → RCOCl + SO₂↑ + HCl↑  |  RCOCl + H₂/Pd-BaSO₄ → RCHO",
        description:
          "Made cleanly via SOCl₂. Reacts with H₂/Pd-BaSO₄ (Rosenmund → RCHO), R₂Cd (→ ketone), NH₃ (→ amide), and ArH/AlCl₃ (Friedel-Crafts acylation).",
      },
      {
        name: "Acid Anhydrides & Acetylation",
        formula: "(CH₃CO)₂O + o-HOC₆H₄COOH → C₉H₈O₄ (Aspirin) + CH₃COOH",
        description:
          "Prepared from RCOONa + RCOCl or P₂O₅ dehydration of RCOOH. Acetic anhydride gently acetylates −OH (Salicylic acid → Aspirin) and −NH₂ (Aniline → Acetanilide).",
      },
      {
        name: "Esters (RCOOR') & Claisen Condensation",
        formula: "2 CH₃COOC₂H₅ —(NaOEt)→ CH₃COCH₂COOC₂H₅ + C₂H₅OH",
        description:
          "Fruity volatile liquids; undergo base-catalyzed Claisen self-condensation (α-H esters → β-keto ester) and LiAlH₄ reduction to two alcohols.",
      },
      {
        name: "Amides (RCONH₂) Dual Reactivity",
        formula: "RCONH₂ + P₄O₁₀ → R–C≡N + H₂O  |  + Br₂/4KOH → RNH₂ + K₂CO₃",
        description:
          "Neutral/amphoteric (lone pair delocalized onto C=O); Dehydrates with P₄O₁₀/SOCl₂ → Nitrile; undergoes Hofmann bromamide → 1° amine with 1 fewer carbon!",
      },
    ],
    overview:
      "Carboxylic acids and acyl derivatives form the backbone of synthetic organic interconversions—predictably stepping down from RCOCl to amides or reducing selectively with LiAlH₄ vs. NaBH₄.",
    keyPrinciples: [
      "Any electron-withdrawing group (−F, −Cl, −NO₂, −CN) stabilizes RCOO⁻ and INCREASES acidity (CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH).",
      "Ortho-Effect: Practically ALL ortho-substituted benzoic acids (even ortho-toluic and salicylic acid!) are stronger acids than benzoic acid due to steric inhibition of resonance & H-bonding in salicylate.",
      "NaBH₄ CANNOT reduce carboxylic acids, esters, or amides—use LiAlH₄ or B₂H₆ (for RCOOH → RCH₂OH selectively!).",
      "Heating ammonium salts of carboxylic acids first yields amides (RCOONH₄ → RCONH₂ + H₂O), and strong dehydration with P₂O₅ gives nitriles (RCN).",
    ],
    concepts: [
      {
        name: "Hell–Volhard–Zelinsky (HVZ) α-Halogenation",
        formula: "R–CH₂–COOH + X₂ —(Red P, then H₂O)→ R–CH(X)–COOH   [X = Cl, Br]",
        explanation:
          "Selectively substitutes α-hydrogens adjacent to −COOH; requires at least one α-H (fails for HCOOH and Me₃CCOOH!).",
        examNote:
          "Gives fast synthetic access to α-amino acids (via NH₃) and α-hydroxy acids (via aq. KOH)!",
      },
      {
        name: "Soda-Lime Decarboxylation vs. Kolbe Electrolysis",
        formula: "RCOONa + NaOH(CaO, Δ) → R–H + Na₂CO₃  |  2RCOO⁻ —(electrolysis)→ R–R + 2CO₂",
        explanation:
          "Soda-lime drops 1 carbon (CH₃COONa → CH₄); Kolbe electrolysis doubles the alkyl chain (CH₃COONa → C₂H₆ at anode).",
      },
      {
        name: "Isotopic Tracing in Fischer Esterification",
        formula: "R–COOH + R'–¹⁸OH —(H⁺)⇌ R–CO–¹⁸OR' + H₂O",
        explanation:
          "Proves C–OH bond of carboxylic acid breaks while O–H bond of alcohol breaks during ester formation.",
      },
      {
        name: "Esterification Reactivity Steric Order",
        formula: "Alcohols: CH₃OH > 1° > 2° > 3°  |  Acids: HCOOH > CH₃COOH > RCH₂COOH > R₂CHCOOH > R₃CCOOH",
        explanation:
          "Steric crowding at either carbonyl or alcohol slows tetrahedral intermediate formation.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "RCOOH + NaHCO₃ → RCOONa + CO₂↑ + H₂O;  RCOCl > (RCO)₂O > RCOOR' > RCONH₂;  RCONH₂ + P₂O₅ → RCN",
      unitsAndConditions:
        "Oxalic acid + conc. H₂SO₄ yields CO + CO₂ + H₂O; Heating calcium salts of acids (dry distillation) gives aldehydes/ketones!",
      laboratoryAndIndustrialApplications:
        "Aspirin & paracetamol synthesis, polyester fiber (PET/Dacron), soaps/detergents (saponification), vinegar preservation, and fruit-flavor ester manufacture.",
    },
    mechanismAndConditionNotes:
      "Oxalic acid (HOOC–COOH) decolorizes warm acidified KMnO₄ AND decomposes with conc. H₂SO₄ into equal volumes of CO + CO₂; Formic acid reduces Tollens' reagent, Fehling's solution, and HgCl₂ (white Hg₂Cl₂)!",
    commonMistakes: [
      "Thinking phenol dissolves in NaHCO₃ like carboxylic acids — phenol (pKa ~10) is weaker than H₂CO₃ (pKa 6.4), so ONLY RCOOH (pKa ~4–5) and picric acid liberate CO₂ from NaHCO₃!",
      "Saying HCOOH is weaker than CH₃COOH — methyl (+I) destabilizes CH₃COO⁻, making HCOOH (~10× stronger!) stronger than acetic acid.",
      "Attempting HVZ reaction on Formic acid or Trimethylacetic acid — both lack α-hydrogens!",
      "Expecting NaBH₄ to reduce esters or carboxylic acids — NaBH₄ reduces only RCOCl, RCHO, and R₂CO.",
    ],
    quickFacts: [
      "Effervescence with NaHCO₃ is the definitive lab test distinguishing carboxylic acids from phenols and alcohols.",
      "Acetic acid freezes at 16.6°C into ice-like crystals, earning the name 'Glacial Acetic Acid'.",
      "Aspirin (2-acetoxybenzoic acid) is formed by acetylating salicylic acid with acetic anhydride.",
      "Phthalic acid heated with NH₃ forms Phthalimide (used in Gabriel 1° amine synthesis!).",
    ],
  },
  {
    id: "polymers-plastics-rubbers",
    name: "Polymers, Plastics, Synthetic Fibers & Rubbers",
    domain: "Applied & Biomolecules",
    gradeLevel: "Class 12",
    subtitle: "Addition vs. condensation monomers, HDPE/LDPE, Nylon-6/6,6, Bakelite, vulcanization & PHBV",
    image: "/images/chemistry/polymers-plastics-rubbers.svg",
    heroFormula: "PTFE: (−CF₂−CF₂−)_n  |  Nylon-6,6: [−NH(CH₂)₆NHCO(CH₂)₄CO−]_n  |  TiCl₄+AlEt₃ (HDPE)",
    whatIsIt:
      "Covers macromolecular polymers built by repeating low-molecular-weight monomers—classifying addition vs. condensation mechanisms, thermoplastics vs. thermosets, elastomers, fibers, and biodegradable polymers.",
    whereApplied:
      "Applies to plastics (PE, PVC, PTFE/Teflon, PS), textiles (Nylon, Dacron/Terylene, Orlon), electrical Bakelite resins, vulcanized tires (Buna-S, Neoprene), and degradable sutures.",
    purpose:
      "To identify exact monomers and linkages for every NEB polymer, distinguish thermoplastics from cross-linked thermosets, and explain vulcanization and Ziegler-Natta catalysis.",
    keyMetrics: [
      { label: "HDPE Catalyst (Linear)", value: "Ziegler-Natta: TiCl₄ + (C₂H₅)₃Al (333–343 K, 6–7 atm)" },
      { label: "LDPE Conditions (Branched)", value: "1000–2000 atm, 350–570 K, trace O₂ / peroxide" },
      { label: "Teflon (PTFE) Monomer", value: "Tetrafluoroethene (CF₂=CF₂)  [Non-stick, inert]" },
      { label: "Nylon-6 vs. Nylon-6,6", value: "Caprolactam (1 monomer) vs. Hexamethylenediamine + Adipic" },
      { label: "Natural Rubber Structure", value: "cis-1,4-Polyisoprene (monomer: 2-methyl-1,3-butadiene)" },
      { label: "Vulcanization Sulfur %", value: "3–5% S (elastic tire rubber)  |  ~30% S (hard Ebonite)" },
    ],
    howItWorks: [
      "Chain-Growth (Addition) Polymerization: Unsaturated alkene/diene monomers add repeatedly via free-radical (peroxide initiator), cationic, or coordination (Ziegler-Natta) intermediates WITHOUT losing any byproduct molecule.",
      "Step-Growth (Condensation) Polymerization: Bifunctional or trifunctional monomers react step-by-step, eliminating small molecules (H₂O, CH₃OH, HCl) to form Polyesters (−COO−) or Polyamides (−CONH−).",
      "Intermolecular Forces Spectrum: Weakest van der Waals forces give stretchy Elastomers (Buna-S, rubber); intermediate forces give remoldable Thermoplastics (PVC, PE); strong H-bonds/dipole forces give high-tensile Fibers (Nylon, Terylene); covalent 3D cross-links give infusible Thermosets (Bakelite).",
      "Vulcanization of Natural Rubber: Heating raw sticky rubber (cis-1,4-polyisoprene) with elemental sulfur forms −S−S− disulfide cross-links at allylic positions, boosting elasticity, tensile strength, and heat resistance.",
      "Biodegradable Engineering: Conventional polyolefins resist microbial enzymes; inserting hydrolyzable ester or amide linkages (PHBV, Nylon-2-nylon-6, Dextron) enables bacterial breakdown in soil or inside the human body.",
    ],
    types: [
      {
        name: "Key Addition Polymers & Monomers",
        formula: "PE: CH₂=CH₂ | PVC: CH₂=CHCl | PAN: CH₂=CHCN | PTFE: CF₂=CF₂ | PS: PhCH=CH₂",
        description:
          "Chain-growth polymers built from unsaturated alkene/vinyl monomers without eliminating any small byproduct molecule.",
      },
      {
        name: "Key Condensation Polymers & Linkages",
        formula: "Nylon-6: Caprolactam | Nylon-6,6: H₂N(CH₂)₆NH₂+HOOC(CH₂)₄COOH | Dacron: PET",
        description:
          "Step-growth polymers eliminating H₂O/CH₃OH: Nylon-6,6 & Nylon-6 (amide −CONH−); Terylene/Dacron & Glyptal (ester −COO−).",
      },
      {
        name: "Cross-Linked Thermosetting Resins",
        formula: "Bakelite: C₆H₅OH + HCHO (3D −CH₂− bridge)  |  Melamine: C₃H₆N₆ + HCHO",
        description:
          "Bakelite (via linear Novolac paint stage → cross-linked Bakelite electrical switches); Melamine-formaldehyde (unbreakable crockery); Urea-formaldehyde resin.",
      },
      {
        name: "Synthetic Rubbers (Co-polymers & Homopolymers)",
        formula: "Neoprene: CH₂=C(Cl)CH=CH₂ | Buna-S: C₄H₆+PhCH=CH₂ | Buna-N: C₄H₆+CH₂=CHCN",
        description:
          "Neoprene (chloroprene, oil-resistant hoses); Buna-S / SBR (auto tires); Buna-N (oil seals & fuel tanks).",
      },
    ],
    overview:
      "Polymer chemistry converts simple petroleum monomers into tailored materials whose flexibility, melting point, and recyclability are governed directly by chain branching, H-bonding, and covalent cross-linking.",
    keyPrinciples: [
      "Homopolymers use a single monomer species (Polythene, PVC, Neoprene, Nylon-6); Copolymers combine two or more distinct monomers (Buna-S, Buna-N, Nylon-6,6, Dacron, PHBV).",
      "Thermoplastics soften reversibly on heating and can be recycled; Thermosets char irreversibly on reheating due to permanent 3D covalent cross-links.",
      "Natural rubber is ALL-cis-1,4-polyisoprene (flexible coiled chains), whereas Gutta-percha is ALL-trans-1,4-polyisoprene (hard, non-elastic).",
      "Polydispersity Index (PDI = M_w / M_n) equals 1.0 for monodisperse natural proteins/enzymes, but >1.0 for synthetic polymers.",
    ],
    concepts: [
      {
        name: "Novolac vs. Bakelite (Phenol–Formaldehyde)",
        formula: "Phenol(excess) + HCHO (H⁺) → Novolac (linear, paints)  |  + excess HCHO (Δ) → Bakelite (3D)",
        explanation:
          "Ortho- and para-hydroxymethylphenols condense step-wise to build methylene (−CH₂−) bridges.",
        examNote:
          "Bakelite is the classic textbook example of a THERMOSETTING polymer!",
      },
      {
        name: "Biodegradable Polymers (NEB & Entrance Favorite)",
        formula: "PHBV: 3-hydroxybutanoic acid + 3-hydroxypentanoic acid  |  Nylon-2-nylon-6: Glycine + ε-aminocaproic acid",
        explanation:
          "PHBV makes controlled drug-release capsules and orthopedic devices; Nylon-2-nylon-6 is a biodegradable polyamide.",
      },
      {
        name: "Ziegler-Natta High-Density Polythene (HDPE)",
        formula: "TiCl₄ + Al(C₂H₅)₃ → Linear close-packed HDPE (d ~ 0.97 g/cm³, tough pipes/buckets)",
        explanation:
          "Eliminates chain branching found in high-pressure free-radical LDPE (d ~ 0.92 g/cm³, squeeze bottles/bags).",
      },
      {
        name: "Terylene (Dacron) Ester Linkage",
        formula: "n HO–CH₂CH₂–OH + n HOOC–C₆H₄–COOH —(Zn(OAc)₂/Sb₂O₃)→ PET + nH₂O",
        explanation:
          "Crease-resistant polyester blended with cotton (terrycot) and molded into PET beverage bottles.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "n CF₂=CF₂ → (−CF₂−CF₂−)_n;  n H₂N(CH₂)₆NH₂ + n HOOC(CH₂)₄COOH → Nylon-6,6 + 2n H₂O",
      unitsAndConditions:
        "Ziegler-Natta HDPE runs at mild 6–7 atm & 60–70°C, whereas LDPE needs extreme 1000–2000 atm; Vulcanization runs at 373–415 K with 3–5% sulfur.",
      laboratoryAndIndustrialApplications:
        "Non-stick cookware (PTFE), bullet-proof/climbing ropes (Nylon/Kevlar), PVC plumbing pipes, medical dissolvable sutures (PHBV/PGA), and automotive tires.",
    },
    mechanismAndConditionNotes:
      "Remember the abbreviation Buna-S: 'Bu' stands for 1,3-Butadiene, 'Na' stands for Sodium (the polymerization catalyst!), and 'S' stands for Styrene (or 'N' for acryloNitrile in Buna-N).",
    commonMistakes: [
      "Thinking 'Na' in Buna-S means natural rubber — 'Na' stands for Sodium catalyst used during polymerization of Butadiene + Styrene!",
      "Confusing Nylon-6 monomer (Caprolactam, cyclic 6-C amide) with Nylon-6,6 monomers (Hexamethylenediamine + Adipic acid).",
      "Saying Neoprene monomer is Isoprene — Natural rubber is Isoprene (2-methyl-1,3-butadiene), whereas synthetic oil-resistant Neoprene is Chloroprene (2-chloro-1,3-butadiene)!",
      "Classifying PVC or Polystyrene as thermosets — both are linear addition THERMOPLASTICS.",
    ],
    quickFacts: [
      "Caprolactam (7-membered cyclic lactam made from cyclohexanone oxime) polymerizes by ring-opening to Nylon-6.",
      "Number-average M_n = ΣN_i M_i / ΣN_i; Weight-average M_w = ΣN_i M_i² / ΣN_i M_i (determined by light scattering).",
      "Synthetic polymer Polydispersity Index M_w / M_n > 1; biological proteins have M_w / M_n = 1.",
      "Melamine-formaldehyde polymers resist shattering when dropped, used for unbreakable dinnerware.",
    ],
  },
  {
    id: "industrial-drugs-cement-paper",
    name: "Applied Chemistry: Cement, Paper, Fertilizers, Drugs & Dyes",
    domain: "Applied & Biomolecules",
    gradeLevel: "Class 11 & 12",
    subtitle: "Portland clinker & gypsum, Kraft/sulfite paper pulp, NPK/urea, analgesics, antibiotics & dyes",
    image: "/images/chemistry/industrial-drugs-cement-paper.svg",
    heroFormula: "C₃S (3CaO·SiO₂) + 2–3% CaSO₄·2H₂O  |  CO(NH₂)₂ (46.6% N)  |  0.2% vs 1% C₆H₅OH",
    whatIsIt:
      "Covers Nepal's NEB Class 11 & 12 Applied Chemistry syllabus—heavy inorganic industries (Portland cement, pulp & paper, chemical fertilizers) plus chemistry in the service of mankind (drugs, antiseptics, dyes, and pesticides).",
    whereApplied:
      "Applies directly to Nepal's Hetauda/Udayapur cement plants, Bhrikuti/Everest pulp & paper mills, agricultural NPK fertilizers, and medical pharmacology.",
    purpose:
      "To understand clinker minerals & gypsum setting retardation, Kraft pulping, Urea/Superphosphate formulas, drug classifications, and dye chromophore theory.",
    keyMetrics: [
      { label: "Portland Cement CaO Content", value: "50–60% CaO, 20–25% SiO₂, 5–10% Al₂O₃, 2–3% Gypsum" },
      { label: "Fastest vs. Slowest Cement Set", value: "C₃A sets instantly (flash) | C₃S early strength | C₂S slow" },
      { label: "Urea Nitrogen % (Highest Solid)", value: "CO(NH₂)₂ = 46.6% N  (Ammonium sulfate = 21.2% N)" },
      { label: "Triple Superphosphate (TSP)", value: "Ca(H₂PO₄)₂ (~46–48% P₂O₅; no CaSO₄ ballast!)" },
      { label: "Phenol Concentration Switch", value: "0.2% Phenol = Antiseptic  |  1% Phenol = Disinfectant" },
      { label: "Dettol Active Antiseptic Pair", value: "Chloroxylenol + α-Terpineol" },
    ],
    howItWorks: [
      "Portland Cement Manufacture: Crush limestone (CaCO₃) + clay (Al₂O₃·SiO₂) in ~3:1 ratio, fire in an inclined rotary kiln (1400–1600°C) to form fused gray clinker balls (C₃S, C₂S, C₃A, C₄AF), then grind with 2–3% Gypsum (CaSO₄·2H₂O) to delay flash setting!",
      "Pulp & Paper Industry: Wood chips/bamboo are digested at high temperature/pressure using Sulfite (Ca(HSO₃)₂) or Kraft Sulfate (NaOH + Na₂S) liquor to dissolve binding lignin away from white cellulose fibers, then bleached (Cl₂/ClO₂/H₂O₂) and sized (rosin + alum) before pressing.",
      "Fertilizer Chemistry: Plants require primary macronutrients N, P, K (plus Ca, Mg, S). Urea forms via ammonium carbamate dehydration; Superphosphate of Lime treats rock phosphate with H₂SO₄ (Ca(H₂PO₄)₂ + 2CaSO₄), whereas Triple Superphosphate uses H₃PO₄!",
      "Medicinal Pharmacology: Drugs interact with biological macromolecular targets (enzymes/receptors); Antipyretics reduce fever (Paracetamol, Aspirin), Analgesics relieve pain (non-narcotic Aspirin vs. narcotic Morphine/Codeine), and Antibiotics kill or inhibit bacteria (bactericidal Penicillin vs. bacteriostatic Tetracycline).",
      "Dyes & Agrochemicals: Witt's theory attributes dye color to unsaturated Chromophores (−N=N−, −NO₂, >C=O) and binding intensity/fiber anchoring to salt-forming Auxochromes (−OH, −NH₂, −SO₃H); Pesticides include organochlorines (DDT, BHC) and biodegradable organophosphates (Malathion).",
    ],
    types: [
      {
        name: "Analgesics, Antipyretics & Tranquilizers",
        formula: "Aspirin: C₉H₈O₄  |  Paracetamol: C₈H₉NO₂  |  Heroin: C₂₁H₂₃NO₅",
        description:
          "Aspirin (acetylsalicylic acid, prevents heart clots). Paracetamol (safe antipyretic). Morphine/Heroin (narcotic). Tranquilizers (Diazepam/Valium, Equanil).",
      },
      {
        name: "Antiseptics vs. Disinfectants & Antacids",
        formula: "Antiseptic: 0.2% C₆H₅OH, Dettol (C₈H₉ClO)  |  Disinfectant: 1% C₆H₅OH, CaOCl₂",
        description:
          "Antiseptics apply safely to living skin (Dettol, Bithional, 2–3% I₂ tincture, 0.2% phenol); Disinfectants kill microbes on floors (1% phenol, Cl₂). Antacids: Mg(OH)₂, Omeprazole.",
      },
      {
        name: "Broad- vs. Narrow-Spectrum Antibiotics",
        formula: "Chloramphenicol: C₁₁H₁₂Cl₂N₂O₅  |  Penicillin G: C₁₆H₁₈N₂O₄S",
        description:
          "Broad-spectrum (Gram+ & Gram−): Chloramphenicol (typhoid!), Tetracycline, Ampicillin, Amoxicillin, Ofloxacin. Narrow-spectrum: Penicillin G. Sulfadiazine (synthetic sulfa).",
      },
      {
        name: "Soaps vs. Synthetic Detergents",
        formula: "Soap: C₁₇H₃₅COO⁻Na⁺  |  Anionic Detergent: CH₃(CH₂)₁₁OSO₃⁻Na⁺ (SLS)",
        description:
          "Soaps form Ca²⁺/Mg²⁺ scum in hard water; Detergents (sodium lauryl sulfate, ABS) lather in hard & acidic water. Cationic detergents (CTAB) work as germicidal conditioners!",
      },
    ],
    overview:
      "Applied chemistry connects chemical engineering inside Nepal's cement, paper, and fertilizer factories with modern medicinal pharmacology, soap/detergent chemistry, and environmental agrochemical design.",
    keyPrinciples: [
      "Never add excess free CaO or MgO in Portland cement—excess free lime causes expansion and cracking of hardened concrete ('unsoundness').",
      "Kraft (Sulfate) process dominates global paper manufacturing because it produces the strongest brown/white fibers and cleanly recycles cooking chemicals.",
      "All-purpose NPK fertilizers state %N, %P₂O₅, and %K₂O by weight; Urea is the richest solid nitrogen source (~46.6% N) and leaves NO acidic residue in soil unlike (NH₄)₂SO₄.",
      "Aspirin must never be taken on an empty stomach because it hydrolyzes to salicylic acid, irritating gastric mucosa.",
    ],
    concepts: [
      {
        name: "Cement Clinker Compounds & Hydration",
        formula: "C₃S (3CaO·SiO₂, ~50%)  |  C₂S (2CaO·SiO₂, ~25%)  |  C₃A (3CaO·Al₂O₃, ~11%)",
        explanation:
          "Tricalcium aluminate (C₃A) hydrates instantaneously; Gypsum reacts with C₃A to form protective calcium sulfoaluminate (ettringite), regulating initial setting.",
        examNote:
          "Tricalcium silicate (C₃S) gives early 7-day strength; Dicalcium silicate (C₂S) gives ultimate 1-year strength!",
      },
      {
        name: "Superphosphate vs. Triple Superphosphate",
        formula: "Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄ (Superphosphate)  |  + 4H₃PO₄ → 3Ca(H₂PO₄)₂ (TSP)",
        explanation:
          "Insoluble rock phosphate must be converted to water-soluble Ca(H₂PO₄)₂ so plant roots can absorb phosphorus.",
      },
      {
        name: "Artificial Sweeteners & Food Preservatives",
        formula: "Saccharin (550× sucrose, zero cal) | Aspartame (100×, unstable on cooking!) | Sucralose (600×, heat-stable)",
        explanation:
          "Aspartame (methyl ester of Asp-Phe dipeptide) decomposes on baking, limiting it to cold drinks; Sodium benzoate preserves acidic juices.",
      },
      {
        name: "Chromophores vs. Auxochromes (Dyes)",
        formula: "Chromogen (Chromophore + Benzene) + Auxochrome (−NH₂, −OH, −SO₃H) = True Dye",
        explanation:
          "A compound containing a chromophore alone is a colored chromogen, NOT a dye—it needs an auxochrome to deepen color (bathochromic shift) and bind tightly to fabric!",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "CaCO₃ + Clay —(1500°C)→ Clinker + 2–3% CaSO₄·2H₂O;  2NH₃ + CO₂ → NH₂CONH₂ + H₂O",
      unitsAndConditions:
        "Rotary cement kiln operates at 1400–1600°C; Kraft pulping cooks wood chips at ~170°C with NaOH + Na₂S; Urea synthesis at 185°C & 150 atm.",
      laboratoryAndIndustrialApplications:
        "Civil concrete engineering, Nepalese paper & tissue mills, agricultural crop nutrition, hospital antibiotics, and textile vat/azo dyeing.",
    },
    mechanismAndConditionNotes:
      "Aspirin acts as an anti-inflammatory and analgesic by irreversibly acetylating the serine active site of Cyclooxygenase (COX-1/COX-2), blocking prostaglandin pain-signal synthesis.",
    commonMistakes: [
      "Thinking Gypsum is added to cement to make it dry faster — Gypsum RETARDS flash setting of C₃A so workers have time to pour and shape concrete!",
      "Saying Aspartame can be used for baking hot foods — Aspartame breaks down at cooking temperatures; Alitame and Sucralose are heat-stable.",
      "Calling Chloramphenicol a narrow-spectrum antibiotic — Chloramphenicol is a classic BROAD-spectrum antibiotic active against typhoid!",
      "Thinking 1% Phenol and 0.2% Phenol have the same medical classification — 0.2% is an antiseptic for skin, whereas 1% is a harsh disinfectant for surfaces.",
    ],
    quickFacts: [
      "Salvarsan (arsphenamine) was Paul Ehrlich's first synthetic 'magic bullet' antimicrobial (for syphilis).",
      "Heroin is diacetylmorphine (synthesized by acetylating morphine); it is a strict narcotic.",
      "Saccharin is excreted unchanged in urine, supplying zero calories for diabetic patients.",
      "Bithional is added to medicated soaps strictly to impart antiseptic properties and reduce skin odor.",
    ],
  },
];
