import type { ChemistryTopic } from "./types";

export const PHYSICAL_CHEMISTRY_TOPICS: ChemistryTopic[] = [
  {
    id: "stoichiometry-mole-redox",
    name: "Stoichiometry, Mole Concept & Redox Reactions",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Laws of chemical combination, limiting reagent, oxidation number & redox balancing",
    image: "/images/chemistry/stoichiometry-mole-redox.svg",
    heroFormula: "n = w/M = V(STP)/22.4 L  |  N₁V₁ = N₂V₂  |  MnO₄⁻ → Mn²⁺ (n=5)",
    whatIsIt:
      "Stoichiometry is the quantitative relationship between reactants and products in balanced chemical equations using the mole (6.022 × 10²³ particles), coupled with oxidation-reduction electron accounting.",
    whereApplied:
      "Applies to all balanced chemical and ionic reactions, gas-volume calculations at STP/NTP, empirical formula determination, limiting reagent yields, and acid/base redox balancing.",
    purpose:
      "To calculate exact reactant masses, gas volumes, percentage purity, equivalent weights, and electron transfer counts in chemical reactions.",
    keyMetrics: [
      { label: "Avogadro Constant (N_A)", value: "6.022 × 10²³ mol⁻¹" },
      { label: "Molar Volume (STP, 0°C, 1 atm)", value: "22.4 L/mol (22.7 L at 1 bar)" },
      { label: "1 Faraday (F)", value: "96,485 C/mol (~96,500 C)" },
      { label: "Equivalent Weight (E)", value: "Molar Mass / n-factor" },
      { label: "KMnO₄ Eq. Wt (Acidic)", value: "M / 5 = 158 / 5 = 31.6 g/eq" },
      { label: "K₂Cr₂O₇ Eq. Wt (Acidic)", value: "M / 6 = 294 / 6 = 49.0 g/eq" },
    ],
    howItWorks: [
      "Mole Conversion Hub: Convert mass (w/M), gas volume at STP (V/22.4 L), or particle count (N/N_A) into moles n before comparing coefficients.",
      "Limiting Reagent Identification: Divide initial moles of each reactant by its stoichiometric coefficient; the smallest ratio belongs to the limiting reagent, which dictates maximum product yield.",
      "Oxidation Number Tracking: Assign oxidation states (H = +1 except metal hydrides −1; O = −2 except peroxides −1, superoxides −½, OF₂ +2; halogens −1 with metals).",
      "Ion-Electron (Half-Reaction) Method: Split into oxidation and reduction halves, balance central atoms, balance O with H₂O, balance H with H⁺ (or OH⁻ in base), equalize e⁻, and add.",
      "Law of Equivalence: In any reaction, gram-equivalents of every reactant consumed equal gram-equivalents of every product formed (N₁V₁ = N₂V₂).",
    ],
    types: [
      {
        name: "Empirical vs. Molecular Formula",
        formula: "MF = n × EF  |  n = M / EF Mass  |  M = 2 × V.D.",
        description:
          "Empirical formula gives the simplest whole-number atomic ratio; Molecular Formula = n × Empirical Formula where n = Molecular Mass / Empirical Mass (and M = 2 × Vapor Density).",
      },
      {
        name: "Combination, Decomposition & Displacement",
        formula: "2Mg + O₂ → 2MgO  |  2KClO₃ → 2KCl + 3O₂  |  Zn + CuSO₄ → ZnSO₄ + Cu",
        description:
          "Combination (2Mg + O₂ → 2MgO), Decomposition (2KClO₃ → 2KCl + 3O₂), and Displacement (Zn + CuSO₄ → ZnSO₄ + Cu) driven by reactivity series.",
      },
      {
        name: "Disproportionation & Comproportionation",
        formula: "Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O  |  P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻",
        description:
          "In disproportionation, the same element undergoes simultaneous oxidation and reduction (e.g., Cl₂(0) → Cl⁻(−1) + ClO⁻(+1); P₄(0) → PH₃(−3) + H₂PO₂⁻(+1)).",
      },
      {
        name: "Auto-oxidation & Intramolecular Redox",
        formula: "(NH₄)₂Cr₂O₇ → N₂↑ + Cr₂O₃ + 4H₂O  |  2H₂O₂ → 2H₂O + O₂",
        description:
          "Intramolecular redox occurs when different atoms in one compound oxidize and reduce simultaneously (e.g., Cr(+6) → Cr(+3) and N(−3) → N(0)).",
      },
    ],
    overview:
      "Stoichiometry anchors chemical arithmetic through the mole and limiting reagent concept, while redox balancing conserves both mass and charge across electron-transfer reactions.",
    keyPrinciples: [
      "Law of Conservation of Mass (Lavoisier) and Law of Definite Proportions (Proust) hold for ordinary stoichiometric chemical changes.",
      "Law of Multiple Proportions (Dalton): When two elements form multiple compounds, the mass ratios of one combining with fixed mass of the other are small whole numbers.",
      "Oxidation is loss of electrons (OIL, increase in oxidation number); Reduction is gain of electrons (RIG, decrease in oxidation number).",
      "Oxidizing agent gets reduced; Reducing agent gets oxidized.",
    ],
    concepts: [
      {
        name: "Molar Mass & Vapor Density Relation",
        formula: "M = 2 × V.D.  |  %Yield = (Actual Yield / Theoretical Yield) × 100",
        explanation:
          "Vapor density relative to H₂ gas equals half the molecular weight. Always compute theoretical yield from the limiting reagent.",
        examNote:
          "Avogadro's Law states equal volumes of gases at identical T and P contain equal numbers of molecules.",
      },
      {
        name: "n-Factor & Equivalent Weight Rules",
        formula: "n-factor = Δ(Oxidation State) per molecule  |  E = M / n-factor",
        explanation:
          "For KMnO₄: acidic medium MnO₄⁻ → Mn²⁺ (n=5, M/5); neutral/faintly alkaline MnO₄⁻ → MnO₂ (n=3, M/3); strongly alkaline MnO₄⁻ → MnO₄²⁻ (n=1, M).",
        examNote:
          "For H₃PO₄, H₃PO₃, and H₃PO₂, basicities are 3, 2, and 1 respectively—only O–H hydrogens are ionizable, not P–H hydrogens!",
      },
      {
        name: "Percentage Composition & Combustion Analysis",
        formula: "%C = (12/44) × (mass CO₂ / sample) × 100  |  %H = (2/18) × (mass H₂O / sample) × 100",
        explanation:
          "Determines carbon and hydrogen mass percentages directly from complete combustion products.",
      },
      {
        name: "Principle of Atom Conservation (POAC)",
        formula: "Moles of atom X in reactants = Moles of atom X in products",
        explanation:
          "Allows rapid multi-step stoichiometry problems without explicitly balancing intermediate reactions.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "n = w/M = V(STP)/22.4 = N/N_A;  n_eq = w/E = n × n-factor;  M = 2 × V.D.",
      unitsAndConditions:
        "Atomic mass unit 1 u = 1.6605 × 10⁻²⁷ kg; Molarity (mol/L) is temperature-dependent, whereas Molality (mol/kg) and Mole fraction (unitless) are temperature-independent.",
      laboratoryAndIndustrialApplications:
        "Pharmaceutical assay purity, industrial fertilizer synthesis yield optimization, rocket propellant oxidizer-to-fuel ratios, and COD/BOD water testing.",
    },
    mechanismAndConditionNotes:
      "When balancing redox equations in basic medium, add one OH⁻ to both sides for every H⁺ present at the end so H⁺ + OH⁻ combines into H₂O and cancels cleanly.",
    commonMistakes: [
      "Using the reactant with smaller mass instead of smaller (moles / stoichiometric coefficient) ratio as the limiting reagent.",
      "Assuming all hydrogens in oxoacids of phosphorus (H₃PO₃, H₃PO₂) are acidic: H₃PO₃ is dibasic (n=2) and H₃PO₂ is monobasic (n=1).",
      "Forgetting that KMnO₄ acts as M/5 only in acidic medium, but M/3 in neutral medium.",
      "Confusing 1 mole of O₂ molecules (32 g) with 1 mole of O atoms (16 g).",
    ],
    quickFacts: [
      "1 mole of electrons carries charge equal to 1 Faraday ≈ 96,500 C.",
      "In Caro's acid (H₂SO₅) and Marshall's acid (H₂S₂O₈), S oxidation state is +6 (not +8/+10) due to peroxide (−O−O−) linkage.",
      "F₂ never exhibits positive oxidation states; its oxidation number in compounds is always −1.",
      "Number of atoms in 12 g of ¹²C is exactly 1 mole (Avogadro's number).",
    ],
  },
  {
    id: "atomic-structure-quantum",
    name: "Atomic Structure & Quantum Mechanics",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Bohr hydrogen model, spectra, de Broglie waves, uncertainty & quantum numbers",
    image: "/images/chemistry/atomic-structure-quantum.svg",
    heroFormula: "E_n = −13.6(Z²/n²) eV  |  1/λ = R_H Z²(1/n₁² − 1/n₂²)  |  λ = h/mv",
    whatIsIt:
      "Atomic structure explains subatomic particle organization, quantized electronic energy levels in atoms, wave-particle duality of electrons, and the four quantum numbers defining atomic orbitals.",
    whereApplied:
      "Applies to single-electron hydrogenic species (H, He⁺, Li²⁺) in Bohr theory, and all multi-electron atoms in quantum mechanical orbital filling.",
    purpose:
      "To predict electronic configurations, atomic emission spectral lines, ionization energies, and magnetic properties of elements.",
    keyMetrics: [
      { label: "Bohr Radius (a₀)", value: "0.529 Å (0.0529 nm)" },
      { label: "Hydrogen Ground Energy", value: "−13.6 eV (−1312 kJ/mol)" },
      { label: "Rydberg Constant (R_H)", value: "109,677 cm⁻¹ (1.097 × 10⁷ m⁻¹)" },
      { label: "Angular Momentum (L)", value: "mvr = nh / (2π)" },
      { label: "Spin-Only Magnetic Moment", value: "μ = √(n(n + 2)) BM" },
      { label: "Max Electrons in Shell n", value: "2n² (Orbitals = n²)" },
    ],
    howItWorks: [
      "Subatomic Discovery & Nucleus: Rutherford's gold-foil alpha scattering established a tiny, dense, positively charged nucleus (~10⁻¹⁵ m) inside a ~10⁻¹⁰ m atom.",
      "Bohr Quantization: Electrons occupy stationary orbits where angular momentum is quantized (nh/2π); photons of energy ΔE = hc/λ are emitted/absorbed only on transitions.",
      "Matter Waves & Uncertainty: de Broglie wavelength λ = h/(mv) and Heisenberg Δx·Δp ≥ h/(4π) replace fixed classical orbits with probability clouds |ψ|² (orbitals).",
      "Quantum Number Addressing: Each electron has unique (n, l, m_l, m_s): n = shell size/energy, l = subshell shape (0..n−1), m_l = spatial orientation (−l..+l), m_s = spin (±½).",
      "Electronic Filling Rules: Apply Aufbau (n + l order), Pauli Exclusion (max 2 e⁻ with opposite spin per orbital), and Hund's Rule (maximize parallel spins in degenerate orbitals).",
    ],
    types: [
      {
        name: "Atomic Orbitals: s, p, d, f Shapes",
        formula: "l = 0(s: 1), 1(p: 3), 2(d: 5), 3(f: 7)  |  Max e⁻ = 2(2l + 1)",
        description:
          "s (l=0, spherical, 1 orbital), p (l=1, dumbbell along x/y/z, 3 orbitals), d (l=2, double-dumbbell + dz² torus, 5 orbitals), f (l=3, 7 orbitals).",
      },
      {
        name: "Radial vs. Angular Nodes",
        formula: "Radial = n − l − 1  |  Angular = l  |  Total Nodes = n − 1",
        description:
          "Radial (spherical) nodes = n − l − 1; Angular (planar/conical) nodes = l; Total nodes in any orbital = n − 1.",
      },
      {
        name: "Hydrogen Spectral Series",
        formula: "Lyman (n₁=1, UV) | Balmer (n₁=2, Vis) | Paschen (n₁=3, IR)",
        description:
          "Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, Near-IR), Brackett (n₁=4, IR), Pfund (n₁=5, Far-IR).",
      },
      {
        name: "Isotopes, Isobars, Isotones & Isoelectronic",
        formula: "Isoelectronic (10 e⁻): N³⁻, O²⁻, F⁻, Ne, Na⁺, Mg²⁺, Al³⁺",
        description:
          "Isotopes: same Z (¹H, ²H, ³H); Isobars: same A (¹⁴C, ¹⁴N); Isotones: same neutrons (A−Z); Isoelectronic: same total electrons.",
      },
    ],
    overview:
      "Moving from Bohr's planetary quantization to Schrödinger's wave mechanics, atomic structure uses four quantum numbers and Aufbau/Hund/Pauli principles to build the entire chemical behavior of elements.",
    keyPrinciples: [
      "Pauli Exclusion Principle: No two electrons in the same atom can share an identical set of all four quantum numbers (n, l, m_l, m_s).",
      "Aufbau (n + l) Rule: Orbitals fill in increasing order of (n + l); if two have equal (n + l), lower n fills first (e.g., 3d before 4p).",
      "Hund's Rule of Maximum Multiplicity: Pairing in degenerate orbitals begins only after each orbital receives one parallel-spin electron.",
      "Half-filled (d⁵, f⁷) and completely filled (d¹⁰, f¹⁴) subshells gain extra exchange energy and symmetry stability (Cr: [Ar]3d⁵4s¹, Cu: [Ar]3d¹⁰4s¹).",
    ],
    concepts: [
      {
        name: "Bohr Radius, Velocity & Energy Formulae",
        formula: "r_n = 0.529(n²/Z) Å  |  v_n = 2.18×10⁶(Z/n) m/s  |  E_n = −13.6(Z²/n²) eV",
        explanation:
          "Total energy E = −KE = PE/2. As n increases, radius expands as n² and energy becomes less negative.",
        examNote:
          "Bohr theory fails for multi-electron atoms, Zeeman/Stark splitting, and violates Heisenberg uncertainty.",
      },
      {
        name: "Rydberg Equation & Maximum Spectral Lines",
        formula: "1/λ = R_H Z²(1/n₁² − 1/n₂²)  |  Max lines from level n to 1 = n(n − 1)/2",
        explanation:
          "Predicts exact photon wavelengths emitted when an electron cascades downward between stationary levels.",
      },
      {
        name: "de Broglie & Bohr Circumference Link",
        formula: "λ = h/(mv) = h/√(2m·KE)  |  2πr_n = nλ",
        explanation:
          "Number of complete electron standing waves in the n-th Bohr orbit equals principal quantum number n.",
      },
      {
        name: "Schrödinger Wave Equation & Orbital Nodes",
        formula: "Radial nodes = n − l − 1  |  Angular nodes = l  |  Total nodes = n − 1",
        explanation:
          "ψ represents wave amplitude (can be ±), whereas ψ² gives probability density of finding the electron.",
        examNote:
          "For 3p: n=3, l=1 → radial nodes = 1, angular nodes = 1, total = 2.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "E = hf = hc/λ;  Δx·Δp ≥ h/(4π);  μ = √(n(n+2)) BM;  L = √(l(l+1))·(h/2π)",
      unitsAndConditions:
        "1 Å = 10⁻¹⁰ m = 0.1 nm; 1 eV = 1.602 × 10⁻¹⁹ J; Planck constant h = 6.626 × 10⁻³⁴ J·s.",
      laboratoryAndIndustrialApplications:
        "Flame tests & atomic absorption spectroscopy (AAS), MRI/ESR spin resonance, neon discharge lamps, and electron microscopy.",
    },
    mechanismAndConditionNotes:
      "When forming cations of transition metals (e.g., Fe²⁺ from Fe [Ar]3d⁶4s²), ALWAYS remove electrons from the outermost ns orbital first before touching (n−1)d: Fe²⁺ = [Ar]3d⁶.",
    commonMistakes: [
      "Removing 3d electrons before 4s when writing transition-metal ion configurations.",
      "Writing Cr (Z=24) as [Ar]3d⁴4s² instead of [Ar]3d⁵4s¹ or Cu (Z=29) as [Ar]3d⁹4s² instead of [Ar]3d¹⁰4s¹.",
      "Confusing orbital angular momentum √(l(l+1))·ħ with Bohr orbit angular momentum n·ħ.",
      "Counting Balmer emission lines to ground state instead of stopping at n₁ = 2 (number of lines between n₂ and n₁ is (n₂−n₁)(n₂−n₁+1)/2).",
    ],
    quickFacts: [
      "Number of orbitals in shell n is n²; in subshell l is (2l + 1).",
      "For an s-electron (l = 0), orbital angular momentum is zero.",
      "3d orbital has 0 radial nodes and 2 angular nodes.",
      "Total number of exchange pairs in a half-filled d⁵ subshell is 5×4/2 = 10.",
    ],
  },
  {
    id: "chemical-bonding-vsepr-mot",
    name: "Chemical Bonding, VSEPR & Molecular Orbitals",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11",
    subtitle: "Ionic/covalent character, Fajan's rule, hybridization, VSEPR geometry & MOT bond order",
    image: "/images/chemistry/chemical-bonding-vsepr-mot.svg",
    heroFormula: "SN = ½(V+M−C+A)  |  BO = ½(N_b − N_a)  |  μ = q·d",
    whatIsIt:
      "Chemical bonding describes the electrostatic, covalent, coordinate, metallic, and hydrogen-bonding forces holding atoms together, alongside VSEPR 3D shapes and Molecular Orbital Theory (MOT).",
    whereApplied:
      "Explains molecular geometry, dipole moments, boiling/melting point anomalies, paramagnetic behavior (like O₂), and ionic crystal lattice stability.",
    purpose:
      "To predict molecular shape, bond angles, polarity, bond order, bond stability, and magnetic behavior from valence electrons.",
    keyMetrics: [
      { label: "sp Linear Angle", value: "180° (e.g., BeCl₂, CO₂, C₂H₂)" },
      { label: "sp² Trigonal Planar Angle", value: "120° (e.g., BF₃, SO₃, C₂H₄)" },
      { label: "sp³ Tetrahedral Angle", value: "109.5° (NH₃ 107°, H₂O 104.5°)" },
      { label: "O₂ MOT Bond Order", value: "2.0 (Paramagnetic, 2 unpaired e⁻)" },
      { label: "N₂ / CO MOT Bond Order", value: "3.0 (Diamagnetic, 14 e⁻)" },
      { label: "H-Bond Strength", value: "8 – 40 kJ/mol (F−H > O−H > N−H)" },
    ],
    howItWorks: [
      "Octet & Lewis Formation: Atoms transfer (ionic) or share (covalent/coordinate) electrons to attain noble-gas valence configurations; hypervalent molecules (PCl₅, SF₆) use empty d-orbitals.",
      "Hybridization & Steric Number: Compute H = ½(V + M − C + A) where V = valence e⁻ on central atom, M = monovalent attached atoms, C = cation charge, A = anion charge.",
      "VSEPR Repulsion Ordering: Arrange bonding and lone pairs to minimize repulsion in order: lp–lp > lp–bp > bp–bp, compressing bond angles as lone pairs increase.",
      "Molecular Orbital Combination (LCAO): Atomic orbitals combine into lower-energy bonding (σ, π) and higher-energy antibonding (σ*, π*) MOs; Bond Order = ½(N_b − N_a).",
      "Intermolecular Forces: Hydrogen bonding (between H attached to F/O/N and a lone pair) and van der Waals forces govern physical states and solubility.",
    ],
    types: [
      {
        name: "Ionic Bond & Fajan's Polarization Rules",
        formula: "Covalent Character: LiI > NaI  |  AlCl₃ > MgCl₂ > NaCl",
        description:
          "Favored by low IE cation, high EA anion, and high lattice energy. Covalent character in ionic compounds rises with small/high-charge cation and large/high-charge anion.",
      },
      {
        name: "VSEPR Geometries (Steric Numbers 2–7)",
        formula: "NH₃ (107°, sp³) | H₂O (104.5°, sp³) | SF₄ (sp³d) | XeF₄ (sp³d²)",
        description:
          "SN=4: Tetrahedral (CH₄), Pyramidal (NH₃), Bent (H₂O). SN=5: TBP (PCl₅), See-saw (SF₄), T-shape (ClF₃), Linear (XeF₂). SN=6: Octahedral (SF₆), Square pyramidal (BrF₅), Square planar (XeF₄).",
      },
      {
        name: "Sigma (σ) vs. Pi (π) Bonds",
        formula: "C₂H₂: 3σ + 2π  |  C₂H₄: 5σ + 1π  |  C₆H₆: 12σ + 3π",
        description:
          "σ-bonds form by head-on axial overlap (stronger, free rotation allowed); π-bonds form by sideways lateral overlap (weaker, restricts rotation, forms only after σ).",
      },
      {
        name: "Intermolecular vs. Intramolecular H-Bonding",
        formula: "Inter: H₂O, HF, p-O₂NC₆H₄OH  |  Intra: o-O₂NC₆H₄OH",
        description:
          "Intermolecular H-bonding (H₂O, HF, p-nitrophenol) elevates boiling point & viscosity; Intramolecular H-bonding (o-nitrophenol, salicylaldehyde) lowers boiling point & promotes steam volatility.",
      },
    ],
    overview:
      "Chemical bonding bridges atomic orbitals and real molecular properties. VSEPR and hybridization account for 3D bond angles and polarity, while MOT predicts paramagnetism and fractional bond orders.",
    keyPrinciples: [
      "Bond Order = ½(N_b − N_a); higher bond order yields shorter bond length and higher bond dissociation energy.",
      "Dipole moment μ = q × d (Debye, 1 D = 3.33 × 10⁻³⁰ C·m); symmetrical molecules (CO₂, BF₃, CCl₄, SF₆, XeF₄) have zero net dipole moment (μ = 0).",
      "For ≤ 14 electrons (B₂, C₂, N₂), π(2px)=π(2py) is LOWER in energy than σ(2pz) due to 2s–2p mixing; for ≥ 15 electrons (O₂, F₂), σ(2pz) lies BELOW π(2px, 2py).",
      "Bent's Rule: More electronegative substituents prefer orbitals with less s-character (axial positions in sp³d TBP).",
    ],
    concepts: [
      {
        name: "Steric Number & Hybridization Formula",
        formula: "SN = ½(V + M − C + A)  |  SN 2→sp, 3→sp², 4→sp³, 5→sp³d, 6→sp³d², 7→sp³d³",
        explanation:
          "Quickly identifies hybridization and lone pairs (lp = SN − attached atoms) for any main-group species including XeF₄, I₃⁻, SO₄²⁻, NH₄⁺.",
        examNote:
          "I₃⁻ has SN = ½(7+2+1) = 5 (sp³d) with 2 bond pairs and 3 lone pairs → Linear geometry!",
      },
      {
        name: "Molecular Orbital Theory (MOT) Sequence",
        formula: "BO = ½(N_b − N_a)  |  O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0)",
        explanation:
          "Correctly predicts O₂ paramagnetism (unpaired electrons in π*2px, π*2py) where Lewis theory failed, and explains N₂⁺ (BO=2.5) vs N₂ (BO=3).",
      },
      {
        name: "Resonance & Formal Charge",
        formula: "Formal Charge = V − Nonbonding e⁻ − ½(Bonding e⁻)  |  BO = Total bonds / σ-pairs",
        explanation:
          "Delocalization equalizes bond lengths (e.g., C−O bond order in CO₃²⁻ is 4/3 = 1.33, in benzene C−C is 1.5).",
      },
      {
        name: "Dipole Moment & % Ionic Character",
        formula: "% Ionic Character = (μ_observed / μ_calculated) × 100  |  μ_NH₃ (1.47 D) > μ_NF₃ (0.24 D)",
        explanation:
          "In NH₃, N−H bond dipoles reinforce the lone pair dipole; in NF₃, N−F bond dipoles oppose the lone pair dipole.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "H = ½(V + M − C + A);  BO = ½(N_b − N_a);  μ = q·d;  U ∝ (q₁q₂)/r₀ (Born-Landé)",
      unitsAndConditions:
        "Bond lengths in Å or pm (1 Å = 100 pm); Bond energies in kJ/mol; Dipole moment in Debye (D).",
      laboratoryAndIndustrialApplications:
        "Predicting water solubility & miscibility, solvent polarity (DMSO/acetone vs hexane), enzyme-substrate H-bonding, and polymer crystallinity.",
    },
    mechanismAndConditionNotes:
      "Always differentiate Electron Geometry (includes lone pairs, e.g., NH₃ = tetrahedral) from Molecular Shape (excludes lone pairs, e.g., NH₃ = trigonal pyramidal).",
    commonMistakes: [
      "Thinking O₂ is diamagnetic (like N₂) — O₂ has 2 unpaired antibonding π* electrons and is strongly paramagnetic.",
      "Confusing sp³d² hybridization in SF₆ with square planar — XeF₄ is sp³d² square planar (4 bp + 2 lp), whereas SF₆ is octahedral (6 bp + 0 lp).",
      "Forgetting that Ice floats on water because each H₂O forms 4 tetrahedral H-bonds creating an open cage lattice lower in density than liquid water (max density of water at 4°C).",
      "Predicting NH₃ > NF₃ dipole error: NF₃ has smaller μ due to opposing lone-pair and F-bond vectors.",
    ],
    quickFacts: [
      "Bond angle order for isoelectronic/analogous species: NO₂⁺ (180°) > NO₂ (134°) > NO₂⁻ (115°).",
      "Order of hydrogen bond strength: HF > H₂O > NH₃, yet boiling point is H₂O (100°C) > HF (19.5°C) > NH₃ (−33°C) because H₂O forms 4 H-bonds per molecule.",
      "CO and CN⁻ both have 14 electrons and bond order 3.0 (strong-field π-acceptor ligands).",
      "B₂ (10 e⁻) is paramagnetic with 2 unpaired electrons in π(2p) orbitals; C₂ (12 e⁻) is diamagnetic with only two π bonds (no σ bond!).",
    ],
  },
  {
    id: "states-of-matter-solid-state",
    name: "States of Matter: Real Gases, Liquids & Solid Crystals",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "Gas laws, van der Waals deviations, surface tension, Bragg's law & unit cell packing",
    image: "/images/chemistry/states-of-matter-solid-state.svg",
    heroFormula: "(P + an²/V²)(V − nb) = nRT  |  ρ = ZM/(a³N_A)  |  nλ = 2d sinθ",
    whatIsIt:
      "This chapter links kinetic molecular behavior across the three states of matter: ideal vs. real gases (compressibility, liquefaction), liquid surface tension/viscosity, and crystalline solid unit cells, defects, and X-ray diffraction.",
    whereApplied:
      "Applies to gas cylinders, Joule-Thomson liquefaction, capillarity in liquids, and metallic/ionic crystal lattices (SC, BCC, FCC, NaCl, CsCl).",
    purpose:
      "To calculate gas pressure-volume-temperature shifts, effusion rates, unit-cell density, packing efficiency, and crystal lattice spacing.",
    keyMetrics: [
      { label: "Universal Gas Constant (R)", value: "8.314 J/mol·K = 0.0821 L·atm/mol·K" },
      { label: "SC / BCC / FCC Atoms (Z)", value: "SC = 1, BCC = 2, FCC/CCP = 4" },
      { label: "Packing Efficiency", value: "SC 52.4% | BCC 68% | FCC/HCP 74%" },
      { label: "FCC Radius-Edge Relation", value: "4r = √2·a  |  Octahedral voids = Z" },
      { label: "BCC Radius-Edge Relation", value: "4r = √3·a  |  Tetrahedral voids = 2Z" },
      { label: "Critical Compressibility (Z_c)", value: "3/8 = 0.375 (van der Waals gas)" },
    ],
    howItWorks: [
      "Ideal Gas & Dalton Partial Pressures: At high T and low P, gases obey PV = nRT and P_total = ΣP_i = Σ(X_i P_total); RMS, average, and most probable speeds follow v_rms > v_avg > v_mp.",
      "Real Gas Deviations: van der Waals corrects volume (V − nb) for finite molecular size and pressure (P + an²/V²) for intermolecular attractions; Z = PV/(nRT) measures deviation.",
      "Liquids & Transport: Intermolecular attraction produces surface tension γ (spherical droplets, decreases with T) and viscosity η (decreases sharply as T rises in liquids).",
      "Crystalline Unit Cells: Repeating 3D lattice points pack into Simple Cubic (52.4%), Body-Centered Cubic (68%), or Face-Centered Cubic / HCP (74%), with density ρ = (Z·M)/(a³·N_A).",
      "Ionic Structures & Crystal Defects: Stoichiometric Schottky (missing cation-anion pairs, lowers density) and Frenkel (displaced cation to interstitial site, density unchanged) defects tune ionic conductivity.",
    ],
    types: [
      {
        name: "Ideal vs. Real Gases (Z < 1 vs. Z > 1)",
        formula: "Z = PV / (nRT)  |  T_B = a / (Rb)",
        description:
          "Z = 1 is ideal; Z < 1 indicates dominant attraction (more compressible, e.g., CO₂, NH₃); Z > 1 indicates dominant repulsion/excluded volume b (H₂, He at 298 K).",
      },
      {
        name: "7 Crystal Systems & 14 Bravais Lattices",
        formula: "Cubic: a = b = c, α = β = γ = 90°  |  Triclinic: a ≠ b ≠ c, α ≠ β ≠ γ ≠ 90°",
        description:
          "Cubic (SC, BCC, FCC), Tetragonal, Orthorhombic, Monoclinic, Triclinic (most unsymmetrical), Rhombohedral, and Hexagonal.",
      },
      {
        name: "Ionic Lattice Types (NaCl, CsCl, ZnS)",
        formula: "NaCl (6:6, Z=4)  |  CsCl (8:8, Z=1)  |  ZnS (4:4, Z=4)  |  CaF₂ (8:4)",
        description:
          "NaCl (rock salt): FCC Cl⁻ with Na⁺ in all octahedral voids (CN 6:6). CsCl: SC Cl⁻ with Cs⁺ at body center (CN 8:8). ZnS (zinc blende): CN 4:4.",
      },
      {
        name: "Point Defects (Schottky, Frenkel, F-Center)",
        formula: "Schottky: NaCl, KCl (↓ρ)  |  Frenkel: AgCl, ZnS (same ρ)  |  AgBr: Both",
        description:
          "Schottky occurs when r⁺ ≈ r⁻ (lowers density); Frenkel occurs when r⁺ ≪ r⁻ (density unchanged). AgBr shows BOTH! Heating NaCl in Na vapor creates yellow F-centers.",
      },
    ],
    overview:
      "States of matter bridge macroscopic gas/liquid properties with microscopic intermolecular forces and periodic 3D crystalline symmetry.",
    keyPrinciples: [
      "Graham's Law of Diffusion/Effusion: r ∝ P/√M under varying pressure, or r₁/r₂ = √(M₂/M₁) at constant T and P.",
      "Boyle Temperature T_b = a/(Rb) is the temperature at which a real gas behaves nearly ideally over an appreciable low-pressure range.",
      "Bragg's Equation 2d sinθ = nλ relates X-ray wavelength λ and glancing angle θ to interplanar spacing d.",
      "Radius ratio (r⁺/r⁻) predicts ionic coordination: 0.225–0.414 (tetrahedral CN=4), 0.414–0.732 (octahedral CN=6), ≥0.732 (cubic CN=8).",
    ],
    concepts: [
      {
        name: "van der Waals Equation & Critical Constants",
        formula: "(P + an²/V²)(V − nb) = nRT  |  T_c = 8a/(27Rb)  |  P_c = a/(27b²)  |  V_c = 3b",
        explanation:
          "Constant 'a' measures intermolecular attraction (higher 'a' = easier liquefaction: NH₃, SO₂, CO₂); 'b' is 4× excluded volume of 1 mole of molecules.",
        examNote:
          "Gases can only be liquefied below their Critical Temperature T_c (e.g., CO₂ T_c = 31.1°C).",
      },
      {
        name: "Molecular Speed Ratios (KTG)",
        formula: "v_mp = √(2RT/M)  |  v_avg = √(8RT/πM)  |  v_rms = √(3RT/M)  |  Ratio 1 : 1.128 : 1.224",
        explanation:
          "Average translational kinetic energy per mole is (3/2)RT, depending ONLY on absolute temperature T (Kelvin).",
      },
      {
        name: "Crystal Density & Edge Length Formula",
        formula: "ρ = (Z × M) / (a³ × N_A)  |  r_SC = a/2,  r_BCC = √3a/4,  r_FCC = a/(2√2)",
        explanation:
          "Convert edge length 'a' from pm or Å to cm (1 pm = 10⁻¹⁰ cm) when calculating crystal density in g/cm³.",
        examNote:
          "Remember 1 Å = 10⁻⁸ cm and 1 pm = 10⁻¹⁰ cm so a³ matches g/cm³!",
      },
      {
        name: "Amorphous vs. Crystalline Solids (Anisotropy)",
        formula: "Crystalline = Sharp M.P., Anisotropic  |  Amorphous = Softens over range, Isotropic",
        explanation:
          "Crystalline solids (quartz, diamond, NaCl) have long-range order and directional physical properties; glass/rubber are supercooled amorphous solids.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "PV = nRT;  r₁/r₂ = √(M₂/M₁);  ρ = ZM/(a³N_A);  2d sinθ = nλ;  V_mp : V_avg : V_rms = √2 : √(8/π) : √3",
      unitsAndConditions:
        "1 atm = 760 mmHg = 101.325 kPa = 1.01325 bar; Surface tension in N/m; Viscosity in Poise (0.1 Pa·s); Density in g/cm³.",
      laboratoryAndIndustrialApplications:
        "Linde/Claude gas liquefaction, X-ray crystal structure determination, silicon semiconductor wafer doping (n-type P/As, p-type B/Ga), and supercritical CO₂ extraction.",
    },
    mechanismAndConditionNotes:
      "In CCP/FCC packing with N spheres, there are exactly N octahedral voids (at edge centers + body center) and 2N tetrahedral voids (8 at body diagonals, 2 per diagonal).",
    commonMistakes: [
      "Using R = 0.0821 L·atm/mol·K when P is in Pascals and V in m³ (always match R = 8.314 J/mol·K for SI units).",
      "Applying Graham's law using densities/molar masses without taking the square root.",
      "Thinking Frenkel defects decrease crystal density — ions only relocate inside the same crystal, so density stays unchanged.",
      "Counting corner atoms as 1 instead of 1/8, face atoms as 1/2, edge atoms as 1/4, and body-center atoms as 1.",
    ],
    quickFacts: [
      "AgBr is the classic crystal exhibiting both Schottky and Frenkel defects.",
      "Number of tetrahedral voids is always double the number of octahedral voids in CCP/HCP lattices.",
      "At STP, 1 mole of any ideal gas occupies 22.4 L (at 1 atm, 273.15 K).",
      "Critical temperature of CO₂ is 31.1°C; above this, no pressure can liquefy CO₂.",
    ],
  },
  {
    id: "chemical-thermodynamics-hess",
    name: "Chemical Thermodynamics & Thermochemistry",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "First law, enthalpy ΔH, Hess's law, Born-Haber cycle, entropy ΔS & Gibbs free energy ΔG",
    image: "/images/chemistry/chemical-thermodynamics-hess.svg",
    heroFormula: "ΔU = q + w  |  ΔH = ΔU + Δn_g RT  |  ΔG = ΔH − TΔS (< 0 Spont.)",
    whatIsIt:
      "Chemical thermodynamics tracks heat, work, internal energy (ΔU), enthalpy (ΔH), entropy (ΔS), and Gibbs free energy (ΔG) to quantify reaction heat and predict chemical spontaneity.",
    whereApplied:
      "Applies to bomb calorimetry, enthalpy of neutralization/combustion, Born-Haber lattice cycles, Hess's law reaction pathways, and spontaneity criteria.",
    purpose:
      "To calculate reaction heats from standard formation/bond enthalpies and determine whether reactions proceed spontaneously at a given temperature.",
    keyMetrics: [
      { label: "First Law (IUPAC Sign)", value: "ΔU = q + w  (w = −P_ext ΔV)" },
      { label: "Enthalpy–Internal Energy", value: "ΔH = ΔU + Δn_g RT" },
      { label: "Strong Acid–Base Neutralization", value: "ΔH°_neut = −57.3 kJ/eq (−13.7 kcal)" },
      { label: "Gibbs Free Energy Criterion", value: "ΔG = ΔH − TΔS (< 0 Spontaneous)" },
      { label: "Equilibrium Link", value: "ΔG° = −2.303 RT log₁₀ K = −nFE°" },
      { label: "Standard Reference State", value: "298 K (25°C), 1 bar / 1 atm" },
    ],
    howItWorks: [
      "System & State Functions: Thermodynamic functions (U, H, S, G) depend only on initial/final states; heat (q) and work (w) are path functions.",
      "Constant Volume vs. Pressure: At constant V (bomb calorimeter), q_v = ΔU; at constant P (open flask), q_p = ΔH = ΔU + Δn_g RT.",
      "Hess's Law & Bond Cycles: Total enthalpy change is identical whether carried out in one step or multiple steps, enabling calculation via ΔH°_f or Bond Dissociation Energies.",
      "Second Law & Entropy (ΔS): Spontaneous processes increase total entropy (ΔS_total = ΔS_sys + ΔS_surr > 0); phase transitions satisfy ΔS = ΔH_phase / T.",
      "Gibbs Spontaneity Balance: Combining ΔH and ΔS via ΔG = ΔH − TΔS determines spontaneity across temperature regimes.",
    ],
    types: [
      {
        name: "Intensive vs. Extensive Properties",
        formula: "Extensive: U, H, S, G, V, C_p  |  Intensive: T, P, ρ, E°, H_m",
        description:
          "Extensive properties depend on mass/size; Intensive properties do not. The ratio of two extensive properties (e.g. m/V = ρ) is always intensive.",
      },
      {
        name: "Enthalpies of Reaction, Formation & Combustion",
        formula: "ΔH°_f(O₂, H₂, C_graphite, S_rhombic) = 0  |  ΔH°_c < 0 always",
        description:
          "ΔH°_f of elements in standard states equals 0. Enthalpy of combustion ΔH°_c is ALWAYS negative (exothermic).",
      },
      {
        name: "Born-Haber Cycle (Ionic Lattice Energy)",
        formula: "ΔH°_f(NaCl) = ΔH_sub + IE + ½D(Cl₂) + EA + U_lattice",
        description:
          "Applies Hess's Law to Na(s) + ½Cl₂(g) → NaCl(s) via sublimation (ΔH_sub), ionization (IE), dissociation (½D), electron affinity (EA), and lattice enthalpy (U).",
      },
      {
        name: "Four Spontaneity Regimes (ΔG = ΔH − TΔS)",
        formula: "ΔG < 0 (Spontaneous)  |  ΔG = 0 (Eqm)  |  T_eq = ΔH / ΔS",
        description:
          "(−ΔH, +ΔS): always spontaneous; (+ΔH, −ΔS): never spontaneous; (−ΔH, −ΔS): spontaneous at LOW T; (+ΔH, +ΔS): spontaneous at HIGH T (e.g., CaCO₃(s) → CaO(s) + CO₂(g)).",
      },
    ],
    overview:
      "Thermochemistry measures heat flow via Hess's law and ΔH = ΔU + Δn_g RT, while the Second Law and Gibbs energy ΔG = ΔH − TΔS govern reaction direction and equilibrium constants.",
    keyPrinciples: [
      "IUPAC work convention: work done ON the system is positive (+); work done BY the system (expansion) is negative (w = −P_ext ΔV).",
      "Reversible isothermal work w_rev = −2.303 nRT log(V₂/V₁) is maximum in magnitude compared to irreversible expansion.",
      "ΔH°_rxn = Σ ΔH°_f(products) − Σ ΔH°_f(reactants), OR using bond energies: ΔH°_rxn = Σ BE(reactants broken) − Σ BE(products formed).",
      "Third Law of Thermodynamics: Entropy of a perfectly crystalline pure substance approaches zero as T → 0 K.",
    ],
    concepts: [
      {
        name: "ΔH vs. ΔU and Bomb Calorimetry",
        formula: "ΔH = ΔU + Δn_g RT  |  q_v = ΔU = −C_cal · ΔT · (M/w)",
        explanation:
          "Δn_g counts ONLY gaseous product moles minus gaseous reactant moles (ignore solids/liquids!).",
        examNote:
          "For C(s) + O₂(g) → CO₂(g), Δn_g = 1 − 1 = 0, so ΔH = ΔU.",
      },
      {
        name: "Standard Enthalpy of Neutralization",
        formula: "H⁺(aq) + OH⁻(aq) → H₂O(l)   ΔH° = −57.3 kJ/mol",
        explanation:
          "Constant for all strong acids + strong bases. Less exothermic for weak acids/bases (e.g., CH₃COOH + NaOH ≈ −55.2 kJ) because heat is consumed for ionization; EXCEPTION: HF + NaOH ≈ −68.6 kJ due to strong hydration of tiny F⁻.",
      },
      {
        name: "Entropy Change Calculations",
        formula: "ΔS_fus = ΔH_fus / T_m  |  ΔS_vap = ΔH_vap / T_b  |  ΔS_iso = nR ln(V₂/V₁)",
        explanation:
          "Trouton's rule: for non-associated liquids, ΔS_vap ≈ 88 J/mol·K.",
      },
      {
        name: "Kirchhoff's Equation & Gibbs-Helmholtz",
        formula: "ΔH₂ − ΔH₁ = ΔC_p (T₂ − T₁)  |  ΔG = ΔH − TΔS",
        explanation:
          "Predicts variation of reaction enthalpy with temperature and crossover temperature T_eq = ΔH / ΔS where ΔG switches sign.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "ΔU = q + w;  ΔH = ΔU + Δn_g RT;  ΔG = ΔH − TΔS;  ΔG° = −RT ln K;  ΔS_total = ΔS_sys + ΔS_surr",
      unitsAndConditions:
        "1 cal = 4.184 J; 1 L·atm = 101.325 J; ΔH and ΔG typically in kJ/mol, whereas ΔS is in J/mol·K (ALWAYS convert J to kJ before subtracting TΔS!).",
      laboratoryAndIndustrialApplications:
        "Fuel calorific values (bomb calorimeter), metallurgy Ellingham diagrams (ΔG° vs T for oxide reduction), and refrigeration/Haber ammonia process optimization.",
    },
    mechanismAndConditionNotes:
      "When combining ΔH (in kJ/mol) and TΔS (with ΔS in J/mol·K), always divide TΔS by 1000 so units match in kJ/mol!",
    commonMistakes: [
      "Subtracting products minus reactants for Bond Energies — bond energy formula is BE(reactants) − BE(products), opposite to ΔH_f(products) − ΔH_f(reactants)!",
      "Forgetting to convert ΔS from J/K to kJ/K in ΔG = ΔH − TΔS.",
      "Including solids or liquids in Δn_g = n_g(products) − n_g(reactants).",
      "Assuming diamond has ΔH°_f = 0 — graphite is the standard thermodynamic reference state of carbon (ΔH°_f(graphite) = 0), not diamond!",
    ],
    quickFacts: [
      "For isothermal expansion of an ideal gas into vacuum (free expansion), w = 0, q = 0, ΔU = 0, ΔH = 0.",
      "Standard enthalpy of formation of Br₂(l) and Hg(l) is zero; for Br₂(g) it is non-zero.",
      "At equilibrium, ΔG = 0 (NOT ΔG° = 0 unless K = 1).",
      "Enthalpy of neutralization of HF with NaOH (−68.6 kJ) exceeds −57.3 kJ due to high hydration energy of F⁻.",
    ],
  },
  {
    id: "chemical-ionic-equilibrium",
    name: "Chemical & Ionic Equilibrium (pH, Buffer, Ksp)",
    domain: "Physical Chemistry",
    gradeLevel: "Class 11 & 12",
    subtitle: "Kp/Kc, Le Chatelier's principle, Ostwald dilution, pH, Henderson buffers & solubility product",
    image: "/images/chemistry/chemical-ionic-equilibrium.svg",
    heroFormula: "Kp = Kc(RT)^Δn_g  |  pH = pKa + log([Salt]/[Acid])  |  Q_sp > K_sp",
    whatIsIt:
      "Chemical equilibrium describes reversible reactions where forward and reverse rates balance dynamically, while ionic equilibrium extends mass action to weak electrolytes, acids/bases, hydrolysis, buffers, and sparingly soluble salts.",
    whereApplied:
      "Applies to industrial reversible syntheses (Haber NH₃, Contact SO₃), blood/soil pH buffering, titration indicators, and qualitative salt precipitation.",
    purpose:
      "To calculate equilibrium yields, reaction shifts under stress, pH/pOH of acids, salts & buffers, and selective precipitation thresholds.",
    keyMetrics: [
      { label: "Kp and Kc Link", value: "Kp = Kc (RT)^Δn_g" },
      { label: "Water Auto-ionization (25°C)", value: "Kw = [H⁺][OH⁻] = 10⁻¹⁴ (pH + pOH = 14)" },
      { label: "Ostwald Dilution Law", value: "Ka = Cα² / (1 − α) ≈ Cα²" },
      { label: "Acidic Buffer (Henderson)", value: "pH = pKa + log([Salt] / [Acid])" },
      { label: "Precipitation Condition", value: "Ionic Product Q_sp > K_sp" },
      { label: "Pure Water pH at 90°C", value: "< 7 (still neutral: [H⁺] = [OH⁻])" },
    ],
    howItWorks: [
      "Reaction Quotient Q vs K: Compare Q with K: if Q < K reaction shifts forward; Q = K equilibrium; Q > K reaction shifts reverse.",
      "Le Chatelier Shifts: Increasing concentration pushes away; rising pressure favors fewer gas moles; rising temperature favors the endothermic (+ΔH) direction; catalysts speed both ways equally without shifting K.",
      "Acid-Base Theories: Arrhenius (H⁺/OH⁻ in water), Brønsted-Lowry (proton donor/acceptor conjugate pairs), Lewis (electron-pair acceptor acid e.g. BF₃, AlCl₃ / donor base e.g. NH₃).",
      "Common Ion Effect & Buffers: Adding a shared ion suppresses weak electrolyte dissociation; weak acid + conjugate salt resists pH changes upon minor acid/base addition.",
      "Solubility Product K_sp: Saturated AgCl or BaSO₄ equilibrates at K_sp = [M⁺]^x[A⁻]^y; adding a common ion lowers molar solubility s.",
    ],
    types: [
      {
        name: "Homogeneous vs. Heterogeneous Equilibrium",
        formula: "CaCO₃(s) ⇌ CaO(s) + CO₂(g)  ⟹  K_p = P_CO₂",
        description:
          "Active mass (concentration/activity) of pure solids and pure liquids is taken as unity (1) and omitted from Kc and Kp expressions.",
      },
      {
        name: "Salt Hydrolysis Categories",
        formula: "WA+SB: pH = 7 + ½(pKa + log C)  |  WA+WB: pH = 7 + ½(pKa − pKb)",
        description:
          "SA+SB (NaCl): neutral pH 7. WA+SB (CH₃COONa): basic pH > 7. SA+WB (NH₄Cl): acidic pH < 7. WA+WB (CH₃COONH₄): independent of concentration C!",
      },
      {
        name: "K_sp Expressions by Salt Type",
        formula: "AB: s²  |  AB₂/A₂B: 4s³  |  AB₃: 27s⁴  |  A₃B₂: 108s⁵",
        description:
          "AB (AgCl): K_sp = s²; AB₂/A₂B (CaF₂, Ag₂CrO₄): K_sp = 4s³; AB₃ (Fe(OH)₃): K_sp = 27s⁴; A₃B₂ (Ca₃(PO₄)₂): K_sp = 108s⁵.",
      },
      {
        name: "Acid-Base Indicators",
        formula: "Methyl Orange: pH 3.1–4.4  |  Phenolphthalein: pH 8.3–10.0",
        description:
          "Methyl orange (red → yellow, strong acid titrations) vs. Phenolphthalein (colorless → pink, weak acid vs strong base titrations).",
      },
    ],
    overview:
      "Dynamic equilibrium constants (Kc, Kp, Ka, Kb, Kw, Ksp) depend strictly on temperature, allowing exact predictions of yield, pH, buffer capacity, and selective ion precipitation.",
    keyPrinciples: [
      "Equilibrium constant K changes ONLY with temperature (van't Hoff equation: log(K₂/K₁) = (ΔH°/2.303R)(1/T₁ − 1/T₂)).",
      "For a conjugate acid-base pair in water: Ka × Kb = Kw = 10⁻¹⁴ (pKa + pKb = 14).",
      "Degree of dissociation α of a weak acid/base INCREASES on dilution (α = √(Ka/C)).",
      "Maximum buffer capacity occurs when [Salt] = [Acid], i.e., at pH = pKa.",
    ],
    concepts: [
      {
        name: "pH of Extreme Dilution & Mixtures",
        formula: "[H⁺]_total = [H⁺]_acid + [H⁺]_water (for 10⁻⁸ M HCl, pH ≈ 6.98, NOT 8!)",
        explanation:
          "When strong acid concentration falls near or below 10⁻⁶ M, water auto-ionization (10⁻⁷ M H⁺) cannot be neglected.",
        examNote:
          "pH of 10⁻⁸ M HCl at 25°C is ~6.98 (acidic, slightly below 7), never 8!",
      },
      {
        name: "Le Chatelier Industrial Applications",
        formula: "N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92 kJ): High P, Moderate-Low T (~700 K), Fe + Mo catalyst",
        explanation:
          "Adding an inert gas at CONSTANT VOLUME has NO effect on equilibrium; adding inert gas at CONSTANT PRESSURE shifts toward MORE gas moles.",
      },
      {
        name: "Henderson-Hasselbalch Buffer Equations",
        formula: "Acidic: pH = pKa + log([Salt]/[Acid])  |  Basic: pOH = pKb + log([Salt]/[Base])",
        explanation:
          "pH remains unchanged upon moderate dilution because the ratio [Salt]/[Acid] stays constant.",
      },
      {
        name: "Common Ion Suppression & Qualitative Groups",
        formula: "NH₄OH + NH₄Cl (Group III): suppresses [OH⁻]  |  HCl + H₂S (Group II): suppresses [S²⁻]",
        explanation:
          "Group II sulfides (CuS, CdS, PbS) have ultra-low K_sp so they precipitate even in acidic H₂S; Group IV sulfides (ZnS, MnS, NiS) need alkaline NH₄OH + H₂S.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "Kp = Kc(RT)^Δn_g;  pH = −log[H⁺];  Ka = Cα²/(1−α);  pH = pKa + log([A⁻]/[HA]);  K_sp(A_x B_y) = x^x y^y s^(x+y)",
      unitsAndConditions:
        "Kc has units (mol/L)^Δn_g; Kp has units (atm)^Δn_g. Temperature must be specified (standard Kw = 10⁻¹⁴ holds strictly at 25°C / 298 K).",
      laboratoryAndIndustrialApplications:
        "Ammonia synthesis (Haber), sulfuric acid (Contact process), human blood bicarbonate buffer (pH 7.35–7.45), and selective salt precipitation.",
    },
    mechanismAndConditionNotes:
      "If a reaction is reversed, K' = 1/K; if multiplied by n, K' = K^n; if two steps add up, K_net = K₁ × K₂.",
    commonMistakes: [
      "Calculating pH of 10⁻⁸ M HCl as 8 — an acid solution at 25°C can never have pH > 7.",
      "Thinking neutral water always has pH = 7 at every temperature — at 90°C, Kw increases so neutral pH drops near 6.2.",
      "Including solid concentrations in Kp/Kc or assuming a catalyst increases equilibrium constant K.",
      "Forgetting the coefficient powers in K_sp (e.g., writing s³ instead of 4s³ for CaF₂).",
    ],
    quickFacts: [
      "Equilibrium constant depends ONLY on temperature (never pressure, concentration, or catalyst).",
      "Phenolphthalein is colorless in acid/neutral and pink in base (pH > 8.3); Methyl orange is red in acid and yellow in base.",
      "For a weak acid CH₃COOH mixed with HCl, H⁺ from HCl suppresses CH₃COOH dissociation via the common ion effect.",
      "AlCl₃, BF₃, FeCl₃, and CO₂ act as Lewis acids (electron-pair acceptors).",
    ],
  },
  {
    id: "volumetric-solutions-colligative",
    name: "Volumetric Analysis, Solutions & Colligative Properties",
    domain: "Physical Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Molarity/normality titrations, Henry's & Raoult's laws, azeotropes, ΔTb, ΔTf & osmotic pressure",
    image: "/images/chemistry/volumetric-solutions-colligative.svg",
    heroFormula: "P_T = P°_A X_A + P°_B X_B  |  ΔT_f = i K_f m  |  π = iCRT",
    whatIsIt:
      "Covers quantitative solution preparation, volumetric titrations (acid-base and redox), vapor pressure behavior of ideal/non-ideal mixtures, and colligative properties proportional to dissolved solute particle count.",
    whereApplied:
      "Applies to NEB volumetric titration labs (oxalic acid vs KMnO₄, HCl vs Na₂CO₃), antifreeze boiling/freezing shifts, and reverse osmosis desalination.",
    purpose:
      "To standardize unknown solutions via N₁V₁ = N₂V₂ and determine molar masses (including polymer/protein macromolecules) from colligative effects.",
    keyMetrics: [
      { label: "Dilution / Titration Law", value: "N₁V₁ = N₂V₂  (M₁V₁·n₁ = M₂V₂·n₂)" },
      { label: "Normality–Molarity Link", value: "N = M × n-factor = (%w/w × d × 10 × n) / M_w" },
      { label: "RLVP (Raoult's Law)", value: "(P° − P_s)/P° = i · X_solute" },
      { label: "Boiling Elevation", value: "ΔT_b = i · K_b · m  (Water K_b = 0.52 K·kg/mol)" },
      { label: "Freezing Depression", value: "ΔT_f = i · K_f · m  (Water K_f = 1.86 K·kg/mol)" },
      { label: "Osmotic Pressure (π)", value: "π = i · C R T  (Best for polymers)" },
    ],
    howItWorks: [
      "Primary vs. Secondary Standards: Primary standards (anhydrous Na₂CO₃, oxalic acid, K₂Cr₂O₇) are pure, stable, non-hygroscopic; secondary standards (NaOH, KMnO₄, HCl) must be standardized first.",
      "Titration Equivalence & Indicators: Acid-base, redox (KMnO₄ acts as self-indicator), or precipitation titrations reach equivalence when equivalents of titrant equal analyte.",
      "Raoult's Law & Ideal Mixtures: Total vapor pressure P_total = P°_A X_A + P°_B X_B when A–B interactions match A–A and B–B (ΔH_mix = 0, ΔV_mix = 0).",
      "Colligative Shifts & van't Hoff Factor (i): Non-volatile solutes lower vapor pressure, elevate boiling point, depress freezing point, and create osmotic pressure proportional to i (number of ions/particles per formula unit).",
      "Abnormal Molar Masses: Electrolytes dissociating (i > 1, e.g., NaCl i→2, CaCl₂ i→3) lower observed molar mass; solutes associating (acetic acid dimer in benzene, i ≈ 0.5) raise observed molar mass.",
    ],
    types: [
      {
        name: "Positive vs. Negative Deviation & Azeotropes",
        formula: "+ve: EtOH+H₂O (min-b.p.)  |  −ve: HNO₃+H₂O, CHCl₃+Me₂CO (max-b.p.)",
        description:
          "Positive deviation (ΔH_mix > 0, weaker A–B bonds) forms minimum-boiling azeotropes. Negative deviation (H-bonding, ΔH_mix < 0) forms maximum-boiling azeotropes.",
      },
      {
        name: "Isotonic, Hypertonic & Hypotonic Solutions",
        formula: "π₁ = π₂ (Isotonic: 0.9% w/v NaCl ≈ 0.16 M normal saline)",
        description:
          "Isotonic solutions share equal osmotic pressure (0.9% w/v NaCl = normal saline). Cells shrink (plasmolysis) in hypertonic and burst (hemolysis) in hypotonic solutions.",
      },
      {
        name: "Henry's Law (Gas Solubility in Liquids)",
        formula: "p = K_H · X_gas   (Higher K_H ⟹ Lower solubility)",
        description:
          "p = K_H · X: gas solubility rises with pressure and falls as temperature increases (high K_H means lower solubility).",
      },
      {
        name: "Double-Indicator Titration (NaOH + Na₂CO₃)",
        formula: "V_Na₂CO₃ = 2(V_MO − V_Ph)  |  V_NaOH = 2V_Ph − V_MO",
        description:
          "Phenolphthalein marks complete NaOH + half Na₂CO₃ (to NaHCO₃); Methyl orange marks the remaining conversion of NaHCO₃ to CO₂ + H₂O.",
      },
    ],
    overview:
      "Solution chemistry unites volumetric stoichiometry with Raoult's vapor pressure law and the four colligative properties modified by van't Hoff factor i.",
    keyPrinciples: [
      "Colligative properties depend strictly on the NUMBER of solute particles in a fixed solvent mass/volume, NOT on chemical identity.",
      "Osmotic pressure π = CRT is measured at room temperature and yields sizable mm-level pressures even for dilute 10⁻⁴ M macromolecule solutions, making it ideal for proteins/polymers.",
      "van't Hoff dissociation degree α = (i − 1) / (n − 1), where n is ions per formula unit; for association into n-mers, α = (1 − i) / (1 − 1/n).",
      "Azeotropes are constant-boiling mixtures whose liquid and vapor compositions are identical and cannot be separated by simple fractional distillation.",
    ],
    concepts: [
      {
        name: "Mass–Molarity–Normality Conversions",
        formula: "w = (N × E × V_mL) / 1000  |  M = (10 × %w/w × density) / M_w  |  m = (1000·M)/(1000·d − M·M_w)",
        explanation:
          "Rapidly prepares standard solutions or converts weight percent & specific gravity directly to Molarity, Normality, and Molality.",
        examNote:
          "A decinormal (N/10) solution has N = 0.1; a seminormal (N/2) solution has N = 0.5.",
      },
      {
        name: "Colligative Property & Molar Mass Formulae",
        formula: "M₂ = (1000 · K_f · w₂) / (ΔT_f · w₁)  |  M₂ = (w₂ · R · T) / (π · V)",
        explanation:
          "Higher K_f solvent (like camphor K_f = 39.7 K·kg/mol, Rast method) improves molar mass precision.",
      },
      {
        name: "van't Hoff Factor & Osmotic Ordering",
        formula: "At equal molarity: 0.1 M Al₂(SO₄)₃ (i=5) > BaCl₂ (i=3) > NaCl (i=2) > Glucose (i=1)",
        explanation:
          "Highest (i × C) gives highest boiling point, highest osmotic pressure, lowest vapor pressure, and lowest freezing point!",
      },
      {
        name: "Reverse Osmosis (RO Desalination)",
        formula: "P_applied > π_solution",
        explanation:
          "Applying external pressure exceeding osmotic pressure forces pure solvent from concentrated seawater through a semipermeable membrane (cellulose acetate).",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "N₁V₁ = N₂V₂;  p = K_H X;  P_T = P°_A X_A + P°_B X_B;  ΔT_f = i K_f m;  π = iCRT",
      unitsAndConditions:
        "K_b and K_f are in K·kg·mol⁻¹ (characteristic ONLY of the solvent); Osmotic pressure π in atm or Pa with R matching pressure units.",
      laboratoryAndIndustrialApplications:
        "KMnO₄ redox titrations, ethylene glycol radiator antifreeze, IV saline isotonic matching, and RO water purification.",
    },
    mechanismAndConditionNotes:
      "In KMnO₄ vs. oxalic acid titration, warm the flask to 60–70°C initially because the reaction is slow at room temperature until autocatalytic Mn²⁺ ions form; no external indicator is needed.",
    commonMistakes: [
      "Choosing the solution with highest (i × C) as having the highest freezing point — higher (i × C) causes LARGER freezing point depression, so it has the LOWEST freezing point!",
      "Forgetting to warm oxalic acid before KMnO₄ titration or adding HNO₃/HCl instead of dilute H₂SO₄ during KMnO₄ titration (HCl gets oxidized to Cl₂).",
      "Confusing Molarity (mol/L solution, changes with temperature) with Molality (mol/kg solvent, temperature-independent).",
      "Ignoring van't Hoff factor i when computing ΔT_b or π for ionic salts like NaCl or K₂SO₄.",
    ],
    quickFacts: [
      "1 Molar (1 M) aqueous solution is ALWAYS more concentrated than 1 Molal (1 m) aqueous solution.",
      "Deep-sea divers use He–O₂ cylinders ('heliox') because helium has low blood solubility (Henry's law), preventing painful nitrogen 'bends'.",
      "Adding salt to ice lowers freezing point below 0°C (freezing mixture).",
      "KMnO₄ acts as a self-indicator; K₂Cr₂O₇ requires diphenylamine external/internal indicator.",
    ],
  },
  {
    id: "electrochemistry-kinetics",
    name: "Electrochemistry & Chemical Kinetics",
    domain: "Physical Chemistry",
    gradeLevel: "Class 12",
    subtitle: "Galvanic/electrolytic cells, Nernst equation, Kohlrausch law, rate laws, half-life & Arrhenius",
    image: "/images/chemistry/electrochemistry-kinetics.svg",
    heroFormula: "E = E° − (0.0591/n)log Q  |  m = ZIt  |  t₁/₂ = 0.693/k  |  k = A e^(−E_a/RT)",
    whatIsIt:
      "Combines redox electrical energy conversion (galvanic cells, Nernst potentials, Faraday electrolysis, molar conductance) with reaction rate laws, order/molecularity, half-lives, and temperature catalysis (Arrhenius).",
    whereApplied:
      "Applies to batteries/fuel cells, electroplating, corrosion control, conductivity meters, radioactive/chemical half-lives, and catalyst design.",
    purpose:
      "To compute cell EMFs under non-standard concentrations, electrolyzed mass deposits, reaction orders, and activation energies.",
    keyMetrics: [
      { label: "Faraday 1st Law", value: "m = Z · I · t = (E / 96500) · Q" },
      { label: "Nernst Eq. (298 K)", value: "E = E° − (0.0591 / n) log₁₀ Q" },
      { label: "0-Order Half-Life", value: "t₁/₂ = [A]₀ / (2k)  (∝ [A]₀)" },
      { label: "1st-Order Rate & t₁/₂", value: "k = (2.303/t) log([A]₀/[A])  |  t₁/₂ = 0.693/k" },
      { label: "Arrhenius Equation", value: "k = A e^(−E_a / RT)" },
      { label: "Electrochemical Gas at STP", value: "1 F liberates 11.2 L H₂, 5.6 L O₂, 11.2 L Cl₂" },
    ],
    howItWorks: [
      "Galvanic vs. Electrolytic Polarity: In galvanic cells (spontaneous ΔG < 0), Anode (oxidation) is negative (−) and Cathode (reduction) is positive (+); electrons flow Anode → Cathode. In electrolytic cells, Anode is (+) and Cathode is (−).",
      "Nernst Potential & Equilibrium: Non-standard ion concentrations shift cell EMF via E = E° − (0.0591/n) log Q; at equilibrium E_cell = 0 so E°_cell = (0.0591/n) log K_c.",
      "Conductance & Kohlrausch's Law: Specific conductivity κ decreases with dilution (fewer ions/mL), while molar conductivity Λ_m = 1000κ/M increases with dilution; Λ°_m equals sum of limiting ionic conductivities.",
      "Rate Law & Integrated Orders: Rate = k[A]^x[B]^y (order x+y is experimental, can be zero/fractional; molecularity is an integer ≥1 for an elementary step).",
      "Activation Energy & Catalysis: Reactants must surpass barrier E_a; catalysts provide an alternative lower-E_a pathway accelerating both forward & reverse rates equally.",
    ],
    types: [
      {
        name: "Preferential Discharge in Electrolysis",
        formula: "Aq. NaCl (Pt): Cathode 2H₂O + 2e⁻ → H₂↑ + 2OH⁻  |  Anode 2Cl⁻ → Cl₂↑ + 2e⁻",
        description:
          "At cathode, higher E°_red reduces first (Cu²⁺ before H⁺; H⁺ before Na⁺ in aqueous NaCl!). Using Hg cathode or molten NaCl yields Na metal instead of H₂.",
      },
      {
        name: "Primary, Secondary & Fuel Cells",
        formula: "Lead-Acid: Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O  |  Fuel Cell: 2H₂ + O₂ → 2H₂O",
        description:
          "Primary (Dry cell Zn/MnO₂, Mercury cell Zn/HgO 1.35 V constant), Secondary rechargeable (Lead-acid 2 V/cell, Ni-Cd, Li-ion), Fuel cell (H₂–O₂ alkaline ~70% efficiency).",
      },
      {
        name: "Reaction Order Signatures (Units of k)",
        formula: "Units of k = (mol L⁻¹)^(1−n) s⁻¹  (0th: mol/L·s | 1st: s⁻¹ | 2nd: L/mol·s)",
        description:
          "Zero-order (photochemical H₂+Cl₂, NH₃ on Pt at high P); First-order (N₂O₅, radioactive decay); Second-order (2NO₂ → 2NO + O₂).",
      },
      {
        name: "Pseudo-First-Order Reactions",
        formula: "CH₃COOC₂H₅ + H₂O(excess) —(H⁺)→ CH₃COOH + C₂H₅OH  [Rate = k'[Ester]]",
        description:
          "Acid-catalyzed ester hydrolysis and cane sugar (C₁₂H₂₂O₁₁) inversion involve water in huge excess so bimolecular reactions follow first-order kinetics.",
      },
    ],
    overview:
      "Electrochemistry links ΔG° = −nFE° to galvanic batteries and Faraday electrolysis, while kinetics quantifies how fast reactions reach equilibrium via integrated rate laws and Arrhenius activation barriers.",
    keyPrinciples: [
      "Stronger reducing agents have more negative E°_red (Li is strongest reducing agent in water); stronger oxidizing agents have more positive E°_red (F₂).",
      "Salt bridge (KCl/KNO₃/NH₄NO₃ agar gel) completes the circuit, maintains electrical neutrality, and minimizes liquid-junction potential.",
      "For a first-order reaction, half-life t₁/₂ = 0.693/k is strictly independent of initial reactant concentration [A]₀; t_99.9% ≈ 10 × t₁/₂.",
      "Rusting of iron is an electrochemical cell accelerated by moisture, dissolved O₂, CO₂/H⁺, and NaCl; prevented by sacrificial Zn galvanization (even if scratched!).",
    ],
    concepts: [
      {
        name: "Cell EMF, ΔG° & Equilibrium Constant",
        formula: "E°_cell = E°_cathode − E°_anode  |  ΔG° = −nFE°_cell = −2.303 RT log K_c",
        explanation:
          "Notice E° is an intensive property (never multiply E° by stoichiometric coefficients when doubling half-reactions—always add ΔG° values instead!).",
        examNote:
          "If converting Fe³⁺ → Fe from Fe³⁺→Fe²⁺ and Fe²⁺→Fe, add n·E° values: 3E°₃ = 1E°₁ + 2E°₂.",
      },
      {
        name: "Kohlrausch Law & Ostwald Degree of Dissociation",
        formula: "Λ°_m(CH₃COOH) = Λ°_m(CH₃COONa) + Λ°_m(HCl) − Λ°_m(NaCl)  |  α = Λ_m / Λ°_m",
        explanation:
          "Computes limiting molar conductivity of weak electrolytes cleanly from strong electrolyte measurements.",
      },
      {
        name: "Arrhenius Plot & Two-Temperature Formula",
        formula: "log(k₂/k₁) = (E_a / 2.303 R) · [(T₂ − T₁)/(T₁ T₂)]  |  Slope of ln k vs 1/T = −E_a/R",
        explanation:
          "Rate roughly doubles or triples for every 10°C temperature rise near room temperature due to exponential increase in molecules with KE ≥ E_a.",
      },
      {
        name: "Differential vs. Integrated Kinetics Plots",
        formula: "0-order: [A] vs t linear (slope −k)  |  1st-order: ln[A] vs t linear (slope −k)",
        explanation:
          "Checking linear plot slopes distinguishes zero-, first-, and second-order (1/[A] vs t) reaction mechanisms.",
      },
    ],
    equationsAndUnits: {
      coreEquationsAndReactions: "m = ZIt;  E = E° − (0.0591/n)logQ;  Λ_m = 1000κ/M;  k = (2.303/t)log(a/(a−x));  k = A e^(−E_a/RT)",
      unitsAndConditions:
        "κ in S·cm⁻¹ or S·m⁻¹; Λ_m in S·cm²·mol⁻¹; 1st-order k in s⁻¹ or min⁻¹; Activation energy E_a in kJ/mol (use R = 8.314 J/mol·K!).",
      laboratoryAndIndustrialApplications:
        "Chlor-alkali membrane process, Hall-Héroult Al extraction, copper electrorefining, lithium-ion batteries, and catalytic converters.",
    },
    mechanismAndConditionNotes:
      "During electrolysis of aqueous NaCl using inert Pt electrodes: Cathode evolves H₂ gas (leaving NaOH alkaline solution) and Anode evolves Cl₂ gas.",
    commonMistakes: [
      "Multiplying E° values by 2 when doubling a half-reaction — E° is intensive! Convert via ΔG° = −nFE°.",
      "Confusing specific conductance κ (decreases with dilution) with molar conductance Λ_m (increases with dilution).",
      "Saying a catalyst alters ΔH or ΔG of reaction — catalysts ONLY lower E_a and leave ΔH, ΔG, and equilibrium K untouched.",
      "Using E_a in kJ with R = 8.314 J/mol·K without multiplying E_a by 1000.",
    ],
    quickFacts: [
      "Standard Hydrogen Electrode (SHE) is assigned E° = 0.00 V at 298 K, 1 atm H₂, 1 M H⁺.",
      "For a first-order reaction, time for 75% completion equals 2 × t₁/₂, and time for 99.9% ≈ 10 × t₁/₂.",
      "Order of reaction can be zero, fractional, or negative; Molecularity is strictly 1, 2, or 3.",
      "In a Lead-acid battery during discharge, density of H₂SO₄ drops as both Pb and PbO₂ convert into PbSO₄.",
    ],
  },
];
