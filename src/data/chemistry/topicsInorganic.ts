import type { ChemistryTopic } from "./types";
import { CHEMISTRY_IMAGES } from "../../assets/assetPaths";

export const INORGANIC_CHEMISTRY_TOPICS: ChemistryTopic[] = [
  {
    id: "periodic-table-periodicity",
    name: "Modern Periodic Table & Periodic Trends",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "s/p/d/f blocks, Slater shielding, atomic/ionic radii, ionization enthalpy, EA & electronegativity",
    image: "/images/chemistry/periodic-table-periodicity.svg",
    heroFormula: "Z_eff = Z − σ  |  IE₁: Be > B, N > O  |  EA: Cl > F > Br > I",
    whatIsIt:
      "The Modern Periodic Law states that physical and chemical properties of elements are periodic functions of their atomic numbers (Z), governed by valence electronic configurations and effective nuclear charge Z_eff.",
    whereApplied:
      "Applies across Periods 1–7 and Groups 1–18 for predicting atomic sizes, ionization energies, electron gain enthalpies, valency, oxide acidity, and diagonal relationships.",
    purpose:
      "To systematize chemical reactivity and rapidly rank periodic properties including classic d/p-block anomalies.",
    keyMetrics: [
      { label: "Highest Electronegativity", value: "Fluorine (Pauling χ = 3.98 ≈ 4.0)" },
      { label: "Most Negative Electron Affinity", value: "Chlorine (Cl > F > Br > I)" },
      { label: "Highest Ionization Energy", value: "Helium (He = 2372 kJ/mol)" },
      { label: "Isoelectronic Radius Order", value: "N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺" },
      { label: "Oxide Character Across Period", value: "Basic → Amphoteric → Acidic" },
      { label: "Amphoteric Metal Oxides", value: "Al₂O₃, ZnO, PbO, SnO, BeO, Cr₂O₃" },
    ],
    howItWorks: [
      "Effective Nuclear Charge (Z_eff): Outer electrons experience Z_eff = Z − σ (Slater shielding); Z_eff increases left-to-right across a period, pulling shells inward.",
      "Atomic & Ionic Radii: Across a period, atomic radius shrinks (until inert gas van der Waals jump); down a group, added principal shells expand radius. Cations are smaller than parent atoms; anions are larger.",
      "Ionization Enthalpy (IE): Energy to remove outermost electron from an isolated gaseous atom; rises across a period with key dips at Group 13 (B < Be, Al < Mg due to 2p vs 2s penetration) and Group 16 (O < N, S < P due to half-filled p³ stability).",
      "Electron Gain Enthalpy (Δ_eg H): Energy change on adding 1 e⁻; halogens are most exothermic, with Period 3 > Period 2 (Cl > F, S > O) because compact 2p subshells suffer strong e⁻–e⁻ repulsion.",
      "Diagonal Relationship & Inert Pair Effect: Period 2–3 diagonals (Li–Mg, Be–Al, B–Si) share similar charge/radius ratios; heavy p-block metals (Tl⁺, Pb²⁺, Bi³⁺) stabilize lower oxidation states due to poor d/f shielding of ns² electrons.",
    ],
    types: [
      {
        name: "s, p, d, f Block Classifications",
        formula: "s: ns¹⁻² | p: ns²np¹⁻⁶ | d: (n−1)d¹⁻¹⁰ns¹⁻² | f: (n−2)f¹⁻¹⁴(n−1)d⁰⁻¹ns²",
        description:
          "s-block (Gr 1–2, active metals), p-block (Gr 13–18, metals/metalloids/non-metals), d-block (Gr 3–12, transition metals with variable valency & colored ions), f-block (4f Lanthanides & 5f Actinides).",
      },
      {
        name: "Atomic Radii: Covalent, Metallic & van der Waals",
        formula: "r_vdW > r_metallic > r_covalent",
        description:
          "For non-bonded noble gases (He–Rn) only van der Waals radius is measured, explaining the sudden radius jump at Group 18.",
      },
      {
        name: "Neutral, Acidic, Basic & Amphoteric Oxides",
        formula: "Amphoteric: Al₂O₃, ZnO, BeO, PbO, SnO, Cr₂O₃  |  Neutral: CO, NO, N₂O",
        description:
          "Acidic (CO₂, SO₃, N₂O₅, Cl₂O₇), Basic (Na₂O, CaO, MgO), Amphoteric (react with both acid & base), Neutral (react with neither).",
      },
      {
        name: "Lanthanide Contraction (4f Shielding)",
        formula: "Shielding: s > p > d > f  ⟹  r(Zr, 4d) ≈ r(Hf, 5d)",
        description:
          "Poor shielding by diffuse 4f orbitals makes 4d and 5d series atomic radii nearly identical (Zr ≈ Hf = 160/159 pm; Nb ≈ Ta).",
      },
    ],
    overview:
      "Periodic trends turn 118 elements into predictable patterns based on shell number (n), Z_eff, half/full subshell stability, and d/f shielding.",
    keyPrinciples: [
      "Ionization energy order in Period 2: Li < B < Be < C < O < N < F < Ne.",
      "Electron affinity magnitude order: Cl > F > Br > I (and S > Se > Te > O in Chalcogens).",
      "Pauling electronegativity correlates with Mulliken average: χ_P ≈ (IE + EA)/540 (in kJ/mol).",
      "Acidic strength of oxoacids increases with central atom oxidation state (HClO < HClO₂ < HClO₃ < HClO₄) and electronegativity.",
    ],
    concepts: [
      {
        name: "Successive Ionization Enthalpies & Valency",
        formula: "IE₁ < IE₂ < IE₃  |  Huge jump between IE_k and IE_(k+1) ⟹ k valence electrons",
        explanation:
          "Removing an electron from an already positive ion requires far more energy; breaking into a noble-gas core creates a massive jump.",
        examNote:
          "Al shows a huge jump between IE₃ and IE₄; Mg shows it between IE₂ and IE₃.",
      },
      {
        name: "Isoelectronic Radius & Z/e Ratio",
        formula: "Radius ∝ 1 / Z (for fixed electron count)",
        explanation:
          "Among N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ (all 10 e⁻), Al³⁺ has 13 protons and is smallest, while N³⁻ has 7 protons and is largest.",
      },
      {
        name: "Anomalous Period 2 Behavior",
        formula: "Max covalency of Period 2 = 4 (no vacant d-orbitals); Period 3 ≥ 6",
        explanation:
          "Explains why N forms only NF₃ (never NCl₅) while P forms PCl₅; CCl₄ does not hydrolyze while SiCl₄ hydrolyzes vigorously; HF is liquid while HCl is gas.",
      },
      {
        name: "Inert Pair Effect in Groups 13, 14, 15",
        formula: "Stability: Tl⁺ > Tl³⁺  |  Pb²⁺ > Pb⁴⁺  |  Bi³⁺ > Bi⁵⁺",
        explanation:
          "Reluctance of outermost ns² pair to participate in bonding makes PbO₂ and Bi(V) strong oxidizing agents.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "Z_eff = Z − σ;  χ_P = 0.359 Z_eff/r² + 0.744 (Allred-Rochow);  %Ionic = 16|Δχ| + 3.5(Δχ)²",
      unitsAndConditions:
        "Atomic radii in pm or Å; Ionization & electron gain enthalpies in kJ/mol or eV/atom; Electronegativity is dimensionless.",
      laboratoryAndIndustrialApplications:
        "Predicting catalyst metals, alloy substitution (Zr/Hf), semiconductor III–V bandgaps, and acid/base buffer selection.",
    },
    mechanismAndConditionNotes:
      "Second electron gain enthalpy (e.g., O⁻ + e⁻ → O²⁻) is ALWAYS endothermic (+ΔH) because the incoming electron must overcome electrostatic repulsion from the existing negative charge.",
    commonMistakes: [
      "Ranking F > Cl for electron affinity — Cl actually releases MORE energy than F due to less 2p crowding!",
      "Ranking Be < B or N < O for IE₁ — Be (filled 2s²) > B (2p¹), and N (half-filled 2p³) > O (2p⁴)!",
      "Treating CO or NO as acidic oxides — CO, NO, and N₂O are neutral oxides.",
      "Thinking Zn, Cd, Hg are true transition elements — they have filled d¹⁰ configurations in both ground and common +2 states.",
    ],
    quickFacts: [
      "Liquid non-metal at room temperature: Bromine (Br₂); liquid metal: Mercury (Hg); low-melting metals: Cs (28.5°C), Ga (29.8°C).",
      "Diagonal pairs: Li–Mg (form nitrides, carbonates decompose on heating), Be–Al (amphoteric oxides, covalent chlorides), B–Si.",
      "IUPAC systematic naming for Z > 100: nil=0, un=1, bi=2, tri=3, quad=4, pent=5, hex=6, sept=7, oct=8, enn=9 + -ium.",
      "Most metallic naturally occurring element: Cesium (Cs) / Francium (radioactive).",
    ],
  },
  {
    id: "hydrogen-s-block-alkali",
    name: "Hydrogen, Water & s-Block Elements (Alkali & Alkaline Earth)",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "H₂ isotopes, H₂O₂, hardness of water, Na/K/Ca/Mg anomalies, Solvay process & Plaster of Paris",
    image: "/images/chemistry/hydrogen-s-block-alkali.svg",
    heroFormula: "N(H₂O₂) = Vol/5.6  |  CaSO₄·2H₂O → CaSO₄·½H₂O  |  Na₂CO₃ (Solvay)",
    whatIsIt:
      "Covers the dual alkali/halogen behavior of Hydrogen, hydrogen peroxide (H₂O₂) redox & volume strength, water hardness, and the chemistry of reactive Group 1 (Li–Cs) and Group 2 (Be–Ba) s-block metals.",
    whereApplied:
      "Applies to industrial NaOH (Castner-Kellner), Na₂CO₃ (Solvay), Portland cement, lime/gypsum/Plaster of Paris, and chlorophyll/biological ion pumps.",
    purpose:
      "To understand hydrides, peroxide strength, flame colors, hydration vs lattice energy solubility trends, and s-block industrial compounds.",
    keyMetrics: [
      { label: "H₂ Isotopes", value: "Protium (¹H), Deuterium (²H), Tritium (³H, β⁻)" },
      { label: "10 Volume H₂O₂ Strength", value: "~3.035% w/v (≈ 0.89 M = 1.79 N)" },
      { label: "1 Volume H₂O₂ Formula", value: "Normality N = Volume / 5.6  |  M = Vol / 11.2" },
      { label: "Aqueous Hydration Order", value: "Li⁺ > Na⁺ > K⁺ > Rb⁺ > Cs⁺ (Ionic mobility opposite!)" },
      { label: "Plaster of Paris Formula", value: "CaSO₄ · ½H₂O (from Gypsum CaSO₄ · 2H₂O at 120°C)" },
      { label: "Down's Cell Cathode/Product", value: "Molten NaCl (+ CaCl₂) → Na metal + Cl₂" },
    ],
    howItWorks: [
      "Hydrogen & Hydrides: Small H⁺ polarizes anions; forms ionic hydrides (NaH, CaH₂ — hydrolith), covalent hydrides (CH₄, NH₃, H₂O), and metallic/interstitial non-stoichiometric hydrides (PdH_x).",
      "Water Hardness Removal: Temporary hardness (Mg/Ca bicarbonates) removes by boiling or Clark's lime Ca(OH)₂; Permanent hardness (Cl⁻/SO₄²⁻ of Ca/Mg) removes by Na₂CO₃, Calgon, or ion-exchange zeolite/resins.",
      "H₂O₂ Structure & Redox: Open-book non-planar structure (dihedral angle ~111.5° gas, 90.2° solid); acts as BOTH oxidizing agent (acidic Fe²⁺→Fe³⁺, PbS→PbSO₄) and reducing agent (KMnO₄→Mn²⁺, Ag₂O→Ag + O₂).",
      "s-Block Solubility & Hydration Balance: Solubility depends on (Hydration Energy − Lattice Energy); LiF is insoluble due to huge lattice energy, while CsI is insoluble due to low hydration. BeSO₄ & MgSO₄ are soluble, BaSO₄ is insoluble.",
      "Anomalous Lithium & Beryllium: Li forms monoxide Li₂O and Li₃N (while Na→Na₂O₂ peroxide, K/Rb/Cs→MO₂ paramagnetic superoxides!); Be is covalent, resists acid passivation, and forms amphoteric Be(OH)₂.",
    ],
    types: [
      {
        name: "Alkali Metal Oxides (Normal, Peroxide, Superoxide)",
        formula: "4Li + O₂ → 2Li₂O  |  2Na + O₂ → Na₂O₂  |  K + O₂ → KO₂ (Paramagnetic)",
        description:
          "4Li + O₂ → 2Li₂O (monoxide); 2Na + O₂ → Na₂O₂ (peroxide, diamagnetic); K/Rb/Cs + O₂ → KO₂ (superoxide, paramagnetic O₂⁻ with 1 unpaired e⁻, used in space/submarine masks!).",
      },
      {
        name: "Solvay Ammonia-Soda Process (Na₂CO₃)",
        formula: "NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl  →(Δ)  Na₂CO₃",
        description:
          "Brine + NH₃ + CO₂ precipitates NaHCO₃, calcined to Na₂CO₃; NH₃ is recovered via Ca(OH)₂. CANNOT make K₂CO₃ because KHCO₃ is too soluble!",
      },
      {
        name: "Sulfate & Hydroxide Solubility Trends (Group 2)",
        formula: "M(OH)₂: Be < Mg < Ca < Ba  |  MSO₄: Be > Mg > Ca > Ba",
        description:
          "Hydroxides solubility INCREASES down the group; Sulfates & Carbonates solubility DECREASES down the group (BaSO₄ insoluble in water & HCl).",
      },
      {
        name: "Flame Coloration Signatures",
        formula: "Li: Crimson | Na: Yellow | K: Lilac | Ca: Brick-red | Ba: Apple-green",
        description:
          "Li (Crimson red), Na (Golden yellow), K (Lilac/Violet), Ca (Brick red), Sr (Crimson), Ba (Apple green). Be & Mg give NO flame color (high IE!).",
      },
    ],
    overview:
      "s-Block elements are powerful reducing agents whose reactions and compound solubilities turn on hydration energy, lattice energy, and Period-2 small-cation anomalies (Li and Be).",
    keyPrinciples: [
      "Alkali metals dissolve in liquid NH₃ to give deep blue, paramagnetic, conducting solutions due to ammoniated electrons [e(NH₃)_y]⁻; concentrated (>3 M) turns bronze and diamagnetic.",
      "Thermal stability of Group 1 & 2 carbonates/nitrates increases down the group as cation polarizing power drops (Li₂CO₃ decomposes to Li₂O + CO₂; Na₂CO₃ does not!).",
      "Castner-Kellner mercury cathode cell manufactures pure NaOH, Cl₂, and H₂ from brine.",
      "Liquid sodium-potassium alloy (NaK) serves as fast-breeder nuclear reactor coolant.",
    ],
    concepts: [
      {
        name: "H₂O₂ Volume Strength Calculations",
        formula: "2H₂O₂ → 2H₂O + O₂ (22.4 L at STP)  |  M = V/11.2  |  N = V/5.6  |  g/L = 3.035 × V / 10",
        explanation:
          "10-volume H₂O₂ means 1 L of solution decomposes to liberate 10 L of O₂ gas at STP; corresponds to ~3% w/v.",
        examNote:
          "H₂O₂ restores darkened old lead paintings (PbS black → PbSO₄ white) and is stored in dark wax-lined bottles with urea stabilizer.",
      },
      {
        name: "Thermal Decomposition of Nitrates",
        formula: "4LiNO₃ → 2Li₂O + 4NO₂ + O₂  |  2MNO₃ (Na–Cs) → 2MNO₂ + O₂  |  2Ca(NO₃)₂ → 2CaO + 4NO₂ + O₂",
        explanation:
          "LiNO₃ behaves diagonally like Mg(NO₃)₂/Ca(NO₃)₂ by giving brown NO₂ + O₂, whereas NaNO₃–CsNO₃ yield only nitrite + O₂ at moderate heat.",
      },
      {
        name: "Gypsum, Plaster of Paris & Dead-Burnt Plaster",
        formula: "CaSO₄·2H₂O —(120°C)→ CaSO₄·½H₂O (PoP) —(>200°C)→ Anhydrous CaSO₄ (Dead-burnt)",
        explanation:
          "Mixing Plaster of Paris with water exothermically rehydrates to interlocking monoclinic gypsum crystals within 10–15 minutes.",
      },
      {
        name: "Liquid Ammonia Metal Solutions",
        formula: "M + (x+y)NH₃ → [M(NH₃)_x]⁺ + [e(NH₃)_y]⁻ (Blue, Paramagnetic)",
        explanation:
          "Traces of Fe³⁺ impurities catalyze slow conversion to amide (MNH₂) + ½H₂.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "N = Vol/5.6;  2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂;  4KO₂ + 2CO₂ → 2K₂CO₃ + 3O₂;  CaOCl₂ = bleaching powder",
      unitsAndConditions:
        "Water hardness expressed in ppm of CaCO₃ equivalents (1 ppm = 1 mg CaCO₃ per L); PoP calcination strictly at 120°C (393 K).",
      laboratoryAndIndustrialApplications:
        "NaOH soap/paper production, Solvay glass-making soda ash, surgical casts (PoP), CaCl₂ desiccant, and lithium-ion batteries.",
    },
    mechanismAndConditionNotes:
      "Portland cement main composition: CaO (50–60%), SiO₂ (20–25%), Al₂O₃ (5–10%), MgO (2–3%), Fe₂O₃ (1–2%), SO₃ (1–2%) + 2–3% Gypsum added AFTER clinkering strictly to slow down flash setting!",
    commonMistakes: [
      "Thinking Li⁺ has the highest electrical conductivity in water — Li⁺ is most heavily hydrated, giving it the LARGEST hydrated radius and LOWEST ionic mobility!",
      "Saying K₂CO₃ can be prepared by the Solvay process — KHCO₃ is too water-soluble to precipitate.",
      "Thinking Be and Mg give flame colors — their valence electrons are too tightly held to be excited by a Bunsen flame.",
      "Adding gypsum to cement to speed up setting — gypsum RETARDS setting so concrete remains workable!",
    ],
    quickFacts: [
      "BeCl₂ is polymeric chain in solid state, dimer in vapor phase, and linear monomer above 1200 K.",
      "KO₂ absorbs CO₂ AND releases O₂ simultaneously, making it essential in space capsules and submarines.",
      "Quicklime is CaO; Slaked lime is Ca(OH)₂; Soda lime is NaOH + CaO; Milk of magnesia is Mg(OH)₂ suspension.",
      "Heavy water (D₂O) is used as both moderator and coolant in nuclear reactors.",
    ],
  },
  {
    id: "p-block-halogens-nonmetals",
    name: "p-Block Non-Metals: Nitrogen, Sulfur, Carbon & Halogens",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Haber NH₃, Ostwald HNO₃, Contact H₂SO₄, oxoacids, CO/CO₂, allotropes & halogen reactivity",
    image: "/images/chemistry/p-block-halogens-nonmetals.svg",
    heroFormula: "N₂+3H₂⇌2NH₃  |  H₂S₂O₇ (Oleum)  |  CaOCl₂  |  Aqua Regia = 3HCl : 1HNO₃",
    whatIsIt:
      "Covers the industrial syntheses, redox chemistry, oxoacids, allotropes, and anomalous behavior of Groups 14 (C, Si), 15 (N, P), 16 (O, S), 17 (Halogens F, Cl, Br, I), and 18 (Noble gases).",
    whereApplied:
      "Applies to industrial ammonia, nitric acid, sulfuric acid manufacture, chlorination, bleaching powder, silicones, and analytical gas tests.",
    purpose:
      "To master reagent reactions of NH₃, HNO₃ (concentrated vs dilute), H₂SO₄, H₂S, SO₂, and halogen oxoacids/interhalogens.",
    keyMetrics: [
      { label: "Haber Process Catalyst", value: "Fe + Mo (promoter), 450°C, 200 atm" },
      { label: "Ostwald Process Catalyst", value: "Pt-Rh gauze, 800°C (NH₃ → NO → HNO₃)" },
      { label: "Contact Process Catalyst", value: "V₂O₅, 450°C, 2 atm (SO₂ → SO₃ → Oleum)" },
      { label: "Halogen Bond Energy Order", value: "Cl₂ > Br₂ > F₂ > I₂ (F₂ anomaly: lp–lp repulsion)" },
      { label: "Hydrogen Halide Acid Order", value: "HI > HBr > HCl > HF (HF is weak acid in water)" },
      { label: "Noble Gas First Compound", value: "Xe⁺[PtF₆]⁻ (Neil Bartlett, 1962)" },
    ],
    howItWorks: [
      "Carbon & Silicon Allotropes: Diamond (sp³, 3D tetrahedral, insulator, hardest) vs Graphite (sp², hexagonal sheets, delocalized π e⁻ conductor, lubricant) vs Fullerenes (C₆₀ soccer ball). Water gas = CO + H₂; Producer gas = CO + N₂.",
      "Nitrogen & Nitric Acid: N₂ triple bond (945 kJ/mol) is chemically inert; Ostwald oxidizes NH₃ to NO → NO₂ → HNO₃. Conc. HNO₃ yields NO₂ even with Cu; dil. HNO₃ yields NO with Cu, N₂O with Zn/Fe, and NH₄NO₃ with very dilute HNO₃ + Zn!",
      "Sulfur & Contact Process: Rhombic (α-S, stable <95.6°C) ↔ Monoclinic (β-S, >95.6°C) transition temperature 369 K. SO₂ acts as both oxidizer (with H₂S → S) and temporary bleacher (reduction, reversible in air, unlike Cl₂ permanent oxidation).",
      "Halogens & Bleaching Powder: Oxidizing power F₂ > Cl₂ > Br₂ > I₂; Cl₂ + cold dil. NaOH → NaCl + NaClO, whereas Cl₂ + hot conc. NaOH → NaCl + NaClO₃ (disproportionation).",
      "Hydrogen Halides Preparation: Conc. H₂SO₄ prepares HCl cleanly from NaCl, but CANNOT prepare HBr or HI because H₂SO₄ oxidizes HBr → Br₂ and HI → I₂ (use H₃PO₄ instead!).",
    ],
    types: [
      {
        name: "Nitric Acid Metal Reactions (Conc. vs. Dilute)",
        formula: "Cu + 4HNO₃(conc) → Cu(NO₃)₂ + 2NO₂ + 2H₂O  |  3Cu + 8HNO₃(dil) → ... + 2NO",
        description:
          "Conc. HNO₃ gives NO₂; dil. HNO₃ gives NO with Cu, N₂O with Zn/Fe, and NH₄NO₃ with very dil. HNO₃ + Zn. Fe, Cr, Al become PASSIVE in cold conc. HNO₃!",
      },
      {
        name: "Halogen Oxoacid Strength & Stability",
        formula: "Acid Strength: HOCl (+1) < HClO₂ (+3) < HClO₃ (+5) < HClO₄ (+7)",
        description:
          "Acidic strength & thermal stability increase with Cl oxidation state (HClO₄ is the strongest mineral acid); oxidizing power follows the REVERSE order!",
      },
      {
        name: "Interhalogen Compounds (XX', XX'₃, XX'₅, XX'₇)",
        formula: "ClF₃ (sp³d, T-shape)  |  BrF₅ (sp³d², sq. pyr.)  |  IF₇ (sp³d³, pent. bipy.)",
        description:
          "Formed between two halogens (X = larger/less EN, X' = smaller/more EN). More reactive than X₂ (except F₂) due to weaker polar X–X' bonds.",
      },
      {
        name: "Phosphorus Allotropes (White vs. Red)",
        formula: "P₄ (white, 60° angle) + 3NaOH + 3H₂O → PH₃↑ + 3NaH₂PO₂",
        description:
          "White P₄ (tetrahedral strained 60° angle, garlic odor, glows in dark, kept under water) vs Red P (polymeric, non-poisonous, matchbox strike surface).",
      },
    ],
    overview:
      "p-Block non-metals span major chemical industries (NH₃, HNO₃, H₂SO₄, Cl₂) and test crisp mastery of oxidation-state-dependent redox products and Period-2 anomalies.",
    keyPrinciples: [
      "Aqua regia = 3 parts conc. HCl + 1 part conc. HNO₃; dissolves Au and Pt by forming soluble [AuCl₄]⁻ and [PtCl₆]²⁻ complexes via nascent NOCl and Cl.",
      "SO₂ bleaches temporarily by reduction; Cl₂ and O₃ bleach permanently by oxidation.",
      "Oleum (H₂S₂O₇, fuming sulfuric acid) is obtained by absorbing SO₃ in 98% H₂SO₄ (direct absorption in water creates hazardous acid mist).",
      "Brown Ring Test for Nitrate (NO₃⁻): FeSO₄ + NO₃⁻ + conc. H₂SO₄ forms brown nitroso-ferrous sulfate complex [Fe(H₂O)₅NO]SO₄ at the junction.",
    ],
    concepts: [
      {
        name: "Ammonia Reactions & Nessler's Reagent",
        formula: "NH₃ + Cu²⁺ → [Cu(NH₃)₄]²⁺ (Deep blue)  |  K₂[HgI₄] + KOH + NH₄⁺ → Brown ppt (Iodide of Millon's base)",
        explanation:
          "Drying of NH₃ MUST use quicklime (CaO), NEVER conc. H₂SO₄, P₄O₁₀, or anhydrous CaCl₂ (which reacts to form CaCl₂·8NH₃!).",
        examNote:
          "Drying agent exam favorite: CaO dries NH₃; conc. H₂SO₄ dries HCl/SO₂/Cl₂.",
      },
      {
        name: "Sulfuric Acid: Dehydrating vs. Oxidizing Agent",
        formula: "C₁₂H₂₂O₁₁ + H₂SO₄ → 12C + 11H₂O (charring)  |  Cu + 2H₂SO₄(conc) → CuSO₄ + SO₂ + 2H₂O",
        explanation:
          "Cold dilute H₂SO₄ acts as acid; hot concentrated H₂SO₄ acts as strong oxidizer and dehydrator.",
      },
      {
        name: "Bleaching Powder Composition & Action",
        formula: "Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O  [Mixed salt: Ca(OCl)Cl, Cl states +1 and −1]",
        explanation:
          "Available chlorine is liberated upon acidification with dilute acid.",
      },
      {
        name: "Xenon Fluorides & Hydrolysis",
        formula: "XeF₂ (linear, sp³d)  |  XeF₄ (square planar, sp³d²)  |  XeF₆ (distorted octahedral, sp³d³)",
        explanation:
          "Partial hydrolysis of XeF₆ gives XeOF₄ and XeO₂F₂; complete hydrolysis yields explosive XeO₃.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "N₂+3H₂⇌2NH₃;  2SO₂+O₂⇌2SO₃;  Cl₂+2NaOH(cold)→NaCl+NaClO+H₂O;  3Cl₂+6NaOH(hot)→5NaCl+NaClO₃+3H₂O",
      unitsAndConditions:
        "H₂SO₄ absorption in 98% H₂SO₄ at Contact plant; Phosphorus kept under cold water while Alkali metals (Na/K) kept under kerosene.",
      laboratoryAndIndustrialApplications:
        "Urea/NPK fertilizers, explosives (TNT/nitroglycerin via nitration), PVC & water chlorination, dry ice CO₂ refrigeration, and glass etching by HF.",
    },
    mechanismAndConditionNotes:
      "Glass etching reaction: SiO₂ + 4HF → SiF₄ + 2H₂O (followed by 2HF + SiF₄ → H₂SiF₆), which is why HF is stored in plastic/waxed bottles instead of glass!",
    commonMistakes: [
      "Drying NH₃ gas with CaCl₂ or H₂SO₄ — both chemically react with NH₃; only CaO (quicklime) works.",
      "Writing HBr or HI preparation from NaBr/NaI + conc. H₂SO₄ — conc. H₂SO₄ oxidizes them to Br₂/I₂; use H₃PO₄ instead.",
      "Assuming F₂ forms oxoacids like HClO₄ — fluorine only forms unstable HOF (+1 oxidation state, F is always −1 in water actually!).",
      "Forgetting that Al and Fe become passive in cold conc. HNO₃.",
    ],
    quickFacts: [
      "Aqua regia dissolves gold & platinum: 3 HCl : 1 HNO₃ by volume.",
      "H₂S is a reducing agent ONLY (S is at minimum −2); SO₂ is both reducing & oxidizing (+4); H₂SO₄ is oxidizing ONLY (+6).",
      "Bond dissociation energy of Cl₂ (242 kJ/mol) > Br₂ (193) > F₂ (158) > I₂ (151).",
      "Only NH₃ among Group-15 hydrides shows strong H-bonding, explaining its anomalously high boiling point compared to PH₃.",
    ],
  },
  {
    id: "metallurgy-extraction-metals",
    name: "Principles of Metallurgy & Extraction of Fe, Cu, Zn, Al",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "Froth flotation, roasting/calcination, Ellingham diagrams, Blast furnace, Cu matte & Hall-Héroult Al",
    image: "/images/chemistry/metallurgy-extraction-metals.svg",
    heroFormula: "Fe₂O₃+3CO→2Fe+3CO₂  |  2Cu₂O+Cu₂S→6Cu+SO₂  |  CaO+SiO₂→CaSiO₃",
    whatIsIt:
      "Metallurgy encompasses ore concentration, conversion to oxide (calcination/roasting), reduction to crude metal (smelting, thermite, electrolytic, self-reduction), and ultra-purification refining.",
    whereApplied:
      "Applies to commercial extraction of Iron (Hematite), Copper (Chalcopyrite), Zinc (Zinc blende/Calamine), Aluminium (Bauxite), and Silver/Gold (MacArthur-Forrest cyanide).",
    purpose:
      "To select the thermodynamically optimal extraction sequence, flux, slag reaction, and refining method for each ore.",
    keyMetrics: [
      { label: "Hematite / Magnetite Ores", value: "Fe₂O₃ (Hematite), Fe₃O₄ (Magnetite)" },
      { label: "Copper Pyrites / Malachite", value: "CuFeS₂ / CuCO₃·Cu(OH)₂" },
      { label: "Zinc Blende / Calamine", value: "ZnS / ZnCO₃" },
      { label: "Bauxite Purification", value: "Baeyer's (NaOH) → Al₂O₃·2H₂O" },
      { label: "Pig Iron Carbon Content", value: "~4% C (Wrought iron <0.25% C, purest!)" },
      { label: "Blister Copper Purity", value: "~98% Cu (blisters from escaping SO₂)" },
    ],
    howItWorks: [
      "Ore Concentration (Dressing): Gravity washing (heavy oxides like cassiterite), Magnetic separation (wolframite from SnO₂), Froth Flotation (sulfide ores ZnS, CuFeS₂, PbS using pine oil + xanthate collectors), or Leaching (bauxite in NaOH; Ag/Au in NaCN).",
      "Calcination vs. Roasting: Calcination heats carbonate/hydroxide ores in ABSENCE of air (ZnCO₃ → ZnO + CO₂); Roasting heats sulfide ores in EXCESS air (2ZnS + 3O₂ → 2ZnO + 2SO₂).",
      "Slag Formation (Flux + Gangue): Acidic silica gangue (SiO₂) removed by basic flux (CaO → CaSiO₃); basic gangue (FeO in Cu smelting) removed by acidic flux (SiO₂ → FeSiO₃).",
      "Reduction & Ellingham Thermodynamics: A metal oxide reduces when total ΔG° < 0 (carbon/CO line lies below metal oxide line in ΔG° vs T plot); reactive Al/Na/Mg use Hall-Héroult molten electrolysis.",
      "Refining to High Purity: Electrorefining (Cu, Zn, Ag, Au), Distillation (low-bp Zn, Cd, Hg), Liquation (low-mp Sn, Pb, Bi), Zone Refining (ultrapure Si/Ge semiconductors), and Vapor-Phase (Mond Ni(CO)₄; van Arkel Ti/Zr iodide).",
    ],
    types: [
      {
        name: "Iron Blast Furnace Zones (Hematite Fe₂O₃)",
        formula: "Fe₂O₃ + 3CO → 2Fe + 3CO₂  |  CaCO₃ → CaO + CO₂  |  CaO + SiO₂ → CaSiO₃",
        description:
          "Top (500–800 K): CO reduces Fe₂O₃ → Fe₃O₄ → FeO. Middle (1123 K): CaO + SiO₂ → CaSiO₃ slag. Bottom (~1500 K): FeO + C → Fe + CO. Molten pig iron → wrought iron (purest).",
      },
      {
        name: "Copper Extraction (CuFeS₂ → Blister Cu)",
        formula: "Matte: Cu₂S (+ FeS)  |  Self-Reduction: 2Cu₂O + Cu₂S → 6Cu + SO₂↑",
        description:
          "Concentrated by froth flotation → roasted → smelted with SiO₂ to remove FeO as FeSiO₃ slag, leaving Copper Matte → Bessemer converter self-reduction to 98% blister Cu.",
      },
      {
        name: "Zinc Extraction (Belgian Vertical Retort)",
        formula: "2ZnS + 3O₂ → 2ZnO + 2SO₂  |  ZnO + C —(1400°C)→ Zn(g) + CO",
        description:
          "ZnS roasted to ZnO (avoiding ZnSO₄ above 800°C), reduced with coke at ~1400°C (Zn + CO → Zn vapor distilled off and rapidly condensed) or electrowinning from ZnSO₄.",
      },
      {
        name: "Aluminium (Baeyer + Hall-Héroult)",
        formula: "Al₂O₃ + Na₃AlF₆ (Cryolite) + CaF₂  |  2Al₂O₃ + 3C → 4Al + 3CO₂",
        description:
          "Red bauxite (Al₂O₃·2H₂O) leached with hot NaOH (Fe₂O₃/TiO₂ remain insoluble). Electrolyzed at ~950°C in molten Cryolite (Na₃AlF₆) + Fluorspar (CaF₂).",
      },
    ],
    overview:
      "Metallurgy turns crude mineral ores into pure metals using surface-chemistry flotation, high-temperature Ellingham thermodynamics, acidic/basic slag chemistry, and electrochemical refining.",
    keyPrinciples: [
      "Ellingham Diagram slope of C + O₂ → CO₂ is nearly zero; 2C + O₂ → 2CO slopes DOWNWARD (ΔS > 0), making CO an unmatched high-temperature universal reducing agent above ~983 K.",
      "Depressant NaCN in froth flotation selectively prevents ZnS from floating while allowing PbS (galena) to float cleanly.",
      "Self-reduction works for Cu, Pb, and Hg sulfide ores (2Cu₂O + Cu₂S → 6Cu + SO₂).",
      "In Hall-Héroult process, graphite anodes burn away slowly to CO/CO₂ and require periodic replacement.",
    ],
    concepts: [
      {
        name: "Acidic vs. Basic Flux Chemistry",
        formula: "SiO₂ (acidic gangue) + CaO (basic flux) → CaSiO₃ (slag)  |  FeO + SiO₂ → FeSiO₃",
        explanation:
          "Slag is lighter and immiscible with molten metal, floating on top to protect molten metal from re-oxidation.",
        examNote:
          "In copper extraction, FeS oxidizes to FeO, which is removed as ferrous silicate slag (FeSiO₃).",
      },
      {
        name: "Mond Process (Ni) & van Arkel Process (Zr/Ti)",
        formula: "Ni + 4CO —(330 K)→ Ni(CO)₄ —(450 K)→ Ni + 4CO  |  Ti + 2I₂ → TiI₄ —(1700 K, W)→ Ti + 2I₂",
        explanation:
          "Volatile metal compound forms at low temperature and decomposes thermally on hot filament/chamber into ultra-pure metal.",
      },
      {
        name: "Cyanide Leaching (MacArthur-Forrest Au/Ag)",
        formula: "4Ag + 8NaCN + 2H₂O + O₂ → 4Na[Ag(CN)₂] + 4NaOH;  then Zn dust displaces Ag",
        explanation:
          "O₂ oxidizes noble metal into a soluble dicyano complex, precipitated later by more electropositive Zinc dust.",
      },
      {
        name: "Steel Heat Treatment & Alloys",
        formula: "Brass (Cu+Zn) | Bronze (Cu+Sn) | German Silver (Cu+Zn+Ni, 0% Ag!) | Solder (Pb+Sn) | Stainless Steel (Fe+Cr+Ni)",
        explanation:
          "Quenching hardens steel (martensite); annealing softens it; tempering relieves brittleness.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "Fe₂O₃+3CO→2Fe+3CO₂;  2Cu₂S+3O₂→2Cu₂O+2SO₂;  Cu₂S+2Cu₂O→6Cu+SO₂;  2Al₂O₃+3C→4Al+3CO₂",
      unitsAndConditions:
        "Hall-Héroult bath operates at ~950°C (1223 K); Pig iron taps at ~1500°C; Electrolytic Cu refining uses impure Cu anode, pure Cu cathode, and acidified CuSO₄.",
      laboratoryAndIndustrialApplications:
        "Structural steel & railway rails (thermite welding Fe₂O₃ + 2Al → 2Fe + Al₂O₃), electrical Cu wiring, Zn galvanization, and aerospace Al alloys.",
    },
    mechanismAndConditionNotes:
      "In copper electrorefining, more electropositive impurities (Fe, Zn, Ni) dissolve as ions into the bath, whereas less reactive noble metals (Ag, Au, Pt) drop unmodified beneath the anode as valuable 'Anode Mud'.",
    commonMistakes: [
      "Thinking German Silver contains Silver (Ag) — it contains Cu (60%), Zn (20%), Ni (20%) and ZERO silver!",
      "Confusing Calcination (absence of air, for carbonates/hydrates) with Roasting (excess air, for sulfides).",
      "Forgetting Copper Matte composition: Cu₂S + small FeS (NOT Cu₂O!).",
      "Thinking Cryolite acts as an oxidizing agent in Al extraction — Na₃AlF₆ lowers melting point and increases electrical conductivity.",
    ],
    quickFacts: [
      "Wrought iron is the purest commercial form of iron (~0.1–0.25% C); Pig iron is the most impure (~4% C).",
      "Pine oil acts as frother and potassium ethyl xanthate acts as collector in froth flotation.",
      "Zone refining exploits higher solubility of impurities in the melt than in the solid crystal (for Si, Ge, Ga).",
      "Chromite is FeCr₂O₄; Galena is PbS; Cinnabar is HgS; Argentite is Ag₂S.",
    ],
  },
  {
    id: "transition-coordination-chemistry",
    name: "d-Block Transition Elements & Coordination Compounds",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "3d series chemistry, KMnO₄, K₂Cr₂O₇, Cu/Fe/Zn/Hg salts, Werner theory, IUPAC, CFT & isomerism",
    image: CHEMISTRY_IMAGES.coordinationAtlas,
    heroFormula: "μ = √(n(n+2)) BM  |  Δ_t = 4/9 Δ_o  |  EAN = Z − OS + 2·CN",
    whatIsIt:
      "Explores d-block transition metals (variable oxidation states, colored paramagnetic ions, catalytic activity, alloys, heavy metal compounds) alongside Werner's coordination theory, IUPAC ligand nomenclature, VBT/CFT splitting, and isomerism.",
    whereApplied:
      "Applies to biological metalloproteins (hemoglobin Fe²⁺, chlorophyll Mg²⁺, vitamin B₁₂ Co), cis-platin cancer therapy, KMnO₄/K₂Cr₂O₇ oxidants, and qualitative Cu/Fe/Zn/Hg compounds.",
    purpose:
      "To predict magnetic moments, d-orbital splitting (Δ_o), IUPAC coordination formulas, stereoisomers, and heavy metal redox/precipitation tests.",
    keyMetrics: [
      { label: "Spin-Only Magnetic Moment", value: "μ = √(n(n + 2)) BM  (n = unpaired e⁻)" },
      { label: "Octahedral vs Tetrahedral Split", value: "Δ_t = (4/9) Δ_o  (always high spin!)" },
      { label: "Spectrochemical Field Order", value: "I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO" },
      { label: "Calomel vs. Corrosive Sublimate", value: "Hg₂Cl₂ (insoluble) vs. HgCl₂ (poisonous)" },
      { label: "Blue Vitriol & Green Vitriol", value: "CuSO₄·5H₂O (blue) & FeSO₄·7H₂O (green)" },
      { label: "White Vitriol & Philosopher's Wool", value: "ZnSO₄·7H₂O & ZnO (yellow hot, white cold)" },
    ],
    howItWorks: [
      "Transition Metal Characteristics: Incomplete (n−1)d orbitals allow variable oxidation states, colored d–d transitions, interstitial carbides/hydrides, and heterogeneous catalysis (Fe, V₂O₅, Ni, Pt).",
      "Werner's Primary vs. Secondary Valency: Primary valency = ionizable oxidation state; Secondary valency = non-ionizable coordination number (CN 4 tetrahedral/square planar, CN 6 octahedral).",
      "Valence Bond & Crystal Field Theory: Strong-field ligands (CN⁻, CO, en, NH₃ with Co³⁺) force electron pairing (low-spin inner orbital d²sp³); weak-field ligands (F⁻, Cl⁻, H₂O) preserve high-spin outer sp³d² complexes.",
      "Octahedral CFT Splitting: Degenerate d-orbitals split into lower triply degenerate t₂g (dxy, dxz, dyz, −0.4 Δ_o) and higher doubly degenerate e_g (dx²−y², dz², +0.6 Δ_o).",
      "Isomerism in Complexes: Structural (Ionization, Hydrate, Linkage e.g. NO₂⁻/SCN⁻, Coordination) and Stereoisomerism (Geometrical cis/trans in Ma₂b₂ & Ma₄b₂; fac/mer in Ma₃b₃; Optical in [Co(en)₃]³⁺, cis-[Co(en)₂Cl₂]⁺).",
    ],
    types: [
      {
        name: "Dichromate–Chromate pH Equilibrium",
        formula: "Cr₂O₇²⁻(orange) + 2OH⁻ ⇌ 2CrO₄²⁻(yellow) + H₂O",
        description:
          "Orange dichromate shifts to yellow chromate in base and back in acid. Chromyl chloride test (red CrO₂Cl₂ vapors) detects Cl⁻ salts selectively!",
      },
      {
        name: "Heavy Metal Compounds (NEB Class 12)",
        formula: "[Cu(H₂O)₄]SO₄·H₂O  |  FeSO₄·7H₂O  |  K₂[HgI₄]  |  AgNO₃",
        description:
          "CuSO₄·5H₂O (4 H₂O coordinated + 1 H-bonded); Cu²⁺ + 4I⁻ → Cu₂I₂↓ + I₂. FeSO₄·7H₂O (green vitriol); Nessler's K₂[HgI₄]. AgNO₃ (Lunar caustic, light-sensitive).",
      },
      {
        name: "Geometrical & Optical Isomerism",
        formula: "cis-[Pt(NH₃)₂Cl₂] (Cisplatin)  |  cis-[Co(en)₂Cl₂]⁺ (Optical d/l)",
        description:
          "Tetrahedral [Ma₂b₂] shows NO cis-trans! Square planar [Pt(NH₃)₂Cl₂] gives cis-platin (anticancer). Octahedral trans-[Co(en)₂Cl₂]⁺ is optically INACTIVE; cis-form is optically ACTIVE.",
      },
      {
        name: "Synergic Bonding in Metal Carbonyls",
        formula: "Ni(CO)₄ (sp³, tetrahedral, 0 unpaired e⁻)  |  Fe(CO)₅ (dsp³, TBP)",
        description:
          "CO donates σ lone pair to metal AND accepts metal d-electrons into empty π* MO, strengthening M–C bond while slightly weakening C≡O bond.",
      },
    ],
    overview:
      "Transition and coordination chemistry unite d-orbital electronic structure with ligand-field splitting, predicting complex colors, magnetism, stereochemistry, and key NEB heavy-metal reactions.",
    keyPrinciples: [
      "Only d¹ to d⁹ ions exhibit d–d colors; d⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Cu⁺, Zn²⁺, Ag⁺) ions are colorless (exception: MnO₄⁻ purple and Cr₂O₇²⁻ orange owe intense color to Ligand-to-Metal Charge Transfer, LMCT!).",
      "Chelating polydentate ligands (en, EDTA⁴⁻, dmg⁻) dramatically stabilize complexes (Chelate Effect).",
      "IUPAC naming order: Cation before anion; inside coordination sphere, ligands listed alphabetically (prefixes di/tri ignored) followed by central metal (-ate if anionic complex) + Roman oxidation state.",
      "EAN Rule (Effective Atomic Number) = Z − Oxidation State + 2×(Coordination Number); e.g., [Fe(CN)₆]⁴⁻ = 26 − 2 + 12 = 36 (Kr).",
    ],
    concepts: [
      {
        name: "KMnO₄ Oxidizing Reactions by Medium",
        formula: "Acidic (n=5): MnO₄⁻ → Mn²⁺  |  Neutral/Weak Base (n=3): MnO₄⁻ → MnO₂  |  Conc. KOH (n=1): MnO₄²⁻",
        explanation:
          "Acidic KMnO₄ oxidizes Fe²⁺→Fe³⁺, C₂O₄²⁻→CO₂, I⁻→I₂, SO₃²⁻→SO₄²⁻; Neutral KMnO₄ oxidizes I⁻→IO₃⁻ (iodate!).",
        examNote:
          "Notice I⁻ gives I₂ in acidic KMnO₄, but IO₃⁻ in neutral/faintly alkaline KMnO₄!",
      },
      {
        name: "CFSE (Crystal Field Stabilization Energy)",
        formula: "CFSE_oct = (−0.4 n_{t2g} + 0.6 n_{eg}) Δ_o + m P",
        explanation:
          "High-spin vs low-spin occurs in d⁴, d⁵, d⁶, d⁷ octahedral complexes depending on whether Δ_o > P (pairing energy).",
      },
      {
        name: "3d Ion Unpaired Electrons & Magnetic Moment",
        formula: "n=1 (1.73 BM), n=2 (2.83 BM), n=3 (3.87 BM), n=4 (4.90 BM), n=5 (5.92 BM)",
        explanation:
          "Mn²⁺ (3d⁵) and Fe³⁺ (3d⁵) have maximum unpaired electrons (n=5, μ = 5.92 BM) in weak fields.",
      },
      {
        name: "Cu²⁺ vs Fe³⁺ / Fe²⁺ Classic Tests",
        formula: "Cu²⁺ + K₄[Fe(CN)₆] → Chocolate brown ppt Cu₂[Fe(CN)₆]  |  Fe³⁺ + K₄[Fe(CN)₆] → Prussian Blue",
        explanation:
          "KSCN gives blood-red [Fe(SCN)(H₂O)₅]²⁺ specifically with Fe³⁺ (not Fe²⁺).",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "μ = √(n(n+2)) BM;  Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O;  2Cu²⁺ + 4I⁻ → Cu₂I₂↓ + I₂",
      unitsAndConditions:
        "Magnetic moment in Bohr Magnetons (BM); Δ_o in cm⁻¹ or kJ/mol. Mohr's salt = FeSO₄·(NH₄)₂SO₄·6H₂O (resists air oxidation better than FeSO₄).",
      laboratoryAndIndustrialApplications:
        "EDTA water hardness titration, cis-platin chemotherapy, Wilkinson's catalyst [RhCl(PPh₃)₃], photography fixing (AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂]), and electroplating.",
    },
    mechanismAndConditionNotes:
      "In Blue Vitriol (CuSO₄·5H₂O), four H₂O molecules coordinate squarely to Cu²⁺ and the 5th is H-bonded between sulfate and coordinated water: [Cu(H₂O)₄]SO₄·H₂O.",
    commonMistakes: [
      "Thinking tetrahedral complexes like [NiCl₄]²⁻ or [CoCl₄]²⁻ can be low-spin — Δ_t ≈ 4/9 Δ_o is always smaller than pairing energy P, so tetrahedral complexes are ALWAYS high-spin!",
      "Saying KMnO₄ is purple due to d–d transitions — Mn(VII) is d⁰! Color comes from Ligand-to-Metal Charge Transfer (LMCT).",
      "Predicting geometrical isomers for tetrahedral [Ma₂b₂] — all 4 positions are adjacent, so tetrahedral shows NO cis-trans isomerism.",
      "Writing [Ni(CO)₄] as paramagnetic — CO forces 4s² into 3d giving 3d¹⁰ (sp³, tetrahedral, diamagnetic!).",
    ],
    quickFacts: [
      "Prussian blue is Fe₄[Fe(CN)₆]₃; Turnbull's blue is identical in structure.",
      "Nessler's reagent K₂[HgI₄] in KOH tests NH₄⁺/NH₃ giving reddish-brown precipitate.",
      "Bordeaux mixture (fungicide) = CuSO₄ + Ca(OH)₂ suspension.",
      "[Pt(NH₃)₂Cl₂] cis-isomer is the anti-cancer drug cisplatin; trans-isomer is biologically inactive.",
    ],
  },
  {
    id: "qualitative-environmental-chemistry",
    name: "Qualitative Salt Analysis & Environmental Chemistry",
    domain: "Inorganic Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "Acid/basic radical groups, flame/borax tests, smog, acid rain, ozone depletion & green chemistry",
    image: "/images/chemistry/qualitative-environmental-chemistry.svg",
    heroFormula: "CF₂Cl₂ —(UV)→ Cl•  |  Cl• + O₃ → ClO• + O₂  |  [Fe(H₂O)₅NO]SO₄",
    whatIsIt:
      "Combines systematic wet-chemistry identification of cations (Groups 0–VI) and anions (dilute/conc. acid groups) with atmospheric, aquatic, and soil environmental chemistry plus sustainable green chemistry principles.",
    whereApplied:
      "Applies to NEB practical inorganic salt analysis (confirming Ag⁺, Pb²⁺, Cu²⁺, Fe³⁺, Al³⁺, Zn²⁺, Ba²⁺, NH₄⁺, CO₃²⁻, NO₃⁻, Cl⁻, SO₄²⁻) and pollution metrics (BOD, COD, pH, AQI).",
    purpose:
      "To identify unknown inorganic salts systematically via selective precipitation and understand environmental pollutant mechanisms.",
    keyMetrics: [
      { label: "Clean Rain vs. Acid Rain pH", value: "Normal ~5.6 (CO₂)  |  Acid Rain < 5.6 (SO₂, NO_x)" },
      { label: "Clean Water BOD Limit", value: "< 5 ppm  (Highly polluted ≥ 17 ppm)" },
      { label: "Dissolved Oxygen (Cold Water)", value: "~10 ppm (Fish die if DO < 4–6 ppm)" },
      { label: "Ozone Layer Altitude", value: "Stratosphere (15–35 km, peak ~25 km)" },
      { label: "1 CFC Cl Radical Destruction", value: "~100,000 O₃ molecules via catalytic chain" },
      { label: "Nitrate Drinking Water Limit", value: "50 ppm (Excess → Blue-baby syndrome)" },
    ],
    howItWorks: [
      "Anion Detection (Acid Radicals): Dilute H₂SO₄ liberates CO₂ (CO₃²⁻), H₂S (S²⁻), SO₂ (SO₃²⁻), NO₂ (NO₂⁻); Conc. H₂SO₄ releases HCl (Cl⁻), Br₂ (Br⁻), I₂ (I⁻), NO₂ (NO₃⁻); BaCl₂ confirms SO₄²⁻ (white ppt insoluble in conc. HCl/HNO₃).",
      "Cation Group Separation: Group I (dil. HCl → PbCl₂, AgCl, Hg₂Cl₂); Group II (dil. HCl + H₂S → CuS, PbS, Bi₂S₃, CdS); Group III (NH₄Cl + NH₄OH → Fe(OH)₃, Al(OH)₃, Cr(OH)₃); Group IV (NH₄OH + H₂S → ZnS, MnS, NiS, CoS); Group V ((NH₄)₂CO₃ → BaCO₃, SrCO₃, CaCO₃).",
      "Common Ion Control: HCl suppresses [S²⁻] in Group II so only lowest-K_sp sulfides precipitate; NH₄Cl suppresses [OH⁻] in Group III so Mg(OH)₂/Zn(OH)₂ don't precipitate prematurely.",
      "Tropospheric Smog Chemistry: Classical (London) reducing smog = smoke + fog + SO₂ (cold damp); Photochemical (Los Angeles) oxidizing smog = NO_x + hydrocarbons + UV sunlight → O₃, PAN, acrolein (warm sunny).",
      "Stratospheric Ozone Depletion: UV cleaves CF₂Cl₂ → Cl• + •CF₂Cl; Cl• + O₃ → ClO• + O₂; ClO• + O → Cl• + O₂, regenerating the Cl• catalyst.",
    ],
    types: [
      {
        name: "Classic vs. Photochemical Smog",
        formula: "Classical: SO₂ + Fog (Reducing)  |  Photochem: NO₂ + VOC + UV → O₃ + PAN",
        description:
          "Classical smog is REDUCING (SO₂ + particulates, morning winter); Photochemical smog is OXIDIZING (NO₂ + VOCs + UV → O₃ + PAN CH₃COOONO₂, sunny afternoon).",
      },
      {
        name: "Anion Confirmatory Tests",
        formula: "Cl⁻ → CrO₂Cl₂(red)  |  NO₃⁻ → [Fe(H₂O)₅NO]²⁺  |  S²⁻ + [Fe(CN)₅NO]²⁻ → Purple",
        description:
          "Cl⁻: Chromyl chloride (K₂Cr₂O₇ + conc. H₂SO₄ → red CrO₂Cl₂ gas → yellow Na₂CrO₄ in NaOH). NO₃⁻: Brown ring test. S²⁻: Sodium nitroprusside Na₂[Fe(CN)₅NO] → purple violet.",
      },
      {
        name: "Greenhouse Gases & Global Warming",
        formula: "IR Absorbers: CO₂, CH₄, N₂O, CFCs (CCl₂F₂), O₃, H₂O(g)",
        description:
          "CO₂, CH₄, N₂O, CFCs, O₃, and H₂O vapor absorb outgoing terrestrial IR radiation (4–50 μm), warming the troposphere.",
      },
      {
        name: "Water Eutrophication Metrics",
        formula: "Excess NO₃⁻ (>50 ppm) / PO₄³⁻  ⟹  ↑BOD (>17 ppm) & ↓DO (<4 ppm)",
        description:
          "Excess phosphates/nitrates cause algal bloom → bacteria decompose dead algae consuming DO → Biochemical Oxygen Demand (BOD) spikes and aquatic life suffocates.",
      },
    ],
    overview:
      "Qualitative analysis separates ions via precise K_sp and common-ion control, while environmental chemistry monitors atmospheric ozone/smog reactions and aquatic BOD/eutrophication.",
    keyPrinciples: [
      "Only Group I chlorides (Ag⁺, Pb²⁺, Hg₂²⁺) are insoluble in cold water; PbCl₂ dissolves in hot water and re-crystallizes as silky needles on cooling!",
      "Silver halides solubility in NH₄OH: AgCl dissolves readily, AgBr dissolves sparingly in conc. NH₄OH, AgI is completely insoluble!",
      "In photochemical smog, Peroxyacetyl Nitrate (PAN: CH₃C(O)OONO₂) causes severe eye irritation and plant damage.",
      "Green Chemistry favors 100% atom economy, supercritical CO₂ or water solvents, catalysis over stoichiometric reagents, and biodegradable polymers.",
    ],
    concepts: [
      {
        name: "Confirmatory Borax Bead & Charcoal Tests",
        formula: "Cu²⁺ (blue bead) | Fe³⁺ (yellow/brown) | Co²⁺ (deep blue) | Ni²⁺ (brown) | Cr³⁺ (green)",
        explanation:
          "Transition metal oxides react with molten sodium metaborate + B₂O₃ to form characteristic colored metaborates.",
        examNote:
          "White salts (Zn²⁺, Ca²⁺, Ba²⁺, Mg²⁺, Al³⁺) do NOT give colored borax beads.",
      },
      {
        name: "Chromyl Chloride Test Limitation",
        formula: "4NaCl + K₂Cr₂O₇ + 3H₂SO₄ → 2CrO₂Cl₂↑ (red) + ...  [Fails for AgCl, HgCl₂, PbCl₂!]",
        explanation:
          "Covalent chlorides (HgCl₂, SnCl₄) and very insoluble AgCl/PbCl₂ fail to generate CrO₂Cl₂ vapors.",
      },
      {
        name: "Stratospheric Polar Vortex & Ozone Hole",
        formula: "ClONO₂ + HCl —(PSCs)→ Cl₂ + HNO₃;  Cl₂ + hν → 2Cl•",
        explanation:
          "Polar Stratospheric Clouds (PSCs) provide ice surfaces during Antarctic spring where chlorine reservoir species convert rapidly into photolabile Cl₂.",
      },
      {
        name: "BOD vs. COD Measurement",
        formula: "COD ≥ BOD (always)",
        explanation:
          "BOD measures biodegradable organics oxidized by microbes (5 days, 20°C); COD uses K₂Cr₂O₇/H₂SO₄ to oxidize BOTH biodegradable and non-biodegradable organics.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "CaCO₃ + H₂SO₄(acid rain) → CaSO₄ + H₂O + CO₂ ('Stone Leprosy');  Cl• + O₃ → ClO• + O₂",
      unitsAndConditions:
        "Pollutants in ppm (mg/L) or ppb; Fluoride in drinking water ideal ~1 ppm (excess >2 ppm causes dental mottling; >10 ppm skeletal fluorosis).",
      laboratoryAndIndustrialApplications:
        "NEB wet qualitative labs, municipal wastewater BOD/COD treatment, catalytic converters (NO_x → N₂, CO → CO₂), and Montreal Protocol CFC phase-outs.",
    },
    mechanismAndConditionNotes:
      "Before adding Group III reagents (NH₄Cl + NH₄OH), ALWAYS boil off H₂S completely and add a few drops of conc. HNO₃ to oxidize any Fe²⁺ to Fe³⁺ (because Fe(OH)₂ would fail to precipitate completely!).",
    commonMistakes: [
      "Thinking normal pure rainwater has pH 7.0 — atmospheric CO₂ dissolves as H₂CO₃, making clean rain naturally ~pH 5.6!",
      "Saying PbCl₂ is completely insoluble in water — PbCl₂ is soluble in hot water and re-precipitates upon cooling.",
      "Mixing up classical smog (reducing, SO₂) with photochemical smog (oxidizing, NO_x + O₃ + PAN).",
      "Assuming COD can ever be less than BOD — chemical dichromate oxidizes everything microbes can PLUS resistant organics, so COD ≥ BOD.",
    ],
    quickFacts: [
      "Montreal Protocol (1987) targeted ozone-depleting CFCs; Kyoto Protocol targeted greenhouse gases.",
      "Blue-baby syndrome (methemoglobinemia) is caused by excess nitrates (>50 ppm) in drinking water.",
      "AgCl (white), AgBr (pale yellow), AgI (bright yellow); only AgCl dissolves cleanly in dilute NH₄OH.",
      "Bhopal Gas Tragedy (1984) involved leakage of Methyl Isocyanate (MIC, CH₃−N=C=O).",
    ],
  },
];
