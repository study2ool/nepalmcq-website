import type { ChemistryTopic } from "./types";
import { CHEMISTRY_IMAGES } from "../../assets/assetPaths";

export const ORGANIC_APPLIED_CHEMISTRY_TOPICS: ChemistryTopic[] = [
  {
    id: "goc-iupac-isomerism",
    name: "General Organic Chemistry: IUPAC, Electronic Effects & Isomerism",
    domain: "Organic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "IUPAC priority, inductive/resonance/hyperconjugation, carbocations, Lassaigne test & isomerism",
    image: "/images/chemistry/goc-iupac-isomerism.svg",
    heroFormula: "−COOH > −SO₃H > −COOR > −CHO > >C=O > −OH  |  R⁺: 3° > 2° > 1°",
    whatIsIt:
      "General Organic Chemistry (GOC) establishes IUPAC nomenclature rules, electronic displacement effects (Inductive, Resonance, Hyperconjugation), reactive intermediates (carbocations, carbanions, free radicals), Lassaigne elemental detection, and structural/stereoisomerism.",
    whereApplied:
      "Forms the analytical foundation for every Class 11 & 12 organic mechanism, acid/base strength comparison, purification technique, and stereochemical outcome.",
    purpose:
      "To name complex polyfunctional molecules accurately, rank intermediate stability/acidity/basicity, and identify structural, geometrical, and optical isomers.",
    keyMetrics: [
      { label: "Priority Order (Top 4)", value: "−COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH" },
      { label: "Carbocation / Radical Order", value: "3° > 2° > 1° > CH₃⁺ (Allyl/Benzyl stabilized)" },
      { label: "Carbanion Stability Order", value: "CH₃⁻ > 1° > 2° > 3° (sp > sp² > sp³)" },
      { label: "3° Carbocation Hyperconjugation", value: "9 α-H structures ((CH₃)₃C⁺)" },
      { label: "Max Optical Isomers (Unsymmetrical)", value: "2ⁿ  (n = chiral stereocenters)" },
      { label: "Nitrogen Gas % (Dumas) / Kjeldahl", value: "Tests N; Kjeldahl FAILS for −NO₂, azo, ring N" },
    ],
    howItWorks: [
      "IUPAC Naming Protocol: Select principal functional group (highest priority suffix), find longest chain containing it + max multiple bonds, number for lowest principal group locant (then lowest sum rule), alphabetize prefixes.",
      "Electronic Effects: Inductive (−I / +I) operates permanently through σ-bonds and fades past C3; Resonance (+M / −M) delocalizes π/lone pairs across conjugated systems; Hyperconjugation ('no-bond resonance') delocalizes α C–H σ-electrons into adjacent empty p or π* orbitals.",
      "Homolytic vs. Heterolytic Fission: Symmetrical UV/peroxide cleavage yields neutral radicals; polar bond cleavage yields carbocations (sp² planar, 6 e⁻ sextet) or carbanions (sp³ pyramidal, 8 e⁻).",
      "Lassaigne's Sodium Fusion Test: Fusing organic sample with Na converts covalent N, S, X into ionic NaCN (Prussian blue with FeSO₄/FeCl₃), Na₂S (violet with nitroprusside), and NaX (AgNO₃ ppt).",
      "Stereoisomerism Analysis: Restricted C=C or ring rotation gives cis/trans or E/Z (CIP atomic-number priority); non-superimposable chiral mirror images give enantiomers (d/l), while non-mirror stereoisomers are diastereomers.",
    ],
    types: [
      {
        name: "Structural Isomerism (5 Types)",
        formula: "C₂H₅OH ↔ CH₃OCH₃  |  CH₃COCH₃ ⇌ CH₂=C(OH)CH₃ (Tautomerism)",
        description:
          "Chain (butane/isobutane), Position (1-propanol/2-propanol), Functional (ethanol/dimethyl ether, propanal/propanone), Metamerism (diethyl ether/methyl propyl ether), and Tautomerism.",
      },
      {
        name: "Geometrical (cis/trans & E/Z) Conditions",
        formula: "abC=Ccd (a ≠ b, c ≠ d)  |  μ(cis-2-butene) > 0, μ(trans) = 0",
        description:
          "Requires restricted rotation (C=C or cycloalkane) AND two different groups on BOTH ends. Trans isomers usually have higher melting points; cis usually have higher dipole moment & boiling point.",
      },
      {
        name: "Optical Activity, Chirality & Meso Compounds",
        formula: "Optical Isomers = 2ⁿ  |  Meso Tartaric Acid: HOOC–(CHOH)₂–COOH (Inactive)",
        description:
          "An asymmetric carbon (sp³ attached to 4 distinct groups) rotates plane-polarized light. Meso tartaric acid has 2 chiral centers + an internal symmetry plane → optically INACTIVE!",
      },
      {
        name: "Nucleophiles vs. Electrophiles",
        formula: "Electrophiles: BF₃, AlCl₃, NO₂⁺, R⁺  |  Nucleophiles: OH⁻, CN⁻, NH₃, R⁻",
        description:
          "Electrophiles are electron-deficient Lewis acids (accept e⁻ pair); Nucleophiles are electron-rich Lewis bases (donate e⁻ pair).",
      },
    ],
    overview:
      "GOC provides the core vocabulary and electronic logic of organic chemistry—from IUPAC naming and Lassaigne detection to carbocation rearrangements, acid/base trends, and stereochemistry.",
    keyPrinciples: [
      "Acid strength increases with electron-withdrawing groups (−I, −M): Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH > HCOOH > CH₃COOH.",
      "In aqueous phase, methylamine basicity order is (CH₃)₂NH (2°) > CH₃NH₂ (1°) > (CH₃)₃N (3°) > NH₃ (solvation + steric + +I balance); for ethylamines: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.",
      "More α-hydrogens = more hyperconjugation structures = more stable alkene (tetrasubstituted > tri > di > mono > ethene) and carbocation.",
      "In Lassaigne's test for Nitrogen + Sulfur together (e.g., thiourea), NaSCN forms and gives a blood-red color with FeCl₃ (unless excess Na is used to form NaCN + Na₂S).",
    ],
    concepts: [
      {
        name: "Resonance vs. Inductive Dominance",
        formula: "Mesomeric/Resonance (+M/−M) > Hyperconjugation > Inductive (+I/−I)  [Exception: Halogens −I > +M!]",
        explanation:
          "Halogens (−Cl, −Br) deactivate benzene ring reactivity via strong −I, yet direct incoming electrophiles ortho/para via +M lone-pair donation!",
        examNote:
          "Halogens on benzene: Deactivating overall, yet ortho/para-directing!",
      },
      {
        name: "Keto–Enol Tautomerism Criterion",
        formula: "Requires at least one α-hydrogen on an sp³ carbon adjacent to >C=O",
        explanation:
          "Acetylacetone exhibits ~76% enol content due to conjugated double bonds AND intramolecular 6-membered H-bonding.",
      },
      {
        name: "Purification Techniques Selection",
        formula: "Steam distillation: o-nitrophenol  |  Sublimation: camphor/naphthalene  |  Chromatography: R_f = d_solute / d_solvent",
        explanation:
          "Fractional distillation separates miscible liquids with close boiling points (<25 K); vacuum distillation purifies glycerol (decomposes before normal b.p.).",
      },
      {
        name: "Kjeldahl Nitrogen Method Limitation",
        formula: "%N = (1.4 × N_acid × V_acid) / mass_sample",
        explanation:
          "Fails for nitro compounds (−NO₂), azo compounds (−N=N−), and heterocyclic rings like pyridine because nitrogen is not converted quantitatively to (NH₄)₂SO₄.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "%N = 1.4×N×V/w;  %X = (AtWt_X / M_AgX) × (w_AgX / w_sample) × 100;  [α] = α_obs / (l × c)",
      unitsAndConditions:
        "Optical path length l in decimeters (dm), concentration c in g/mL; Polarimetry uses sodium D-line (589 nm).",
      laboratoryAndIndustrialApplications:
        "Chiral drug synthesis (single enantiomer thalidomide/ibuprofen), petroleum fractional distillation, and pharmaceutical TLC/HPLC purity checks.",
    },
    mechanismAndConditionNotes:
      "Carbocations undergo rapid 1,2-hydride or 1,2-methyl shifts whenever rearrangement creates a more stable carbocation (e.g., 2° → 3° or allylic/benzylic).",
    commonMistakes: [
      "Saying BF₃ and AlCl₃ are nucleophiles — both have incomplete octets (6 valence e⁻) and act as electrophilic Lewis acids!",
      "Thinking meso compounds rotate polarized light — internal symmetry causes internal compensation, making optical rotation zero.",
      "Using Kjeldahl method on nitrobenzene or pyridine — nitrogen in nitro/azo/rings resists conversion to ammonium sulfate.",
      "Thinking cis-2-butene has zero dipole moment — trans-2-butene has μ ≈ 0, whereas cis-2-butene is polar!",
    ],
    quickFacts: [
      "Racemic mixture (dl or ±) is a 50:50 equimolar mix of enantiomers; optically inactive due to external compensation.",
      "Order of C–H bond strength inversely tracks radical stability; allyl & benzyl C–H bonds cleave easiest.",
      "In Carius method, sulfur is oxidized by fuming HNO₃ to H₂SO₄ and precipitated as BaSO₄.",
      "Tropylium cation (C₇H₇⁺) is extraordinarily stable because it is planar, cyclic, conjugated with 6π electrons (aromatic!).",
    ],
  },
  {
    id: "hydrocarbons-alkane-alkene-alkyne",
    name: "Hydrocarbons: Alkanes, Alkenes & Alkynes",
    domain: "Organic Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Wurtz & Kolbe synthesis, conformational isomerism, Markovnikov/peroxide additions, ozonolysis & acidic alkynes",
    image: "/images/chemistry/hydrocarbons-alkane-alkene-alkyne.svg",
    heroFormula: "CₙH₂ₙ₊₂ | CₙH₂ₙ | CₙH₂ₙ₋₂  |  HBr + ROOR (Anti-M)  |  3C₂H₂ → C₆H₆",
    whatIsIt:
      "Covers saturated alkanes (sp³, free-radical substitution), unsaturated alkenes (sp², electrophilic addition & polymerization), and alkynes (sp, acidic terminal C≡C−H, Lindlar/Birch reductions & hydration).",
    whereApplied:
      "Applies to petrochemical cracking/octane rating, plastics (polythene/PVC), welding acetylene gas, and multi-step organic synthesis chains.",
    purpose:
      "To predict regioselectivity (Markovnikov vs. anti-Markovnikov, Saytzeff), stereoselectivity (syn vs. anti), and ozonolysis cleavage products.",
    keyMetrics: [
      { label: "C–C Bond Lengths", value: "Alkane 1.54 Å > Alkene 1.34 Å > Alkyne 1.20 Å" },
      { label: "Carbon Electronegativity", value: "sp (3.25) > sp² (2.75) > sp³ (2.50)" },
      { label: "Acidic Strength Order", value: "HC≡CH > NH₃ > H₂C=CH₂ > CH₃–CH₃" },
      { label: "Halogenation Selectivity", value: "3° H > 2° H > 1° H  (Br₂ far more selective than Cl₂)" },
      { label: "Reductive Ozonolysis", value: "O₃ followed by Zn/H₂O → Aldehydes / Ketones" },
      { label: "Octane Number Benchmarks", value: "n-Heptane = 0  |  Iso-octane = 100" },
    ],
    howItWorks: [
      "Alkane Synthesis & Conformations: Prepared via Wurtz (2RX + 2Na → R–R, best for symmetrical even-carbon alkanes), Decarboxylation (RCOONa + soda lime → RH), and Kolbe electrolysis. Ethane staggered conformation is ~12.5 kJ/mol more stable than eclipsed.",
      "Alkene Electrophilic Addition (Markovnikov): H⁺ adds to the C=C carbon with MORE hydrogens to form the MORE stable carbocation intermediate (watching out for 1,2-shifts!), followed by nucleophilic Br⁻/Cl⁻/OH⁻ attack.",
      "Kharasch Peroxide Effect (Anti-Markovnikov): ONLY HBr in presence of organic peroxides (ROOR) switches to a FREE-RADICAL mechanism placing Br• on the less substituted carbon (does NOT work for HCl or HI!).",
      "Alkene Oxidation & Ozonolysis: Cold dil. alkaline KMnO₄ (Baeyer's reagent, purple → brown MnO₂) gives syn-1,2-diols; Reductive ozonolysis (O₃, Zn/H₂O) cleanly breaks C=C into two >C=O carbonyls.",
      "Terminal Alkyne Acidity & Hydration: 50% s-character makes sp C–H protons acidic (reacts with NaNH₂, ammoniacal AgNO₃ → white Ag₂C₂ ppt, ammoniacal Cu₂Cl₂ → red Cu₂C₂ ppt); HgSO₄/H₂SO₄ hydrates acetylene → acetaldehyde, higher alkynes → ketones.",
    ],
    types: [
      {
        name: "Cis vs. Trans Alkyne Reduction",
        formula: "RC≡CR' + H₂/Pd-BaSO₄ → cis-Alkene  |  + Na/liq.NH₃ → trans-Alkene",
        description:
          "H₂ / Lindlar catalyst (Pd/CaCO₃ poisoned with Pb(OAc)₂/quinoline) gives cis-alkene (syn addition); Na / liquid NH₃ (Birch) gives trans-alkene (anti addition).",
      },
      {
        name: "Saytzeff (Zaitsev) vs. Hofmann Elimination",
        formula: "R–CH₂CH(Br)CH₃ + alc. KOH → R–CH=CHCH₃ (Saytzeff major)",
        description:
          "Dehydrohalogenation with alc. KOH yields the MORE substituted, more stable alkene (Saytzeff major); bulky base t-BuOK or F⁻ leaving group favors less substituted Hofmann alkene.",
      },
      {
        name: "Hydroboration–Oxidation vs. Oxymercuration",
        formula: "RCH=CH₂ + BH₃/H₂O₂ → RCH₂CH₂OH (Anti-M)  |  Hg(OAc)₂/NaBH₄ → RCH(OH)CH₃",
        description:
          "BH₃·THF followed by H₂O₂/OH⁻ gives syn anti-Markovnikov alcohol (no rearrangement); Hg(OAc)₂/H₂O then NaBH₄ gives Markovnikov alcohol without carbocation rearrangement.",
      },
      {
        name: "Alkyne Polymerization & Aromatization",
        formula: "3 HC≡CH —(Red-hot Fe, 873 K)→ C₆H₆  |  2 HC≡CH → CH₂=CH–C≡CH",
        description:
          "3 HC≡CH passed through red-hot Fe/Cu tube (873 K) cyclotrimerizes directly into Benzene (C₆H₆); Cu₂Cl₂/NH₄Cl dimerizes acetylene to vinylacetylene (neoprene precursor).",
      },
    ],
    overview:
      "Hydrocarbon reactivity follows orbital hybridization and intermediate stability: alkanes undergo radical substitution, alkenes undergo regioselective π-additions, and alkynes combine π-reactivity with terminal sp-C–H acidity.",
    keyPrinciples: [
      "Both Baeyer's test (1% cold alkaline KMnO₄) and Br₂/CCl₄ (red-brown decolorization) detect unsaturation (C=C or C≡C).",
      "Ammoniacal AgNO₃ (Tollens' reagent) and ammoniacal Cu₂Cl₂ distinguish terminal alkynes (R−C≡CH gives precipitate) from internal alkynes (R−C≡C−R') and alkenes!",
      "Wurtz reaction fails cleanly for 3° alkyl halides (gives elimination alkene instead) and gives a mixture of 3 alkanes if two different RX are used.",
      "Anti-addition of Br₂/CCl₄ across trans-2-butene yields meso-2,3-dibromobutane, while across cis-2-butene yields racemic (±)-2,3-dibromobutane.",
    ],
    concepts: [
      {
        name: "Markovnikov vs. Peroxide (HBr ONLY)",
        formula: "CH₃CH=CH₂ + HBr —(no peroxide)→ CH₃CH(Br)CH₃  |  +(HBr, ROOR)→ CH₃CH₂CH₂Br",
        explanation:
          "Thermodynamics favors radical propagation steps ONLY for HBr (both chain steps exothermic); HCl and HI fail the peroxide effect.",
        examNote:
          "If a question gives HCl + Peroxide + Propene, the major product is STILL Markovnikov (2-chloropropane)!",
      },
      {
        name: "Kucherov Alkyne Hydration",
        formula: "HC≡CH + H₂O —(Hg²⁺/H⁺, 60°C)→ [CH₂=CH–OH] ⇌ CH₃CHO  |  CH₃C≡CH → CH₃COCH₃",
        explanation:
          "Enol tautomerizes rapidly into aldehyde (only for ethyne!) or ketone (all other alkynes).",
      },
      {
        name: "Ozonolysis Reverse Reconstruction",
        formula: "R₁R₂C=O + O=CR₃R₄  ←(remove =O, join C=C)←  R₁R₂C=CR₃R₄",
        explanation:
          "Simply erase both '=O' atoms and join the carbonyl carbons with a double bond to deduce the starting alkene instantaneously!",
      },
      {
        name: "Diels-Alder / Polymerization & Pyrolysis",
        formula: "n CH₂=CH₂ → −(CH₂−CH₂)−ₙ (Polythene)  |  CH₄ + H₂O —(Ni, 1273K)→ CO + 3H₂",
        explanation:
          "Catalytic cracking breaks heavy petroleum fractions into high-octane branched alkanes and alkenes.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "2R−X + 2Na —(dry ether)→ R−R + 2NaX;  CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂;  3C₂H₂ —(red hot Fe)→ C₆H₆",
      unitsAndConditions:
        "Aqueous KOH favors Substitution (alcohol); Alcoholic KOH favors Elimination (alkene)!",
      laboratoryAndIndustrialApplications:
        "Oxy-acetylene welding flame (>3000°C), fruit ripening (ethene), plastics manufacture, and synthetic fuels.",
    },
    mechanismAndConditionNotes:
      "Distinguish carefully: Alkane/Benzene + Cl₂ in UV light triggers free-radical substitution; Alkene + Cl₂/Br₂ in dark CCl₄ triggers electrophilic anti-addition across the double bond.",
    commonMistakes: [
      "Applying anti-Markovnikov peroxide rule to HCl or HI — peroxide effect works EXCLUSIVELY with HBr!",
      "Thinking ethyne hydration gives ethanol or acetone — ethyne is the ONLY alkyne whose hydration yields an aldehyde (acetaldehyde).",
      "Confusing alc. KOH (dehydrohalogenation → alkene) with aq. KOH (nucleophilic substitution → alcohol).",
      "Using Br₂/CCl₄ to distinguish ethene from ethyne — BOTH decolorize Br₂/CCl₄; use ammoniacal AgNO₃/Cu₂Cl₂ to detect terminal alkyne.",
    ],
    quickFacts: [
      "Calcium carbide (CaC₂) + water gives acetylene (ethyne); Aluminium carbide (Al₄C₃) + water gives methane (CH₄).",
      "In 1-butyne vs 2-butyne, only 1-butyne reacts with Na metal or ammoniacal AgNO₃.",
      "Stability of alkenes increases with α-H count: trans-2-butene is more stable than cis-2-butene due to lower steric clash.",
      "Tetraethyllead (TEL) was historically used as anti-knock additive; unleaded petrol uses MTBE or branched aromatics.",
    ],
  },
  {
    id: "aromatic-benzene-electrophilic",
    name: "Aromatic Hydrocarbons: Benzene, Hückel Rule & Substitution",
    domain: "Organic Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "Hückel 4n+2 π rule, EAS mechanisms, Friedel-Crafts, ortho/para vs meta directors & toluene chemistry",
    image: CHEMISTRY_IMAGES.organicAtlas,
    heroFormula: "C₆H₆ (4n+2)π = 6π e⁻  |  NO₂⁺ (HNO₃+H₂SO₄)  |  C₆H₆ + 3Cl₂(UV) → C₆H₆Cl₆",
    whatIsIt:
      "Covers aromaticity criteria (Hückel 4n+2 π rule), resonance stabilization of benzene (150 kJ/mol), and Electrophilic Aromatic Substitution (nitration, sulfonation, halogenation, Friedel-Crafts) governed by ring-activating and deactivating substituents.",
    whereApplied:
      "Applies to synthesis of nitrobenzene, aniline, phenol, TNT, benzoic acid, styrene, and side-chain vs nuclear halogenation control.",
    purpose:
      "To diagnose aromatic vs. antiaromatic species and predict orientation (o/p vs m) and reactivity in monosubstituted benzene reactions.",
    keyMetrics: [
      { label: "Hückel Aromatic π Electrons", value: "(4n + 2) π e⁻  (2, 6, 10, 14…)" },
      { label: "Benzene Resonance Energy", value: "~150.5 kJ/mol (36 kcal/mol)" },
      { label: "Benzene C–C Bond Length", value: "1.39 Å (identical, BO = 1.5)" },
      { label: "Nitration Electrophile", value: "NO₂⁺ (Nitronium ion, conc. HNO₃ + conc. H₂SO₄)" },
      { label: "Sulfonation Electrophile", value: "SO₃ (neutral! Reversible reaction)" },
      { label: "Side-Chain Oxidation (Any R)", value: "Ar–CH₂R + KMnO₄/H⁺ → Ar–COOH" },
    ],
    howItWorks: [
      "Hückel Aromaticity Test: Must be (1) Cyclic, (2) Completely conjugated (all ring atoms sp²/sp), (3) Planar, and (4) Have (4n + 2) π electrons. Planar conjugated rings with 4n π electrons are Antiaromatic (highly unstable, e.g., cyclobutadiene).",
      "Electrophilic Aromatic Substitution (EAS): Step 1 (slow, rate-determining): π-ring attacks E⁺ to form a resonance-stabilized arenium (σ-complex) carbocation. Step 2 (fast): base removes H⁺ restoring aromaticity.",
      "Substituent Directing Logic: Electron-donating groups (−NH₂, −OH, −OR, −CH₃) donate π/inductive density to ortho/para carbons → Activating & o/p-directing; Electron-withdrawing groups (−NO₂, −CN, −CHO, −COOH, −SO₃H) pull density → Deactivating & meta-directing.",
      "Halogen Exception: −F, −Cl, −Br, −I pull electrons strongly via −I (deactivating the ring slower than benzene), yet stabilize the arenium ion at ortho/para positions via +M lone-pair donation → Deactivating yet o/p-directing!",
      "Friedel-Crafts Limitations: Fails with strongly deactivated rings (nitrobenzene is even used as solvent!) AND fails with aniline (−NH₂ complexes with Lewis acid AlCl₃ to form strongly deactivating −NH₂⁺AlCl₃⁻!).",
    ],
    types: [
      {
        name: "Aromatic Ions & Heterocycles",
        formula: "Aromatic (6π): C₅H₅⁻, C₇H₇⁺, C₆H₆  |  Antiaromatic (4π): C₄H₄, C₅H₅⁺",
        description:
          "Aromatic: Cyclopentadienyl anion (6π), Tropylium cation (6π), Pyridine, Furan, Thiophene, Naphthalene (C₁₀H₈, 10π). Antiaromatic: Cyclobutadiene (4π), Cyclopentadienyl cation (4π).",
      },
      {
        name: "Nuclear vs. Side-Chain Chlorination (Toluene)",
        formula: "PhCH₃ + Cl₂/FeCl₃ → o/p-ClC₆H₄CH₃  |  + Cl₂/hν → PhCH₂Cl → PhCCl₃",
        description:
          "Toluene + Cl₂ + FeCl₃ (dark) → o/p-chlorotoluene (EAS). Toluene + Cl₂ + hν (UV/heat) → benzyl chloride → benzal chloride → benzotrichloride (free-radical side-chain).",
      },
      {
        name: "Addition Reactions of Benzene (Drastic Conditions)",
        formula: "C₆H₆ + 3H₂(Ni) → C₆H₁₂  |  + 3Cl₂(UV) → C₆H₆Cl₆ (BHC)  |  + 3O₃ → 3(CHO)₂",
        description:
          "H₂/Ni (high T/P) → Cyclohexane; 3Cl₂ + UV sunlight → BHC / Gammaxene / Lindane (insecticide); O₃/Zn-H₂O → 3 moles Glyoxal (OHC–CHO).",
      },
      {
        name: "Ortho–Para Directing Group Ranking",
        formula: "−O⁻ > −NH₂ > −OH > −OCH₃ > −NHCOCH₃ > −R > −X (Deactivating!)",
        description:
          "Strongest +M activators donate electron density to ortho/para carbons; halogens (−F, −Cl, −Br, −I) direct o/p via +M yet deactivate overall via strong −I.",
      },
    ],
    overview:
      "Aromaticity confers exceptional π-cloud stability so benzene undergoes substitution rather than addition, preserving its 6π sextet while substituents dictate rate and o/p vs meta position.",
    keyPrinciples: [
      "In the nitrating mixture (conc. HNO₃ + conc. H₂SO₄), HNO₃ acts as a BASE accepting H⁺ from stronger acid H₂SO₄ to generate NO₂⁺ + HSO₄⁻ + H₂O.",
      "Sulfonation is the ONLY common reversible EAS reaction, allowing −SO₃H to serve as a temporary blocking group removable with superheated steam/dil. H₂SO₄.",
      "Friedel-Crafts alkylation often suffers carbocation rearrangement (e.g., n-propyl chloride + AlCl₃ + benzene yields Isopropylbenzene / Cumene as major product!).",
      "Any alkylbenzene having at least ONE benzylic C–H bond oxidizes completely with hot KMnO₄/H⁺ to Benzoic Acid (C₆H₅COOH), whereas tert-butylbenzene resists!",
    ],
    concepts: [
      {
        name: "Reversible Desulfonation & Blocking Strategy",
        formula: "Ar–H + H₂SO₄(fuming) ⇌ Ar–SO₃H + H₂O",
        explanation:
          "Used industrially to synthesize pure ortho- or para-isomers cleanly before hydrolyzing off −SO₃H.",
        examNote:
          "Unlike nitration/halogenation, sulfonation shows a noticeable kinetic isotope effect.",
      },
      {
        name: "Toluene Oxidation Pathways",
        formula: "C₆H₅CH₃ + CrO₂Cl₂ (Etard) → C₆H₅CHO  |  + KMnO₄/Δ → C₆H₅COOH",
        explanation:
          "Etard reagent (chromyl chloride) or CrO₃/Ac₂O stops cleanly at benzaldehyde; KMnO₄ oxidizes all the way to benzoic acid.",
      },
      {
        name: "Benzene Synthesis Methods",
        formula: "Phenol + Zn dust (Δ) → Benzene  |  PhCOONa + NaOH/CaO → Benzene  |  PhN₂⁺Cl⁻ + H₃PO₂ → Benzene",
        explanation:
          "Three flagship NEB conversions producing benzene cleanly in 1 step.",
      },
      {
        name: "BHC / Gammexane vs. Hexachlorobenzene",
        formula: "C₆H₆ + 3Cl₂ —(UV)→ C₆H₆Cl₆ (BHC)  |  C₆H₆ + 6Cl₂ —(anhyd. AlCl₃, dark)→ C₆Cl₆",
        explanation:
          "UV triggers radical addition across all three π bonds; Lewis acid triggers stepwise electrophilic substitution.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "C₆H₆ + HNO₃ —(H₂SO₄, 330 K)→ C₆H₅NO₂ + H₂O;  C₆H₆ + RCOCl —(AlCl₃)→ C₆H₅COR + HCl",
      unitsAndConditions:
        "Nitration of benzene runs at 55–60°C (above 60°C gives m-dinitrobenzene); Fuming HNO₃ + conc. H₂SO₄ nitrates toluene to 2,4,6-trinitrotoluene (TNT).",
      laboratoryAndIndustrialApplications:
        "Cumene process (benzene + propene → phenol + acetone), polystyrene plastics, TNT explosives, aspirin/paracetamol precursors, and azo dyes.",
    },
    mechanismAndConditionNotes:
      "Friedel-Crafts acylation (RCOCl / AlCl₃) generates an acylium ion (R−C≡O⁺) that NEVER rearranges and stops cleanly at monoacylation because the −COR carbonyl deactivates the ring!",
    commonMistakes: [
      "Saying benzene + n-propyl chloride + AlCl₃ gives n-propylbenzene — the primary carbocation rearranges to secondary isopropyl cation giving Cumene!",
      "Trying to perform Friedel-Crafts reaction on Nitrobenzene or Aniline — both fail (nitro is too deactivated; aniline complexes with AlCl₃).",
      "Thinking Cl on chlorobenzene is meta-directing because it deactivates the ring — Cl is DEACTIVATING yet ORTHO/PARA-directing!",
      "Confusing BHC (C₆H₆Cl₆ addition) with hexachlorobenzene (C₆Cl₆ substitution).",
    ],
    quickFacts: [
      "Benzene resists Br₂/CCl₄ and cold KMnO₄ tests under ordinary conditions.",
      "Naphthalene has 10 π electrons (n=2 in 4n+2); Anthracene has 14 π electrons (n=3).",
      "Cyclooctatetraene (8π) adopts a non-planar 'tub' shape specifically to avoid antiaromatic destabilization.",
      "Reactivity toward EAS: Aniline > Phenol > Anisole > Toluene > Benzene > Chlorobenzene > Nitrobenzene.",
    ],
  },
  {
    id: "haloalkanes-haloarenes",
    name: "Haloalkanes & Haloarenes (SN1/SN2, Grignard, CHCl₃)",
    domain: "Organic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "SN1 vs SN2 kinetics & stereochemistry, Finkelstein/Swarts, aryl halide inertness, Grignard & chloroform",
    image: "/images/chemistry/haloalkanes-haloarenes.svg",
    heroFormula: "SN2: CH₃X > 1° > 2° > 3°  |  SN1: 3° > 2° > 1°  |  RMgX + HCHO → RCH₂OH",
    whatIsIt:
      "Examines nucleophilic substitution (SN1 vs. SN2) and β-elimination (E1/E2) in alkyl halides, extreme low reactivity of aryl halides toward nucleophilic attack, organometallic Grignard reagents, and polyhalogen compounds (chloroform, iodoform, DDT).",
    whereApplied:
      "Applies to carbon-chain lengthening, stereochemical inversion/racemization, Dow's process, ambient nucleophiles (KCN vs AgCN), and chloroform safety.",
    purpose:
      "To predict SN1/SN2 rates, inversion vs. racemization, Grignard moisture pitfalls, and haloarene substitution conditions.",
    keyMetrics: [
      { label: "SN2 Reactivity Order", value: "CH₃X > 1° > 2° ≫ 3° (100% Walden Inversion)" },
      { label: "SN1 Reactivity Order", value: "3° > 2° > 1° > CH₃X (Racemization via R⁺)" },
      { label: "Leaving Group / R–X Order", value: "R–I > R–Br > R–Cl ≫ R–F" },
      { label: "Ambident KCN vs. AgCN", value: "KCN → R–CN (nitrile)  |  AgCN → R–NC (isonitrile)" },
      { label: "Phosgene Hazard (CHCl₃ + O₂)", value: "2CHCl₃ + O₂ —(hν)→ 2COCl₂ (phosgene) + 2HCl" },
      { label: "Chloroform Stabilizer", value: "1% Ethanol (converts COCl₂ → harmless diethyl carbonate)" },
    ],
    howItWorks: [
      "SN2 Bimolecular Mechanism: Concerted backside attack through a 5-coordinate transition state; Rate = k[RX][Nu⁻]; favored by strong nucleophiles, polar aprotic solvents (acetone, DMSO, DMF), and unhindered 1°/CH₃ halides causing 100% configuration inversion.",
      "SN1 Unimolecular Mechanism: Two-step ionization via planar sp² carbocation (slow RDS: Rate = k[RX]); favored by polar protic solvents (H₂O, ROH), weak nucleophiles, and 3°/allylic/benzylic substrates yielding racemization.",
      "Haloalkane Preparations: ROH + SOCl₂ (Darzen's method, gives purest RX since SO₂ & HCl gases escape); Finkelstein (RCl + NaI/acetone → RI + NaCl↓); Swarts (RBr + AgF/Hg₂F₂ → RF); Hunsdiecker (RCOOAg + Br₂ → RBr, 1 C less!).",
      "Haloarene Inertness: C–X bond in chlorobenzene has partial double-bond character via resonance, sp² carbon holds bonding e⁻ tightly, and phenyl cation is unstable—requiring harsh Dow's conditions (623 K, 300 atm NaOH) or electron-withdrawing −NO₂ groups at o/p.",
      "Grignard Reagent (RMgX): Strongly nucleophilic & strongly basic carbanion equivalent (R^δ−); strictly requires anhydrous dry ether because ANY acidic H (H₂O, ROH, NH₃, RC≡CH) immediately destroys RMgX into alkane R–H!",
    ],
    types: [
      {
        name: "Ambident Nucleophiles (CN⁻ & NO₂⁻)",
        formula: "R–X + KCN → R–CN (nitrile)  |  + AgCN → R–NC (isonitrile)  |  AgNO₂ → R–NO₂",
        description:
          "Ionic KCN/NaCN attacks via C giving Cyanide; Covalent AgCN attacks via N lone pair giving Isocyanide. Similarly, KNO₂ gives alkyl nitrite (R–ONO) while AgNO₂ gives Nitroalkane (R–NO₂)!",
      },
      {
        name: "Chloroform (CHCl₃) Specific Reactions",
        formula: "RNH₂ + CHCl₃ + 3KOH → RNC↑  |  (CH₃)₂CO + CHCl₃ → Chloretone",
        description:
          "Carbylamine test (1° amine → foul isocyanide); Reimer-Tiemann (phenol → salicylaldehyde); Acetone + CHCl₃/KOH → Chloretone (hypnotic); 6Ag + 2CHCl₃ → C₂H₂ + 6AgCl!",
      },
      {
        name: "Iodoform Test (CHI₃ Yellow Precipitate)",
        formula: "CH₃COR / CH₃CH(OH)R + 4I₂ + 6NaOH → CHI₃↓ (yellow) + RCOONa",
        description:
          "Positive with CH₃–CO– (methyl ketones, acetaldehyde) OR CH₃–CH(OH)– (ethanol, 2-propanol, 2-butanol) giving antiseptic yellow CHI₃ crystals.",
      },
      {
        name: "DDT & Freons (CFCs)",
        formula: "CCl₃CHO + 2C₆H₅Cl —(H₂SO₄)→ DDT ((ClC₆H₄)₂CHCCl₃)  |  CCl₄ + HF → CCl₂F₂",
        description:
          "DDT prepared from Chloral + 2 Chlorobenzene in conc. H₂SO₄ (non-biodegradable insecticide). Freon-12 (CCl₂F₂) from CCl₄ + SbF₃/HF.",
      },
    ],
    overview:
      "Halogenated organics demonstrate clean structure-reactivity rules: steric hindrance drives SN2, carbocation stability drives SN1, and resonance stabilizes aryl halides unless strongly activated by o/p −NO₂.",
    keyPrinciples: [
      "Allyl chloride (CH₂=CH−CH₂Cl) and Benzyl chloride (C₆H₅CH₂Cl) react ultra-fast in SN1/SN2, whereas Vinyl chloride (CH₂=CHCl) and Chlorobenzene are unreactive!",
      "Solvents: Polar APROTIC (DMSO, DMF, Acetone) accelerate SN2; Polar PROTIC (H₂O, EtOH, HCOOH) accelerate SN1.",
      "Presence of −NO₂ at ortho/para positions in chlorobenzene makes nucleophilic substitution far easier (2,4,6-trinitrochlorobenzene hydrolyzes in warm water alone!).",
      "Chiral 2-bromooctane gives inverted 2-octanol in SN2, and ~50:50 racemic mixture in SN1.",
    ],
    concepts: [
      {
        name: "Darzen's Thionyl Chloride Reaction",
        formula: "R–OH + SOCl₂ —(pyridine)→ R–Cl + SO₂↑ + HCl↑",
        explanation:
          "Preferred industrial & lab synthesis of alkyl chlorides because both byproducts are gases leaving pure RCl.",
        examNote:
          "With pyridine, retention/inversion stereochemistry is clean.",
      },
      {
        name: "Chloroform Stored in Dark Bottles + 1% Ethanol",
        formula: "CHCl₃ + ½O₂ —(light)→ COCl₂ + HCl;  COCl₂ + 2C₂H₅OH → (C₂H₅O)₂CO + 2HCl",
        explanation:
          "Amber bottles filled to the brim block light/air, and 1% ethanol scavenges any toxic phosgene gas.",
      },
      {
        name: "Grignard Carbonyl & CO₂ Syntheses",
        formula: "RMgX + HCHO → 1° ROH  |  + R'CHO → 2° ROH  |  + R'₂CO → 3° ROH  |  + CO₂ → RCOOH",
        explanation:
          "After dry-ether nucleophilic addition, always hydrolyze the magnesium alkoxide intermediate with dilute H₃O⁺.",
      },
      {
        name: "Wurtz-Fittig & Ullmann Couplings",
        formula: "Ar–X + R–X + 2Na → Ar–R + 2NaX (Wurtz-Fittig)  |  2Ar–I + 2Cu → Ar–Ar (Ullmann)",
        explanation:
          "Builds alkylbenzenes or biphenyls directly from aryl halides.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "RX + NaI —(acetone)→ RI + NaX↓;  PhCl + 2NaOH —(623K,300atm)→ PhONa;  6CHCl₃ + 6Ag → C₂H₂ + 6AgCl",
      unitsAndConditions:
        "Grignard synthesis requires strictly dry ether/THF (< 0.01% moisture); Acetone used in Finkelstein selectively precipitates NaCl/NaBr driving equilibrium forward.",
      laboratoryAndIndustrialApplications:
        "PVC vinyl chloride monomer, Teflon (PTFE), synthetic organic intermediates, chloroform solvent, and agricultural insecticides.",
    },
    mechanismAndConditionNotes:
      "When treating R–Br with AgNO₂ vs. KNO₂: KNO₂ gives major R–O–N=O (alkyl nitrite), while AgNO₂ gives major R–NO₂ (nitroalkane). Same pattern holds for KCN (RCN) vs. AgCN (RNC).",
    commonMistakes: [
      "Thinking chlorobenzene reacts readily with aqueous NaOH at room temperature — it requires 623 K & 300 atm (Dow's process).",
      "Confusing KCN product (nitrile R–CN) with AgCN product (isocyanide R–NC).",
      "Using ethanol or water as solvent when preparing a Grignard reagent — protic solvents protonate RMgX immediately into alkane R–H!",
      "Testing methanol (CH₃OH) as positive for iodoform — only ETHANOL among 1° alcohols gives a positive yellow iodoform test!",
    ],
    quickFacts: [
      "Among isomers, boiling point decreases with branching: n-butyl bromide > isobutyl > tert-butyl bromide.",
      "Freon-12 (CCl₂F₂) is made from CCl₄ + HF/SbCl₅ (Swarts reaction).",
      "Chlorobenzene + conc. HNO₃/H₂SO₄ gives o- & p-nitrochlorobenzene (minor/major), NOT meta.",
      "p-Dichlorobenzene has higher melting point than o- and m-isomers due to tight crystal packing symmetry.",
    ],
  },
  {
    id: "alcohols-phenols-ethers",
    name: "Alcohols, Phenols & Ethers",
    domain: "Organic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Lucas & Victor Meyer tests, esterification, phenol acidity, Kolbe/Reimer-Tiemann & Williamson ether",
    image: "/images/chemistry/alcohols-phenols-ethers.svg",
    heroFormula: "Lucas (HCl+ZnCl₂): 3°>2°>1°  |  Victor Meyer: 1°Red, 2°Blue, 3°No  |  PhOCH₃+HI → PhOH+CH₃I",
    whatIsIt:
      "Covers preparation, hydrogen-bonding physical properties, acidity/dehydration, and oxidation of aliphatic alcohols (1°, 2°, 3°), strongly acidic resonance-stabilized phenols, and symmetric/unsymmetric ethers.",
    whereApplied:
      "Applies to NEB lab distinction tests (Lucas, Victor Meyer, FeCl₃), industrial ethanol/methanol, aspirin/salicylic acid, and Williamson ether synthesis.",
    purpose:
      "To distinguish 1°/2°/3° alcohols experimentally, rank phenol acidity, and avoid elimination mistakes in Williamson synthesis.",
    keyMetrics: [
      { label: "Lucas Test (conc. HCl + ZnCl₂)", value: "3° Immediate cloud | 2° ~5 min | 1° No cloud (RT)" },
      { label: "Victor Meyer Colors", value: "1° Red (Blood) | 2° Blue | 3° Colorless" },
      { label: "Acid Strength Order", value: "RCOOH > H₂CO₃ > Phenol > H₂O > ROH > RC≡CH" },
      { label: "Alcohol Dehydration Order", value: "3° (20% H₃PO₄, 358K) > 2° > 1° (conc. H₂SO₄, 443K)" },
      { label: "Copper Vapor (573 K)", value: "1° → Aldehyde | 2° → Ketone | 3° → Alkene!" },
      { label: "Neutral FeCl₃ + Phenol", value: "Violet complex (Alcohols give NO color!)" },
    ],
    howItWorks: [
      "Alcohol Classification Tests: Lucas reagent forms insoluble RCl turbidity via carbocation (3° > 2° > 1°); Victor Meyer converts ROH → RI → RNO₂ → HNO₂ yielding nitrolic acid (1° blood-red), pseudonitrol (2° blue), or no reaction (3° colorless).",
      "Acidity of Alcohols vs. Phenols: Alcohols are weaker acids than water (except CH₃OH slightly stronger!) because +I alkyl destabilizes RO⁻. Phenols are ~10⁶× stronger (pKa ~10) because phenoxide ion C₆H₅O⁻ delocalizes negative charge onto o/p ring carbons—dissolving in NaOH, though NOT NaHCO₃!",
      "Ethanol Dehydration Temperature Control: Excess ethanol + conc. H₂SO₄ at 413 K (140°C) gives Diethyl ether; at 443 K (170°C) gives Ethene!",
      "Phenol Electrophilic Activation: −OH strongly activates ring so Br₂/water gives immediate white 2,4,6-tribromophenol ppt (while Br₂/CS₂ at 273 K gives monobromo); dil. HNO₃ gives o- (steam-volatile) & p-nitrophenol; conc. HNO₃ gives Picric Acid (2,4,6-trinitrophenol).",
      "Williamson Ether Synthesis & HI Cleavage: R–ONa + R'–X → R–O–R' (SN2: R'–X MUST be 1° or CH₃, never 3°!). Cleavage with cold/hot HI puts I⁻ on the LESS hindered alkyl unless a 3° carbocation forms (e.g., (CH₃)₃C−O−CH₃ + HI → (CH₃)₃CI + CH₃OH!).",
    ],
    types: [
      {
        name: "Victor Meyer Test (RBC Rule: 1° Red, 2° Blue, 3° Colorless)",
        formula: "ROH —(P+I₂)→ RI —(AgNO₂)→ RNO₂ —(HNO₂/KOH)→ 1° Red | 2° Blue | 3° Colorless",
        description:
          "1° forms blood-red nitrolic acid salt; 2° forms blue pseudonitrol; 3° shows no reaction with HNO₂ and stays colorless.",
      },
      {
        name: "Kolbe-Schmitt & Reimer-Tiemann Reactions",
        formula: "PhONa + CO₂ → Salicylic Acid (o-HOC₆H₄COOH)  |  PhOH + CHCl₃/NaOH → Salicylaldehyde",
        description:
          "Kolbe introduces −COOH (→ Aspirin with Ac₂O). Reimer-Tiemann introduces −CHO ortho to −OH via dichlorocarbene (:CCl₂) intermediate!",
      },
      {
        name: "Oxidation Control (PCC vs K₂Cr₂O₇/KMnO₄)",
        formula: "RCH₂OH + PCC → RCHO  |  + K₂Cr₂O₇/H⁺ → RCOOH  |  3° ROH + Cu(573K) → Alkene",
        description:
          "PCC (Pyridinium chlorochromate in CH₂Cl₂) stops 1° ROH cleanly at Aldehyde; Acidified K₂Cr₂O₇ or KMnO₄ oxidizes 1° ROH all the way to Carboxylic Acid.",
      },
      {
        name: "Fermentation of Ethanol & Methanol Toxicity",
        formula: "C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆ —(Zymase)→ 4C₂H₅OH + 4CO₂↑",
        description:
          "Invertase hydrolyzes sucrose → glucose + fructose; Zymase ferments glucose → ethanol + CO₂. Denatured spirit adds toxic CH₃OH + pyridine + CuSO₄.",
      },
    ],
    overview:
      "Alcohols, phenols, and ethers center on O–H vs. C–O reactivity: phenols show benzene-ring activation and phenoxide acidity, alcohols depend on 1°/2°/3° carbocation vs steric kinetics, and ethers undergo SN2 Williamson formation and acid HI cleavage.",
    keyPrinciples: [
      "Phenol dissolves in aq. NaOH (forming NaOPh) but does NOT evolve CO₂ from aq. NaHCO₃ (unlike RCOOH or Picric acid!).",
      "Substituted phenol acidity: p-nitrophenol > o-nitrophenol (intramolecular H-bond slightly lowers) > m-nitrophenol > phenol > p-cresol.",
      "Williamson synthesis of tert-butyl methyl ether MUST use Sodium tert-butoxide ((CH₃)₃CONa) + CH₃Br, NOT CH₃ONa + (CH₃)₃CBr (which gives 2-methylpropene elimination!).",
      "Diphenyl ether cannot be made directly from PhONa + PhCl under mild conditions due to C–Cl partial double bond.",
    ],
    concepts: [
      {
        name: "Cumene Hydroperoxide Phenol Synthesis",
        formula: "C₆H₅CH(CH₃)₂ + O₂ → Cumene hydroperoxide —(H₃O⁺)→ Phenol + Acetone",
        explanation:
          "The predominant modern industrial route co-producing valuable phenol and acetone cleanly.",
        examNote:
          "Memorize both products: Phenol + Propanone (Acetone)!",
      },
      {
        name: "Temperature-Dependent H₂SO₄ Ethanol Reaction",
        formula: "C₂H₅OH + H₂SO₄ —(413 K, excess EtOH)→ C₂H₅OC₂H₅  |  —(443 K)→ CH₂=CH₂ + H₂O",
        explanation:
          "Lower temperature favors bimolecular SN2 ether formation; higher temperature favors E2/E1 alkene elimination.",
      },
      {
        name: "Ether Hydroiodic Acid (HI) Cleavage Mechanism",
        formula: "CH₃OCH₂CH₃ + HI (cold) → CH₃I + C₂H₅OH  |  (CH₃)₃C–O–CH₃ + HI → (CH₃)₃C–I + CH₃OH",
        explanation:
          "1°/2° ethers follow SN2 (I⁻ hits smaller carbon); 3°/benzyl/allyl ethers follow SN1 (I⁻ hits stable 3°/benzyl carbocation!). Excess hot HI converts ALL alcohol to RI.",
      },
      {
        name: "Salicylic Acid Derivatives (Aspirin & Methyl Salicylate)",
        formula: "Salicylic Acid + (CH₃CO)₂O/H⁺ → Aspirin  |  + CH₃OH/H⁺ → Oil of Wintergreen",
        explanation:
          "Classic medicinal esterifications featured in NEB Class 12 board exams.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "CO + 2H₂ —(ZnO·Cr₂O₃, 573 K, 200 atm)→ CH₃OH;  C₆H₅OH + 3Br₂(aq) → 2,4,6-tribromophenol↓",
      unitsAndConditions:
        "Ethers are stored with FeSO₄ or dark bottles to avoid explosive peroxide formation on air exposure.",
      laboratoryAndIndustrialApplications:
        "Bioethanol fuel, antiseptic phenols/dettol, aspirin analgesics, diethyl ether anesthesia/solvent, and epoxy/bakelite resins.",
    },
    mechanismAndConditionNotes:
      "When heating 3° alcohols with Cu at 573 K (300°C), do NOT write a ketone/aldehyde — 3° alcohols have no α-H so they undergo DEHYDRATION to an alkene!",
    commonMistakes: [
      "Trying to react NaOCH₃ + (CH₃)₃C–Br to get tert-butyl methyl ether — strong base NaOCH₃ forces E2 elimination into isobutylene!",
      "Saying phenol liberates CO₂ with NaHCO₃ — phenol is weaker than carbonic acid (H₂CO₃), so it dissolves in NaOH only (whereas Picric acid & RCOOH DO fizz with NaHCO₃!).",
      "Predicting that anisole (C₆H₅–O–CH₃) + HI gives iodobenzene + methanol — C(sp²)–O bond never breaks in SN2, so products are ALWAYS Phenol (C₆H₅OH) + CH₃I!",
      "Confusing Reimer-Tiemann product (salicylaldehyde, using CHCl₃) with Kolbe product (salicylic acid, using CO₂).",
    ],
    quickFacts: [
      "Anisole + HI ALWAYS gives Phenol + CH₃I (never iodobenzene).",
      "Neutral FeCl₃ gives violet color with phenol; Br₂ water gives white precipitate of 2,4,6-tribromophenol.",
      "Order of acidity: Picric acid (pKa 0.4) > RCOOH (~4.8) > H₂CO₃ (6.4) > Phenol (10.0) > CH₃OH (15.5) > H₂O (15.7) > C₂H₅OH (16).",
      "Methanol (wood spirit) causes blindness and death if ingested; ethanol antidote competitively inhibits alcohol dehydrogenase.",
    ],
  },
  {
    id: "aldehydes-ketones-carboxylic",
    name: "Aldehydes, Ketones & Carboxylic Acids/Derivatives",
    domain: "Organic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Nucleophilic addition, Aldol, Cannizzaro, Haloform, Tollens/Fehling, HVZ & acyl reactivity",
    image: "/images/chemistry/aldehydes-ketones-carboxylic.svg",
    heroFormula: "HCHO > RCHO > R₂CO  |  Aldol (α-H) vs Cannizzaro (no α-H)  |  Tollens [Ag(NH₃)₂]⁺",
    whatIsIt:
      "Covers carbonyl group reactivity (nucleophilic addition vs. α-C–H enolate chemistry), diagnostic tests distinguishing aldehydes from ketones, and carboxylic acids plus acid chlorides, anhydrides, esters, and amides.",
    whereApplied:
      "Applies to Tollens' silver mirror & Fehling's copper tests, Aldol/Cannizzaro/Perkin/Clemmensen/Wolff-Kishner named reactions, and ester/soap saponification.",
    purpose:
      "To predict carbonyl addition rates, α-H condensation vs disproportionation paths, reduction selectivity, and acid derivative interconversions.",
    keyMetrics: [
      { label: "Nucleophilic Addition Reactivity", value: "HCHO > CH₃CHO > PhCHO > CH₃COCH₃ > PhCOCH₃" },
      { label: "Aldol Condensation Condition", value: "Requires ≥ 1 α-H + dil. NaOH" },
      { label: "Cannizzaro Reaction Condition", value: "NO α-H (HCHO, PhCHO, Me₃CCHO) + 50% NaOH" },
      { label: "Tollens vs. Fehling (PhCHO)", value: "Tollens (+) Silver mirror | Fehling (−) NO red ppt!" },
      { label: "Clemmensen vs. Wolff-Kishner", value: "Zn-Hg/HCl (acidic)  |  NH₂NH₂/KOH (basic) → −CH₂−" },
      { label: "Acyl Derivative Reactivity", value: "RCOCl > (RCO)₂O > RCOOR' > RCONH₂" },
    ],
    howItWorks: [
      "Carbonyl Nucleophilic Addition: sp² planar C=O has partial + charge on carbon; sterically smaller and less +I aldehydes react faster than ketones. HCN, NaHSO₃ (white crystalline adduct for purification), NH₂OH (oxime), NH₂NHPh, and 2,4-DNP (yellow-orange Brady's test) add cleanly.",
      "Aldehydes vs. Ketones Diagnostics: 2,4-DNP detects BOTH aldehydes & ketones; Tollens' [Ag(NH₃)₂]⁺ gives silver mirror with ALL aldehydes (aliphatic + aromatic!); Fehling's (Cu²⁺ tartrate) & Benedict's (Cu²⁺ citrate) reduce to red Cu₂O with aliphatic aldehydes ONLY (aromatic PhCHO fails!).",
      "α-Hydrogen Enolate Chemistry (Aldol): Aldehydes/ketones with α-H form resonance-stabilized carbanions in dil. NaOH, attacking a second carbonyl to yield β-hydroxy carbonyl (aldol/ketol), dehydrating on warming to α,β-unsaturated enal.",
      "Cannizzaro Disproportionation: Aldehydes lacking α-H (HCHO, CCl₃CHO, C₆H₅CHO) undergo simultaneous oxidation and reduction in 50% KOH/NaOH into carboxylate salt + primary alcohol (Crossed Cannizzaro with HCHO always oxidizes HCHO → HCOO⁻!).",
      "Carboxylic Acids & Derivatives: Dimeric H-bonding gives higher b.p. than same-mass alcohols! Decarboxylation (soda lime), HVZ (α-halogenation with X₂/red P), and Nucleophilic Acyl Substitution governed by leaving-group ability.",
    ],
    types: [
      {
        name: "Key Named Preparations of Aldehydes/Ketones",
        formula: "Rosenmund: RCOCl + H₂/Pd-BaSO₄ → RCHO  |  Etard: PhCH₃ + CrO₂Cl₂ → PhCHO",
        description:
          "Rosenmund (RCOCl → RCHO, poisoned by S/quinoline); Stephen (RCN + SnCl₂/HCl → RCHO); Etard (PhCH₃ → PhCHO); Gattermann-Koch (C₆H₆ + CO + HCl/AlCl₃ → PhCHO).",
      },
      {
        name: "Acid- vs. Base-Sensitive Carbonyl Reduction (>C=O → −CH₂−)",
        formula: "Clemmensen: Zn-Hg/conc.HCl  |  Wolff-Kishner: NH₂NH₂/KOH, ethylene glycol",
        description:
          "Clemmensen works in strong acid (avoid acid-sensitive −OH/C=C); Wolff-Kishner works in strong base (avoid base-sensitive −COOR/−X).",
      },
      {
        name: "Hell-Volhard-Zelinsky (HVZ) & Esterification",
        formula: "RCH₂COOH + X₂/Red P → RCH(X)COOH  |  RCOOH + R'–¹⁸OH ⇌ RCO–¹⁸OR' + H₂O",
        description:
          "HVZ replaces α-H with Br/Cl; Fischer esterification breaks C–OH of the carboxylic acid and O–H of the alcohol!",
      },
      {
        name: "Formic Acid (HCOOH) Anomaly",
        formula: "HCOOH + 2[Ag(NH₃)₂]⁺ + 2OH⁻ → 2Ag↓ (Silver Mirror) + CO₂ + ... ",
        description:
          "Contains BOTH −COOH and an aldehydic H–C=O motif, so unlike acetic acid, Formic Acid REDUCES Tollens' reagent, Fehling's solution, and HgCl₂ (decolorizes KMnO₄)!",
      },
    ],
    overview:
      "Carbonyl chemistry contrasts fast nucleophilic addition at the electrophilic C=O carbon with α-carbon enolate reactivity, while carboxylic acids form hydrogen-bonded dimers and undergo leaving-group-controlled acyl substitutions.",
    keyPrinciples: [
      "Aldol requires α-hydrogen; Cannizzaro requires ABSENCE of α-hydrogen.",
      "Acidity of Substituted Benzoic Acids: ortho-substituted benzoic acids are almost always STRONGER than benzoic acid due to steric inhibition of resonance ('Ortho Effect', except p-nitro comparison). Electron-withdrawing groups (−NO₂, −Cl) boost acidity.",
      "Haloform test (I₂/NaOH → yellow CHI₃) is positive ONLY for CH₃−CO− (ethanal, methyl ketones, 2-alkanones) and CH₃CH(OH)− (ethanol, 2-alkanols).",
      "Acyl derivative nucleophilic substitution order tracks leaving-group basicity: Cl⁻ (weakest base, best LG) > RCOO⁻ > RO⁻ > NH₂⁻.",
    ],
    concepts: [
      {
        name: "Aldol vs. Cross-Aldol & Perkin Reaction",
        formula: "2 CH₃CHO —(dil. NaOH)→ CH₃CH(OH)CH₂CHO —(Δ)→ CH₃CH=CHCHO (Crotonaldehyde)",
        explanation:
          "Self-aldol of acetaldehyde gives 3-hydroxybutanal then but-2-enal; Perkin heats PhCHO + (CH₃CO)₂O/CH₃COONa → Cinnamic acid.",
        examNote:
          "Formaldehyde (HCHO) with dil. NaOH cannot do Aldol; with 50% NaOH it gives Cannizzaro (CH₃OH + HCOONa).",
      },
      {
        name: "Carboxylic Acid Strength Benchmarks",
        formula: "CF₃COOH > CCl₃COOH > HCOOH (pKa 3.75) > C₆H₅COOH (4.2) > CH₃COOH (4.76) > CH₃CH₂COOH",
        explanation:
          "Electron-donating +I methyl makes acetic acid weaker than formic acid; electron-withdrawing −I halogens drastically boost strength.",
      },
      {
        name: "Ammonia + RCOOH & Hofmann / Dehydration",
        formula: "RCOOH + NH₃ → RCOONH₄ —(Δ)→ RCONH₂ —(P₄O₁₀/Δ)→ R–C≡N",
        explanation:
          "Strong dehydration of primary amides with P₂O₅ or SOCl₂ gives nitriles; LiAlH₄ reduces amides to 1° amines (same carbons!), whereas Br₂/KOH gives Hofmann 1° amine (1 fewer carbon!).",
      },
      {
        name: "Schiff's, Tollens', Fehling's & Sodium Bicarbonate",
        formula: "RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂↑ (Effervescence distinguishes acids from phenols!)",
        explanation:
          "Fehling's A (aq. CuSO₄) + Fehling's B (alkaline Rochelle salt, Na-K tartrate) turns brick-red Cu₂O with aliphatic aldehydes.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "6HCHO + 4NH₃ → (CH₂)₆N₄ (Urotropine) + 6H₂O;  Ca(CH₃COO)₂ —(dry dist.)→ CH₃COCH₃ + CaCO₃",
      unitsAndConditions:
        "Formalin = 40% aqueous HCHO solution; Glacial acetic acid = pure anhydrous CH₃COOH (freezes at 16.6°C); Vinegar = 6–10% acetic acid.",
      laboratoryAndIndustrialApplications:
        "Bakelite/urotropine resins, nail-polish acetone, aspirin/esters, perfume flavorings, and polyamide nylon intermediates.",
    },
    mechanismAndConditionNotes:
      "Formaldehyde + Ammonia does NOT give an imine — it condenses into crystalline hexamethylenetetramine (Urotropine, (CH₂)₆N₄, urinary antiseptic)!",
    commonMistakes: [
      "Saying Benzaldehyde gives a positive Fehling's test — Benzaldehyde gives Tollens' silver mirror (+) ONLY, and FAILS Fehling's/Benedict's tests!",
      "Saying Acetophenone (PhCOCH₃) fails Haloform — Acetophenone HAS a CH₃−CO− group, so it gives a POSITIVE iodoform test (yellow CHI₃ + PhCOONa); Benzophenone (PhCOPh) fails!",
      "Thinking Formic acid does not reduce Tollens' reagent — Formic acid (H−COOH) has a free −CHO motif and DOES give a silver mirror!",
      "Reducing RCOOH with NaBH₄ — NaBH₄ reduces aldehydes/ketones ONLY; LiAlH₄ is required to reduce carboxylic acids and esters to alcohols!",
    ],
    quickFacts: [
      "LiAlH₄ reduces RCOOH, RCOOR', RCOCl, RCONH₂, RCHO, R₂CO; NaBH₄ reduces ONLY RCHO, R₂CO, and RCOCl!",
      "Urotropine + fuming HNO₃ gives RDX explosive.",
      "Boiling point of CH₃COOH (118°C) exceeds 1-propanol (97°C) due to cyclic 8-membered double H-bonded dimers.",
      "Esters have sweet fruity odors (ethyl acetate, isoamyl acetate banana, methyl salicylate wintergreen).",
    ],
  },
  {
    id: "amines-nitro-diazonium",
    name: "Nitro Compounds, Amines & Diazonium Salts",
    domain: "Organic Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Gabriel phthalimide, Hofmann bromamide, Hinsberg test, aniline basicity, carbylamine & azo dyes",
    image: "/images/chemistry/amines-nitro-diazonium.svg",
    heroFormula: "PhNO₂ —(Sn/HCl)→ PhNH₂ —(NaNO₂/HCl, 0–5°C)→ PhN₂⁺Cl⁻  |  Me₂NH > MeNH₂ > Me₃N",
    whatIsIt:
      "Covers aliphatic & aromatic nitro reductions (medium-dependent!), classification & preparation of 1°, 2°, 3° amines, basicity comparisons, diagnostic Hinsberg & carbylamine tests, and versatile Arenediazonium (ArN₂⁺Cl⁻) syntheses.",
    whereApplied:
      "Applies to industrial azo dyes, aniline/sulfa-drug preparation, ascending/descending carbon chains, and fluorobenzene (Balz-Schiemann).",
    purpose:
      "To convert nitro compounds into targeted intermediates, distinguish 1°/2°/3° amines cleanly, and use diazonium couplings to functionalize aromatic rings.",
    keyMetrics: [
      { label: "Nitrobenzene Reductions", value: "Sn/HCl → PhNH₂ | Zn/NH₄Cl → PhNHOH | Zn/NaOH → PhNHNHPh" },
      { label: "Gas-Phase Amine Basicity", value: "3° > 2° > 1° > NH₃  (strictly +I inductive order)" },
      { label: "Aqueous Methylamine Basicity", value: "2° (Me₂NH) > 1° (MeNH₂) > 3° (Me₃N) > NH₃" },
      { label: "Aqueous Ethylamine Basicity", value: "2° (Et₂NH) > 3° (Et₃N) > 1° (EtNH₂) > NH₃" },
      { label: "Diazotization Temp", value: "0–5°C (273–278 K, NaNO₂ + HCl; decomposes >5°C!)" },
      { label: "Hinsberg Reagent", value: "Benzenesulfonyl chloride (C₆H₅SO₂Cl)" },
    ],
    howItWorks: [
      "Medium-Controlled Nitrobenzene Reduction: Acidic (Fe/HCl or Sn/HCl — commercial route) reduces PhNO₂ all the way to Aniline; Neutral (Zn + NH₄Cl) stops at Phenylhydroxylamine (PhNHOH); Alkaline gives azoxy/azo/hydrazobenzene.",
      "Clean Primary Amine Syntheses (Avoiding Quaternary Mix): Gabriel Phthalimide gives pure ALIPHATIC 1° amines (fails for aniline!); Hofmann Bromamide (RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃) steps down 1 carbon; Mendius reduces RCN → RCH₂NH₂.",
      "Hinsberg Amine Classification: C₆H₅SO₂Cl + 1° amine → sulfonamide soluble in KOH (retains acidic N–H!); + 2° amine → sulfonamide INSOLUBLE in KOH (no N–H); + 3° amine → no reaction (dissolves in HCl).",
      "Amine Basicity & Aniline Protection: Aliphatic amines (pKb ~3–4) are stronger bases than NH₃, while Aniline (pKb ~9.4) is much weaker due to lone-pair delocalization into benzene. Acetylation (Ac₂O → Acetanilide) moderates aniline for monobromination/mononitration!",
      "Arenediazonium Reactions (ArN₂⁺Cl⁻ at 0–5°C): Sandmeyer (Cu₂Cl₂/Cu₂Br₂/CuCN → ArCl/ArBr/ArCN), Gattermann (Cu powder), Balz-Schiemann (HBF₄/Δ → ArF), H₃PO₂/EtOH → Benzene, Warm H₂O → Phenol, Coupling with Phenol/Aniline → vibrant Azo Dyes!",
    ],
    types: [
      {
        name: "Primary, Secondary & Tertiary Amine Tests",
        formula: "1°: RNH₂ + CHCl₃ + 3KOH → RNC  |  Hinsberg: C₆H₅SO₂Cl  |  2° + HNO₂ → R₂N–N=O",
        description:
          "Carbylamine detects ONLY 1° aliphatic & aromatic amines. Nitrous acid (HNO₂ at 0–5°C): 1° aliphatic → N₂↑ + ROH; 1° aromatic → stable ArN₂⁺Cl⁻; 2° → yellow oily N-nitrosamine.",
      },
      {
        name: "Aniline Nitration Surprise (47% Meta!)",
        formula: "PhNH₂ + H⁺ → PhNH₃⁺ (meta-directing!)  ⟹  51% p-, 47% m-, 2% o-NO₂C₆H₄NH₂",
        description:
          "In conc. HNO₃ + conc. H₂SO₄, protonated anilinium ion PhNH₃⁺ directs meta! Acetylate aniline with Ac₂O first to obtain pure p-nitroaniline cleanly.",
      },
      {
        name: "Azo Dye Coupling pH Rules",
        formula: "PhN₂⁺Cl⁻ + PhOH (pH 9–10) → Orange Dye  |  + PhNH₂ (pH 4–5) → Yellow Dye",
        description:
          "Phenol couples in mildly ALKALINE medium (pH 9–10) giving p-hydroxyazobenzene (orange); Aniline couples in mildly ACIDIC medium (pH 4–5) giving p-aminoazobenzene (yellow).",
      },
      {
        name: "Hofmann Mustard Oil Reaction (1° Amine)",
        formula: "R–NH₂ + CS₂ + HgCl₂ → R–N=C=S (Mustard oil odor) + HgS↓ + 2HCl",
        description:
          "1° amine heated with CS₂ followed by HgCl₂ gives alkyl isothiocyanate (R–N=C=S) having a pungent mustard-oil odor.",
      },
    ],
    overview:
      "Nitrogen organics highlight how electron lone-pair availability governs basicity (aqueous solvation vs gas phase), why aniline needs acetylation before EAS, and how 0–5°C diazonium salts unlock nearly every aromatic substituent.",
    keyPrinciples: [
      "Gabriel phthalimide CANNOT synthesize Aniline because aryl halides (PhCl/PhBr) do not undergo SN2 attack by potassium phthalimide.",
      "Aniline is an exception to Friedel-Crafts alkylation/acylation because AlCl₃ forms a Lewis adduct with −NH₂ nitrogen.",
      "Direct bromination of aniline with Br₂/H₂O immediately precipitates white 2,4,6-tribromoaniline; acetylating aniline first with Ac₂O gives pure p-bromoaniline cleanly.",
      "Mulliken-Barker test detects nitrobenzene via Zn/NH₄Cl → PhNHOH + Tollens' reagent → silver mirror!",
    ],
    concepts: [
      {
        name: "Hofmann Bromamide Degradation",
        formula: "R–CONH₂ + Br₂ + 4KOH → R–NH₂ + K₂CO₃ + 2KBr + 2H₂O",
        explanation:
          "Eliminates the carbonyl carbon cleanly (step-down reaction) with retention of stereochemistry on migrating R.",
        examNote:
          "Consumes exactly 4 moles of KOH (or NaOH) per mole of amide + Br₂!",
      },
      {
        name: "Diazonium Sandmeyer & Reduction Toolkit",
        formula: "ArN₂⁺Cl⁻ + CuCl/HCl → ArCl  |  + KI → ArI  |  + HBF₄/Δ → ArF  |  + H₃PO₂ → ArH",
        explanation:
          "Best laboratory bridge from Benzene → Nitrobenzene → Aniline → Diazonium → virtually any functional group.",
      },
      {
        name: "Aniline vs. Alkylamine vs. Pyridine Basicity",
        formula: "R₂NH > RNH₂ > NH₃ > Pyridine > C₆H₅NH₂ > (C₆H₅)₂NH",
        explanation:
          "In aniline, lone pair resonates into ring; in pyridine, sp² lone pair stays outside the 6π aromatic sextet so it remains moderately basic!",
      },
      {
        name: "Azo Coupling Colored Dyes",
        formula: "PhN₂⁺Cl⁻ + C₆H₅OH (OH⁻) → p-HO–C₆H₄–N=N–Ph (Orange)  |  + PhNH₂ (H⁺) → Yellow",
        explanation:
          "Electrophilic substitution where weak electrophile PhN₂⁺ attacks strongly activated phenol/aniline rings at the para position.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "PhNO₂ + 6[H] —(Sn/HCl)→ PhNH₂ + 2H₂O;  PhNH₂ + NaNO₂ + 2HCl —(0–5°C)→ PhN₂⁺Cl⁻ + NaCl + 2H₂O",
      unitsAndConditions:
        "Diazotization MUST stay between 0–5°C (273–278 K); above 5°C, ArN₂⁺ hydrolyzes into Phenol + N₂↑.",
      laboratoryAndIndustrialApplications:
        "Azo textile dyes, paracetamol (acetaminophen from p-aminophenol), polyurethane foams, sulfonamide antibiotics, and nylon-6,6 (hexamethylenediamine).",
    },
    mechanismAndConditionNotes:
      "Always distinguish aliphatic vs. aromatic diazonium salts: Ethylamine + NaNO₂/HCl produces unstable C₂H₅N₂⁺ that collapses immediately even at 0°C into C₂H₅OH + N₂↑; Aniline forms resonance-stabilized PhN₂⁺Cl⁻ at 0–5°C.",
    commonMistakes: [
      "Thinking Gabriel Phthalimide can prepare Aniline — it only makes 1° aliphatic amines!",
      "Saying ethylamine gives the same aqueous basicity order as methylamine — for methyl, 2° > 1° > 3°; for ethyl, 2° > 3° > 1°!",
      "Expecting pure para-nitroaniline directly from Aniline + HNO₃/H₂SO₄ — protonated −NH₃⁺ gives 47% meta-nitroaniline unless protected as acetanilide!",
      "Running Carbylamine test on 2° or 3° amines — ONLY 1° amines (aliphatic or aromatic) give foul isocyanide.",
    ],
    quickFacts: [
      "Both CH₃NH₂ and C₆H₅NH₂ give positive Carbylamine test (CHCl₃ + alc. KOH → R−NC).",
      "Hinsberg test reagent is Benzenesulfonyl chloride (C₆H₅SO₂Cl).",
      "Aliphatic amines dissolve in HCl, turn red litmus blue, and are stronger bases than ammonia.",
      "p-Nitroaniline is less basic than aniline, whereas p-toluidine (p-CH₃) is more basic than aniline.",
    ],
  },
  {
    id: "biomolecules-polymers-applied",
    name: "Biomolecules, Polymers & Applied Chemistry",
    domain: "Applied & Biomolecules",
    gradeLevel: "Class 11 & 12",
    subtitle: "Carbohydrates, proteins, DNA/RNA, Nylon/Bakelite/PVC polymers, cement, pulp/paper, fertilizers & drugs",
    image: CHEMISTRY_IMAGES.biomoleculesAtlas,
    heroFormula: "C₆H₁₂O₆ (α +112° ↔ +52.5° ↔ β +19°)  |  DNA: A=T, G≡C  |  Urea: CO(NH₂)₂ (46.6% N)",
    whatIsIt:
      "Unites bio-organic macromolecules (monosaccharides, glycosidic linkages, amino acids, peptide chains, enzymes, vitamins, DNA/RNA base pairing) with synthetic polymerization and NEB Applied Chemistry (cement, paper/pulp, fertilizers, pharmaceuticals, pesticides, nuclear chemistry).",
    whereApplied:
      "Applies to clinical biochemistry tests (Benedict, Biuret, Ninhydrin), polymer recycling/monomers, Nepal cement & paper industries, NPK fertilizers, and medicinal pharmacology.",
    purpose:
      "To identify biomolecular linkages/reducing sugars, match polymers to exact monomers, and master NEB Class 11 & 12 industrial & pharmaceutical chemistry.",
    keyMetrics: [
      { label: "Reducing vs. Non-Reducing Sugars", value: "Glucose, Fructose, Maltose, Lactose (+) | Sucrose (−)" },
      { label: "Protein Zwitterion Point", value: "Isoelectric Point (pI, zero net migration)" },
      { label: "DNA Complementary Bases", value: "A = T (2 H-bonds),  G ≡ C (3 H-bonds)" },
      { label: "Nylon-6,6 Monomers", value: "Hexamethylenediamine + Adipic acid (Condensation)" },
      { label: "Natural Rubber Monomer", value: "cis-1,4-Polyisoprene (Vulcanized with 3–5% S)" },
      { label: "Urea Nitrogen Content", value: "NH₂CONH₂ = 46.6% N (Highest solid N-fertilizer)" },
    ],
    howItWorks: [
      "Carbohydrates & Reducing Action: Glucose (aldohexose) and Fructose (ketohexose, enolizes in base) both reduce Tollens' & Fehling's! Sucrose (α-D-glucose C1 – β-D-fructose C2 glycosidic bond) has NO free hemiacetal/hemiketal, so sucrose is NON-REDUCING (inversion changes [α] from +66.5° to −20°!).",
      "Amino Acids, Peptides & Proteins: 20 standard α-amino acids exist as dipolar zwitterions (H₃N⁺–CHR–COO⁻); peptide (−CONH−) bonds build 1° sequence, H-bonds stabilize 2° α-helix/β-pleated sheet, S–S/ionic/hydrophobic forces fold 3° globular proteins (enzymes, denatured by heat/acid).",
      "Nucleic Acids (DNA vs. RNA): Nucleoside = Sugar + Base; Nucleotide = Sugar + Base + Phosphate via 3'→5' phosphodiester bonds. DNA has 2-deoxyribose + A,G,C,T (double helix); RNA has ribose + A,G,C,U (single strand).",
      "Addition vs. Condensation Polymers: Addition polymers assemble unsaturated monomers without loss (Polythene, PVC, Teflon CF₂=CF₂, Polystyrene, Buna-S, Neoprene); Condensation polymers eliminate H₂O/CH₃OH (Nylon-6,6, Nylon-6 caprolactam, Dacron/Terylene, Bakelite phenol + formaldehyde).",
      "NEB Industrial & Medicinal Applied Chemistry: Cement (CaCO₃ + clay clinker + 2–3% gypsum), Paper/Pulp (Kraft sulfate/sulfite digestion + bleaching), Fertilizers (Urea from NH₃ + CO₂, Triple Superphosphate Ca(H₂PO₄)₂), and Drugs (Analgesics/Antipyretics Aspirin & Paracetamol, Antibiotics Penicillin/Amoxicillin).",
    ],
    types: [
      {
        name: "Polysaccharides: Starch, Cellulose & Glycogen",
        formula: "Starch / Glycogen: (C₆H₁₀O₅)_n (α-1,4 / α-1,6)  |  Cellulose: β-1,4-D-Glucose",
        description:
          "Starch = α-D-glucose (Amylose linear + Amylopectin branched). Glycogen = animal starch (more branched). Cellulose = linear β-1,4-glucose (structural plant wall, indigestible by humans).",
      },
      {
        name: "Fat-Soluble vs. Water-Soluble Vitamins",
        formula: "Fat: A, D, E, K (stored in liver)  |  Water: B-complex, C (C₆H₈O₆, Ascorbic acid)",
        description:
          "Fat-soluble: A (retinol, night blindness), D (calciferol, rickets), E (tocopherol), K (clotting). Water-soluble (not stored except B₁₂ Co-complex!): B-complex & C (scurvy).",
      },
      {
        name: "Synthetic & Biodegradable Polymers",
        formula: "PTFE: (−CF₂−CF₂−)_n  |  Nylon-6,6  |  Bakelite  |  PHBV (Biodegradable)",
        description:
          "Buna-S (1,3-butadiene + styrene); Buna-N (butadiene + acrylonitrile); Bakelite (phenol + formaldehyde); Biodegradable PHBV & Nylon-2-nylon-6.",
      },
      {
        name: "Pharmaceutical Drug Classes",
        formula: "Aspirin: C₉H₈O₄  |  Paracetamol: C₈H₉NO₂  |  Chloroxylenol (C₈H₉ClO, Dettol)",
        description:
          "Antipyretic/Analgesic (Paracetamol, Aspirin); Narcotic (Morphine); Antiseptic vs Disinfectant (0.2% vs 1% C₆H₅OH; Dettol = chloroxylenol + terpineol); Antibiotics (Penicillin, Chloramphenicol).",
      },
    ],
    overview:
      "Connects living chemistry (sugars, proteins, enzymes, DNA, vitamins) with macromolecular polymer synthesis and real-world NEB industries (cement, paper, fertilizers, agrochemicals, and medicine).",
    keyPrinciples: [
      "Mutarotation: Freshly dissolved α-D-glucose (+112°) and β-D-glucose (+19°) equilibrate in water to +52.5° via open-chain aldehyde ring-opening.",
      "Protein denaturation destroys 2°, 3°, and 4° structures (coagulating egg white on boiling), leaving 1° peptide sequence intact.",
      "Vulcanization heats natural rubber with ~3–5% sulfur, introducing S–S cross-links for elasticity and strength; ~30% S gives hard Ebonite.",
      "Nuclear chemistry (NEB Applied): α-decay reduces A by 4, Z by 2; β⁻-decay keeps A constant, raises Z by 1; Carbon-14 dating (t₁/₂ = 5730 years) dates organic relics.",
    ],
    concepts: [
      {
        name: "Biomolecule Detection Tests",
        formula: "Proteins: Biuret (violet) & Ninhydrin (purple)  |  Starch: I₂ (deep blue)  |  Sugars: Molisch (violet ring)",
        explanation:
          "Biuret test requires at least TWO peptide linkages (−CONH−), so free single amino acids test negative while dipeptides/proteins test positive.",
        examNote:
          "Molisch test (α-naphthol + conc. H₂SO₄) is positive for ALL carbohydrates!",
      },
      {
        name: "Condensation Polymer Building Blocks",
        formula: "Terylene (Dacron): Ethylene glycol + Terephthalic acid  |  Bakelite: Phenol + HCHO",
        explanation:
          "Thermoplastics (PVC, Polythene, Polystyrene) soften on heating and remold; Thermosets (Bakelite, Urea-formaldehyde) cross-link permanently.",
      },
      {
        name: "Industrial Urea & Fertilizer Chemistry",
        formula: "2NH₃ + CO₂ ⇌ NH₂COONH₄ —(185°C, 150 atm)→ NH₂CONH₂ (Urea) + H₂O",
        explanation:
          "NPK labels denote % Nitrogen, % P₂O₅, and % K₂O. Ammonia + H₃PO₄ gives DAP (Diammonium phosphate).",
      },
      {
        name: "Nuclear Binding Energy & Radiocarbon Dating",
        formula: "k = (2.303 / t) log(N₀ / N)  |  t₁/₂(¹⁴C) = 5730 yr",
        explanation:
          "Beta emission converts neutron → proton + e⁻ + antineutrino; Positron (β⁺) converts proton → neutron.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "C₁₂H₂₂O₁₁ + H₂O —(invertase)→ C₆H₁₂O₆(glu) + C₆H₁₂O₆(fru);  Clinker Ca₂SiO₄ / Ca₃SiO₅ + Gypsum",
      unitsAndConditions:
        "Thermosetting Bakelite uses excess HCHO with acid/base; Novolac (linear paint resin) uses excess phenol with acid catalyst.",
      laboratoryAndIndustrialApplications:
        "Hetauda/Udayapur cement plants in Nepal, Bhrikuti pulp/paper bleaching, agricultural NPK/urea, surgical sutures (PHBV), and OTC paracetamol/aspirin.",
    },
    mechanismAndConditionNotes:
      "Even though Fructose is a ketose (ketone sugar), it gives positive Tollens' and Fehling's tests because basic aqueous reagent catalyzes Lobry de Bruyn–Alberda van Ekenstein tautomerism converting fructose partially into glucose/mannose!",
    commonMistakes: [
      "Thinking Fructose is a non-reducing sugar because it has a ketone — in alkaline Fehling/Tollens it tautomerizes to aldose and tests POSITIVE! Only Sucrose among common disaccharides is non-reducing.",
      "Confusing Nylon-6 (single monomer: Caprolactam) with Nylon-6,6 (two 6-C monomers: Hexamethylenediamine + Adipic acid).",
      "Saying human body stores Vitamin C — Vitamin C and B-complex (except B₁₂) are water-soluble and excreted in urine, needing daily intake.",
      "Thinking denaturation breaks peptide bonds — denaturation unfolds 2°/3° structure, whereas hydrolysis breaks 1° peptide bonds.",
    ],
    quickFacts: [
      "Sucrose = α-D-Glucose + β-D-Fructose (non-reducing); Maltose = 2 α-D-Glucose; Lactose = β-D-Galactose + β-D-Glucose.",
      "Buna-S = Butadiene + Styrene (Na catalyst); Teflon = Tetrafluoroethene (CF₂=CF₂); Orlon = Acrylonitrile (CH₂=CHCN).",
      "Aspirin is Acetylsalicylic acid (also acts as anti-platelet blood thinner); Paracetamol is N-acetyl-p-aminophenol.",
      "Vitamin B₁₂ (Cyanocobalamin) contains Cobalt (Co); Hemoglobin contains Fe²⁺; Chlorophyll contains Mg²⁺.",
    ],
  },
];
