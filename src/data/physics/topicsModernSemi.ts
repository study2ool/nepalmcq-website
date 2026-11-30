import type { PhysicsTopic } from "./types";
import { PHYSICS_IMAGES } from "../../assets/assetPaths";

export const MODERN_SEMI_TOPICS: PhysicsTopic[] = [
  {
    id: "quantum-photoelectric-xray",
    name: "Photons, Photoelectric Effect & X-Rays",
    domain: "Modern & Nuclear",
    gradeLevel: "Class 12",
    subtitle: "Planck energy quanta, Einstein's photoelectric law, Millikan's stopping potential, de Broglie matter waves, and X-rays",
    image: "/images/physics/quantum-photoelectric-xray.svg",
    whatIsIt:
      "The dawn of quantum physics demonstrating wave–particle duality: electromagnetic light arrives in discrete energy packets called photons (E = hf), material particles like electrons exhibit wave interference (λ = h/p), and braking high-speed electrons generates penetrating X-rays.",
    whereApplied:
      "Solar photovoltaic cells, CCD/CMOS digital camera sensors, night-vision photomultipliers, electron microscopes, medical X-ray radiography, and XRD crystal diffraction.",
    purpose:
      "To explain why light frequency (not brightness) unlocks electron emission, relate accelerating voltage to matter wavelength, and compute X-ray cutoff limits and crystal spacing.",
    keyMetrics: [
      { label: "Planck's Constant (h)", value: "6.626 × 10⁻³⁴ J·s" },
      { label: "Shortcut hc Product", value: "hc ≈ 1240 eV·nm (or 12,400 eV·Å)" },
      { label: "Einstein Photoelectric Law", value: "hf = Φ₀ + KE_max = hf₀ + eV_s" },
      { label: "de Broglie Electron λ", value: "λ ≈ 12.27 / √V  Å (at voltage V)" },
      { label: "Min X-Ray Cutoff λ_min", value: "λ_min = hc / (eV) ≈ 12,400 / V  Å" },
      { label: "Bragg's Crystal Law", value: "2 d sinθ = n λ" },
    ],
    howItWorks: [
      "Photon Quantization: Light of frequency f consists of massless photons traveling at c, each carrying energy E = hf = hc/λ and momentum p = h/λ.",
      "Photoelectric Threshold: Inside a metal cathode, one electron absorbs ONE photon instantaneously (~10⁻⁹ s); if hf < work function Φ₀, zero electrons escape regardless of how bright the lamp is!",
      "Stopping Potential & Brightness: Above threshold frequency (f > f₀), surplus energy hf − Φ₀ becomes maximum photoelectron kinetic energy eV_s; boosting light intensity increases photon COUNT (raising photocurrent) without changing KE_max.",
      "de Broglie Matter Waves: Any moving mass carries wavelength λ = h/p = h/(mv)—confirmable via Davisson–Germer electron diffraction off nickel crystals.",
      "X-Ray Production (Coolidge Tube): Electrons boiled from a heated filament accelerate across 20–100 kV to slam into a high-melting tungsten/molybdenum anode, producing continuous Bremsstrahlung braking X-rays (down to λ_min = hc/eV) plus sharp characteristic Kα/Kβ spikes.",
    ],
    types: [
      {
        name: "Photoelectric Variables (Intensity vs. Frequency)",
        description:
          "Raising Frequency f → increases KE_max & Stopping Potential V_s linearly (saturation current stays unchanged). Raising Intensity I → increases Saturation Photocurrent proportionally (KE_max & V_s stay unchanged!).",
      },
      {
        name: "Continuous vs. Characteristic X-Rays",
        description:
          "Continuous X-rays arise from sudden deceleration (Bremsstrahlung) of bombarding electrons (λ_min depends ONLY on tube voltage V); Characteristic Kα/Kβ X-rays arise from inner-shell atomic transitions (λ depends ONLY on target atomic number Z per Moseley's law).",
      },
      {
        name: "Hard vs. Soft X-Rays",
        description:
          "Hard X-rays (high voltage, shorter λ < 1 Å, high energy & penetration for bone imaging/CT) vs. Soft X-rays (lower voltage, longer λ, easily absorbed).",
      },
      {
        name: "Electron Acceleration & Specific Charge (e/m)",
        description:
          "Thomson's crossed E & B fields select v = E/B to measure electron e/m = 1.76 × 10¹¹ C/kg; Millikan's oil-drop quantized charge e = 1.6 × 10⁻¹⁹ C.",
      },
    ],
    overview:
      "Modern quantum physics overthrew classical wave assumptions: light behaves as discrete particle-like photons in photoelectric emission and X-ray generation, while electrons act as waves with λ = h/p enabling nanoscale electron microscopy.",
    keyPrinciples: [
      "The slope of Stopping Potential (V_s) vs. Frequency (f) graph is a universal constant h / e (~4.14 × 10⁻¹⁵ V·s) completely INDEPENDENT of the metal choice!",
      "Work function Φ₀ = hc / λ₀ is lowest in alkali metals (Cesium Φ ≈ 2.1 eV responds even to visible light; Zinc/Copper require UV).",
      "Einstein's 1921 Nobel Prize was awarded specifically for his explanation of the Photoelectric Effect—NOT relativity!",
      "Moseley's Law (√f = a(Z − b)) proved atomic number Z—not atomic mass—determines periodic table order and characteristic X-ray frequencies.",
    ],
    concepts: [
      {
        name: "Einstein's Equation & Graph Analysis",
        formula: "V_s = (h/e) f − (Φ₀/e)  |  KE_max = hc (1/λ − 1/λ₀)",
        explanation:
          "Plotting V_s vs. f gives parallel straight lines for all metals with identical slope h/e, x-intercept equal to threshold frequency f₀, and y-intercept equal to −Φ₀/e.",
      },
      {
        name: "de Broglie Wavelength of Various Particles",
        formula: "λ = h / √(2 m K) = h / √(2 m q V)  |  Thermal neutron: λ = h / √(3 m k_B T)",
        explanation:
          "If an electron and a proton share the same kinetic energy, the lighter electron has ~43× LONGER wavelength (√(1836)) than the proton!",
      },
      {
        name: "X-Ray Cutoff Wavelength & Tube Efficiency",
        formula: "λ_min = hc / (eV) ≈ 12,400 / V (Å)  |  <1% energy becomes X-rays (~99% heat!)",
        explanation:
          "λ_min occurs when a single electron dumps 100% of its kinetic energy eV into a single Bremsstrahlung photon—requiring water/oil cooling of the heavy tungsten target.",
      },
      {
        name: "Bragg Diffraction & Compton Effect",
        formula: "2d sinθ = n λ  |  Δλ = (h / m_e c)(1 − cosφ)",
        explanation:
          "Compton scattering of X-rays off free electrons shifts scattered wavelength longer by up to 2λ_c (~0.048 Å at 180°), proving photons carry genuine relativistic momentum p = h/λ.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "E = hf = hc/λ; hf = Φ₀ + eV_s; λ = h/mv; λ_min = hc/(eV); 2d sinθ = nλ",
      siUnitsAndDimensions:
        "Planck Constant h: J·s [ML²T⁻¹] (same dimensions as Angular Momentum!); Work Function Φ: eV or J; Specific charge e/m: C/kg [M⁻¹TA].",
      realWorldApplications:
        "Solar panels, automatic streetlamps/photocells, medical diagnostic X-rays & CT scanners, crystallography (DNA double helix discovery via XRD!), and scanning/transmission electron microscopes.",
    },
    dimensionalAndVectorNotes:
      "1 eV = 1.6 × 10⁻¹⁹ J. Memorize hc = 1240 eV·nm (or 12,400 eV·Å) — it turns lengthy 6.63×10⁻³⁴ × 3×10⁸ divisions into 2-second mental math!",
    commonMistakes: [
      "Thinking increasing light brightness (intensity) increases photoelectron speed or stopping potential: intensity ONLY increases number of emitted electrons/sec (photocurrent).",
      "Assuming characteristic X-ray wavelength changes when anode accelerating voltage increases: raising V lowers continuous λ_min, whereas Kα/Kβ wavelengths stay locked to target element Z!",
      "Forgetting to convert work function from eV to Joules (×1.6×10⁻¹⁹) if using SI units.",
    ],
    quickFacts: [
      "Planck's constant h has the exact same SI unit and dimensions ([ML²T⁻¹]) as Angular Momentum!",
      "When wavelength of incident light halves, stopping potential INCREASES by MORE than double (since KE_max = hc/λ − Φ₀).",
      "For electron microscopy, electrons accelerated through 100 V have λ ≈ 1.23 Å—comparable to atomic spacing, giving ~1,000× better resolution than visible light.",
      "Zero photoelectric emission occurs if photon energy < Φ₀, even under a megawatt laser (for single-photon absorption).",
    ],
  },
  {
    id: "atomic-nuclear-physics",
    name: "Atomic Spectra, Radioactivity & Nuclear Physics",
    domain: "Modern & Nuclear",
    gradeLevel: "Class 12",
    subtitle: "Bohr quantized orbits, hydrogen spectral series, half-life decay law, binding energy, and fission/fusion",
    image: PHYSICS_IMAGES.nuclearAtlas,
    whatIsIt:
      "Quantum atomic and subatomic nuclear physics—explaining quantized electron shells and sharp line emission spectra around a dense femtometer nucleus, radioactive α/β/γ transmutation rates, and Einstein mass-energy release E = Δmc².",
    whereApplied:
      "Atomic spectroscopy, ruby/He–Ne lasers, radiocarbon C-14 archaeological dating, nuclear fission reactors, solar hydrogen fusion, PET scans, and cancer radiotherapy.",
    purpose:
      "To calculate atomic orbital radii, ionization energies, emission wavelengths, remaining radioactive nuclei over time, and nuclear reaction Q-values.",
    keyMetrics: [
      { label: "Bohr Radius (a₀, n=1 H)", value: "0.529 Å (rn = 0.529 n² / Z Å)" },
      { label: "Ground State Energy (H)", value: "E₁ = −13.6 eV (En = −13.6 Z² / n² eV)" },
      { label: "Rydberg Constant (R_H)", value: "1.097 × 10⁷ m⁻¹" },
      { label: "Nuclear Radius Law", value: "R = R₀ A^(1/3)  (R₀ ≈ 1.2 fm)" },
      { label: "1 Atomic Mass Unit (1 u)", value: "931.5 MeV / c²" },
      { label: "Half-Life & Mean Life", value: "T₁/₂ = 0.693 / λ  |  τ = 1 / λ" },
    ],
    howItWorks: [
      "Bohr Postulates: Electrons orbit only in stationary non-radiating shells where angular momentum is quantized (L = n h / 2π), radiating a discrete photon hf = E_initial − E_final only when jumping downward.",
      "Hydrogen Emission Series: Jumps down to n₁ = 1 emit UV Lyman series; jumps to n₁ = 2 emit visible Balmer series; jumps to n₁ = 3, 4, 5 emit infrared Paschen, Brackett, and Pfund lines.",
      "Nuclear Stability & Binding: Short-range attractive Strong Nuclear Force holds protons and neutrons tightly inside radius ~1.2 A^(1/3) fm; mass defect Δm converts into binding energy E = Δmc² peaking around Iron-56 (~8.8 MeV/nucleon).",
      "Exponential Radioactive Decay: Unstable nuclei decay randomly at rate dN/dt = −λN regardless of temperature or chemistry, halving remaining population every T₁/₂ = ln(2)/λ.",
      "Fission vs. Fusion: Heavy unstable nuclei (U-235) split into mid-mass fragments releasing ~200 MeV per fission, while ultra-light nuclei (²H + ³H) fuse into Helium releasing ~17.6 MeV (much higher energy per kg!).",
    ],
    types: [
      {
        name: "Hydrogen Spectral Series (Lyman to Pfund)",
        description:
          "Lyman (to n=1, Ultraviolet), Balmer (to n=2, Visible Hα red 656 nm to Hδ violet), Paschen (to n=3, Near-IR), Brackett (to n=4, IR), Pfund (to n=5, Far-IR).",
      },
      {
        name: "Alpha (α), Beta (β⁻ / β⁺) & Gamma (γ) Decay",
        description:
          "α (⁴He nucleus): Z decreases by 2, A decreases by 4 (high ionization, stopped by paper). β⁻ (electron + antineutrino): Z increases by 1, A unchanged. γ (high-energy photon): Z & A unchanged, lowers excited nuclear state.",
      },
      {
        name: "Isotopes, Isobars & Isotones",
        description:
          "Isotopes = same proton Z (¹²C, ¹⁴C — identical chemistry); Isobars = same mass A (¹⁴C, ¹⁴N); Isotones = same neutron N = A − Z (³H, ⁴He).",
      },
      {
        name: "Nuclear Fission vs. Thermonuclear Fusion",
        description:
          "Fission splits U-235/Pu-239 with slow thermal neutrons (~200 MeV/event, chain reaction moderated by heavy water/graphite); Fusion merges H isotopes at >10⁷ K in stars (~17.6 MeV/event, ~4× higher energy per gram, minimal long-lived waste).",
      },
    ],
    overview:
      "Atomic and nuclear physics reveal quantized energy ladders inside atoms and immense binding forces inside the nucleus—powering spectroscopy, radioactive dating, medical isotopes, stellar fusion, and nuclear electricity.",
    keyPrinciples: [
      "Virial Relation in Bohr Atom: Potential energy U = 2E (negative), Kinetic energy K = −E (positive), Total energy E = −K = U/2 (exact same ratio as satellite orbits!).",
      "Nuclear density is essentially CONSTANT (~2.3 × 10¹⁷ kg/m³) for ALL nuclei from Helium to Uranium because volume V ∝ R³ ∝ A.",
      "Iron-56 (⁵⁶Fe / ⁶²Ni) sits at the peak of the Binding Energy per Nucleon curve (~8.8 MeV/nucleon), explaining why lighter nuclei fuse upward and heavy nuclei fission toward the middle!",
      "1 Becquerel (Bq) = 1 decay/s; 1 Curie (Ci) = 3.7 × 10¹⁰ decays/s (activity of 1 g of Radium-226).",
    ],
    concepts: [
      {
        name: "Bohr Quantization Scaling Laws",
        formula: "r_n ∝ n² / Z  |  v_n ∝ Z / n  |  E_n = −13.6 Z² / n² eV  |  Lines = n(n − 1)/2",
        explanation:
          "From level n down to ground state, an excited electron can emit at most n(n−1)/2 distinct spectral wavelengths; Hydrogen ionization energy from n=1 is +13.6 eV (from n=2 is +3.4 eV).",
      },
      {
        name: "Radioactive Activity & Half-Life Math",
        formula: "N(t) = N₀ (½)^(t / T₁/₂)  |  A = λ N  |  Effective λ_eff = λ₁ + λ₂ (parallel decays)",
        explanation:
          "After 1 half-life 50% remains; after 2 half-lives 25%; after 3 half-lives 12.5%. Mean life τ = 1.44 × T₁/₂ (where 37% = 1/e remains).",
      },
      {
        name: "Mass Defect & Reaction Q-Value",
        formula: "Δm = [Z m_p + (A − Z) m_n] − M_nucleus  |  Q = (BE_products − BE_reactants)",
        explanation:
          "Exothermic nuclear reactions (Q > 0) occur whenever products are MORE tightly bound (higher BE/nucleon and slightly LOWER total rest mass) than reactants.",
      },
      {
        name: "Control Rods vs. Moderators in Nuclear Reactors",
        formula: "Moderator (D₂O, graphite) slows neutrons · Control rods (Cd, Boron) absorb neutrons",
        explanation:
          "Slow 'thermal' neutrons (~0.025 eV) trigger U-235 fission efficiently; Cadmium/Boron control rods adjust multiplication factor k = 1 for steady critical power.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "En = −13.6 Z²/n² eV; 1/λ = R_H Z²(1/n₁² − 1/n₂²); N = N₀e^(−λt); E = Δmc²",
      siUnitsAndDimensions:
        "Activity: Becquerel (Bq = s⁻¹) [T⁻¹]; Decay Constant λ: s⁻¹ [T⁻¹]; 1 Fermi (fm) = 10⁻¹⁵ m; 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c².",
      realWorldApplications:
        "Stellar spectral classification, atomic clocks, C-14 fossil dating (T₁/₂ = 5730 yrs), I-131/Co-60 medical radiotherapy, smoke detectors (Am-241), and nuclear power plants.",
    },
    dimensionalAndVectorNotes:
      "Always check whether a question asks for fraction REMAINING (N/N₀ = (½)^n) or fraction DECAYED (1 − (½)^n)! Also remember binding energy = mass defect × 931.5 MeV when masses are given in atomic mass units (u).",
    commonMistakes: [
      "Thinking 2 half-lives means 100% of a radioactive sample has decayed: 25% still remains (50% → 25% → 12.5% → ... never hits strict zero exponentially).",
      "Confusing nuclear Moderator (slows fast neutrons down to thermal speeds without absorbing them) with Control Rods (absorbs excess neutrons to stop runaway fission).",
      "Thinking β⁻ electrons already lived inside the nucleus: inside the nucleus a neutron converts into a proton + β⁻ electron + antineutrino (n → p + e⁻ + ν̄_e)!",
    ],
    quickFacts: [
      "Rutherford alpha-scattering proved the atom is mostly empty space with a tiny (~10⁻¹⁴ m), massive, positively charged nucleus at the center.",
      "Discovery of the neutrino (ν̄) by Pauli & Fermi explained why β-decay electrons emerge with a continuous energy spectrum rather than a single sharp energy!",
      "A stationary parent nucleus decaying by α-emission splits kinetic energy inversely by mass: light α takes ~(A−4)/A (~98%) of Q-energy while heavy daughter recoils gently.",
      "Laser stands for Light Amplification by Stimulated Emission of Radiation—requiring population inversion and metastable states.",
    ],
  },
  {
    id: "semiconductors-diodes-transistors",
    name: "Semiconductors, P-N Diodes & Transistors",
    domain: "Semiconductors & Logic",
    gradeLevel: "Class 12",
    subtitle: "Energy band gaps, n/p-type doping, P-N junction barrier, rectifiers, Zener/LEDs, and BJT amplifiers",
    image: PHYSICS_IMAGES.semiconductorAtlas,
    whatIsIt:
      "Solid-state electronics exploiting crystalline silicon and germanium—whose intermediate energy band gaps (~1.1 eV & ~0.7 eV) and controllable pentavalent/trivalent doping enable one-way P-N diodes, voltage regulators, LEDs, solar cells, and amplifying transistors.",
    whereApplied:
      "AC-to-DC phone chargers, surge-protecting Zener regulators, LED lighting & fiber lasers, solar panels, audio/RF amplifiers, and billions of switches inside computer CPUs.",
    purpose:
      "To control conductivity dynamically using electric fields and carrier concentration gradients, rectifying alternating currents and amplifying weak analog signals.",
    keyMetrics: [
      { label: "Band Gap (Si / Ge)", value: "Si: 1.1 eV · Ge: 0.7 eV (C: 5.4 eV)" },
      { label: "Barrier Knee Voltage", value: "Si: ~0.7 V · Ge: ~0.3 V" },
      { label: "Mass Action Law", value: "n_e · n_h = n_i² (at thermal equilibrium)" },
      { label: "Half vs. Full-Wave Ripple", value: "Half: f_out = f_in · Full: f_out = 2 f_in" },
      { label: "Rectifier Peak Efficiency", value: "Half: 40.6% · Full-Wave/Bridge: 81.2%" },
      { label: "BJT Current Gains", value: "α = Ic/Ie (<1)  |  β = Ic/Ib = α/(1 − α)" },
    ],
    howItWorks: [
      "Energy Band Separation: Solids form filled Valence Bands and empty Conduction Bands separated by forbidden gap Eg; conductors overlap (Eg = 0), insulators exceed >3–5 eV, and semiconductors sit near ~1 eV so thermal excitation frees electron–hole pairs.",
      "Doping (n-type & p-type): Adding pentavalent Phosphorus/Arsenic (5 valence e⁻) creates electron-rich n-type silicon; adding trivalent Boron/Indium/Gallium (3 valence e⁻) creates hole-rich p-type silicon—remaining electrically NEUTRAL overall!",
      "P-N Junction Depletion Layer: Electrons diffuse from n→p and holes from p→n, leaving behind immobile + donor ions (n-side) and − acceptor ions (p-side) that build a ~0.7 V barrier stopping further net flow.",
      "Forward vs. Reverse Bias: Forward bias (+ to p, − to n) shrinks the depletion layer and conducts sharply above knee voltage (~0.7 V); Reverse bias (+ to n, − to p) widens the barrier, permitting only tiny minority drift leakage until Zener/avalanche breakdown.",
      "Transistor Action (BJT): In an active NPN transistor (Emitter-Base forward biased, Collector-Base reverse biased), heavy emitter electron injection sweeps ~98% right through the paper-thin lightly doped base into the collector—making a tiny base current Ib control a huge collector current Ic = β Ib!",
    ],
    types: [
      {
        name: "Intrinsic vs. Extrinsic (n-type & p-type) Semiconductors",
        description:
          "Intrinsic (pure Si/Ge): ne = nh = ni. n-type (donor doped, e.g. P, As, Sb): ne ≫ nh. p-type (acceptor doped, e.g. B, Al, In): nh ≫ ne. BOTH remain net electrically neutral!",
      },
      {
        name: "Rectifier Circuits (Half-Wave vs. Full-Wave / Bridge)",
        description:
          "Half-wave (1 diode) passes only positive half-cycles (max η = 40.6%, f_ripple = f). Center-tapped Full-wave (2 diodes) and Bridge Rectifier (4 diodes) invert both halves (max η = 81.2%, f_ripple = 2f), smoothed by shunt capacitors.",
      },
      {
        name: "Special Purpose P-N Diodes",
        description:
          "Zener Diode (heavily doped, sharp REVERSE breakdown for constant voltage regulation); LED (forward-biased direct-bandgap GaAsP emitting photons); Photodiode (reverse-biased light sensor); Solar Cell (zero external bias photovoltaic EMF).",
      },
      {
        name: "NPN vs. PNP Bipolar Junction Transistors",
        description:
          "Three regions: Emitter (heavily doped, widest carrier source), Base (very thin & lightly doped), Collector (largest physical area to dissipate heat, moderately doped). Common Emitter (CE) gives highest voltage & power gain with 180° phase inversion.",
      },
    ],
    overview:
      "Semiconductor physics bridges quantum band gaps and practical electronics. By doping silicon crystals and stacking P–N junctions, engineers build rectifiers, voltage regulators, LEDs, solar cells, and amplifying transistors.",
    keyPrinciples: [
      "Semiconductors have a NEGATIVE temperature coefficient of resistance: heating frees exponentially more electron–hole pairs, dropping resistance (unlike metals!).",
      "At 0 K (absolute zero), a pure intrinsic semiconductor behaves as a PERFECT INSULATOR because its valence band is completely full and conduction band completely empty.",
      "In a BJT, emitter current always splits as IE = IB + IC; since α = IC/IE (~0.95–0.99), common-emitter current gain β = IC/IB = α/(1−α) easily reaches 50–300.",
      "Common-Emitter (CE) BJT amplifier inverts output signal by 180° relative to input, while Common-Base (CB) and Common-Collector (CC) keep 0° phase.",
    ],
    concepts: [
      {
        name: "Silicon Doping & Conductivity",
        formula: "σ = e (n_e μ_e + n_h μ_h)  |  n_e · n_h = n_i²",
        explanation:
          "Electron mobility μ_e (~3× hole mobility μ_h in Si) makes n-type semiconductors slightly faster and higher-conductivity than equally doped p-type.",
      },
      {
        name: "Zener Voltage Regulator Action",
        formula: "I_series = (V_in − V_z) / R_s  |  V_out = V_z (constant across load)",
        explanation:
          "Operated strictly in REVERSE breakdown: as input voltage or load current fluctuates, Zener absorbs excess current while pinning load voltage steadily at Vz.",
      },
      {
        name: "BJT Gains & CE Amplifier Output",
        formula: "β = ΔIc / ΔIb = α / (1 − α)  |  Voltage Gain A_v = β (R_out / R_in)  |  Power Gain = β · A_v",
        explanation:
          "Because β ≫ 1, CE configuration delivers high current, voltage, and power gain simultaneously.",
      },
      {
        name: "LED Band Gap vs. Emitted Color",
        formula: "E_g ≥ hc / λ  (Red GaAsP ~1.8 eV → Blue/White GaN ~2.8–3.2 eV)",
        explanation:
          "Ordinary Silicon/Germanium are indirect-bandgap and emit heat instead of visible light; LEDs require direct-bandgap compound semiconductors like GaAs, GaP, or GaN.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "ne·nh = ni²; σ = e(neμe + nhμh); IE = IB + IC; β = α/(1−α); Av = −β(RL/Ri)",
      siUnitsAndDimensions:
        "Band Gap Eg & Barrier Potential: eV / Volt; Mobility μ = vd / E: m²/(V·s); Current Gains α & β: dimensionless ratios.",
      realWorldApplications:
        "AC-to-DC adapters, surge protectors, street & display LEDs, solar arrays, fiber-optic laser/photodiode links, and audio/radio transistor amplifiers.",
    },
    dimensionalAndVectorNotes:
      "On transistor schematic symbols, the emitter arrow ALWAYS points in the direction of conventional positive current flow: pointing OUTWARD for NPN ('Not Pointing iN') and INWARD for PNP ('Pointing iN Proudly').",
    commonMistakes: [
      "Thinking an n-type semiconductor is negatively charged or p-type is positively charged: BOTH contain equal numbers of protons and electrons overall and are 100% electrically NEUTRAL!",
      "Operating an LED in reverse bias or a Zener voltage regulator in forward bias: LEDs glow in FORWARD bias, while Zeners regulate specifically in REVERSE breakdown.",
      "Thinking full-wave bridge rectifier output ripple frequency equals mains 50 Hz: inverting negative half-cycles DOUBLES ripple frequency to 100 Hz!",
    ],
    quickFacts: [
      "Doping mnemonic: Pentavalent 'Donor' gives n-type (P, As, Sb); Trivalent 'Acceptor' gives p-type (B, Al, Ga, In).",
      "In a BJT, Emitter is MOST heavily doped, Collector is LARGEST in physical area (for heat dissipation), and Base is THINNEST & lightly doped.",
      "Germanium knee voltage (~0.3 V) turns on earlier than Silicon (~0.7 V), while Silicon handles much higher operating temperatures with tiny reverse leakage.",
      "Bridge rectifier needs 4 diodes (no center-tap transformer needed), whereas center-tapped full-wave needs 2 diodes.",
    ],
  },
  {
    id: "digital-logic-communications",
    name: "Digital Logic Gates & Communication Systems",
    domain: "Semiconductors & Logic",
    gradeLevel: "Class 12",
    subtitle: "Binary Boolean algebra, basic & universal NAND/NOR gates, truth tables, AM/FM modulation, and fiber links",
    image: "/images/physics/digital-logic-communications.svg",
    whatIsIt:
      "Digital electronics and communication physics—representing binary 0/1 voltage levels through Boolean logic gates (building blocks of microprocessors) alongside high-frequency carrier modulation and optical waveguides transmitting signals globally.",
    whereApplied:
      "Microprocessors, arithmetic logic units (ALUs), digital memory flip-flops, fire/security alarms, AM/FM radio broadcasting, satellite links, and fiber-optic internet.",
    purpose:
      "To evaluate logic gate outputs using Boolean laws and truth tables, construct any circuit from universal NAND/NOR gates, and compute modulation indices, bandwidths, and antenna/LOS ranges.",
    keyMetrics: [
      { label: "Binary Logic Levels", value: "LOW = 0 (~0 V) · HIGH = 1 (~+5 V)" },
      { label: "Universal Logic Gates", value: "NAND and NOR (build ANY gate)" },
      { label: "De Morgan's Theorems", value: "(A+B)' = A'·B'  |  (A·B)' = A' + B'" },
      { label: "AM Modulation Index (μ)", value: "μ = Am / Ac  (ideal 0 < μ ≤ 1)" },
      { label: "AM Bandwidth & Power", value: "BW = 2 fm  |  Pt = Pc (1 + μ² / 2)" },
      { label: "LOS Radio Horizon Range", value: "d = √(2 R h_t) + √(2 R h_r)" },
    ],
    howItWorks: [
      "Binary Switching: Unlike continuous analog waves, digital circuits snap transistors cleanly between cutoff (0) and saturation (1), giving extraordinary noise immunity.",
      "Basic Logic Operations: NOT inverts (Y = A'), OR outputs 1 if ANY input is 1 (Y = A + B), and AND outputs 1 ONLY if ALL inputs are 1 (Y = A · B).",
      "Universal & Derived Gates: Inverting outputs gives NAND and NOR; bubbling both inputs/outputs converts AND ↔ OR via De Morgan's laws—allowing ANY complex processor to be fabricated using solely NAND (or NOR) gates!",
      "Carrier Modulation: Baseband voice/audio (~20 kHz) cannot radiate efficiently on practical antennas (λ/4 would be kilometers long!), so it modulates a high-frequency MHz–GHz carrier's Amplitude (AM) or Frequency (FM).",
      "Optical Fiber Transmission: Lasers modulate digital light pulses down hair-thin glass cores coated in lower-index cladding, trapping light by Total Internal Reflection across continents at terabits/s.",
    ],
    types: [
      {
        name: "Basic Gates (NOT, AND, OR)",
        description:
          "NOT (1-input inverter: 0→1, 1→0); AND (series switches: 1 only when A=1 AND B=1); OR (parallel switches: 0 only when A=0 AND B=0).",
      },
      {
        name: "Universal Gates (NAND, NOR)",
        description:
          "NAND = (A·B)' (output 0 only if all inputs 1); NOR = (A+B)' (output 1 only if all inputs 0). Joining a NAND or NOR's two inputs makes a NOT gate!",
      },
      {
        name: "Exclusive Gates (XOR, XNOR)",
        description:
          "XOR (A ⊕ B = A'B + AB'): outputs 1 when inputs DIFFER (inequality / odd-1s detector, used in binary half-adders!). XNOR: outputs 1 when inputs MATCH.",
      },
      {
        name: "AM vs. FM Radio & Propagation Modes",
        description:
          "AM (low noise immunity, 2fm bandwidth, medium/shortwave skywaves reflecting off ionosphere). FM (high fidelity & noise immunity, constant amplitude, line-of-sight VHF >30 MHz).",
      },
    ],
    overview:
      "Digital logic gates reduce complex computation to binary switches governed by Boolean algebra and De Morgan's laws, while communication physics carries voice, video, and data wirelessly via modulated radio waves or guided optical fibers.",
    keyPrinciples: [
      "For an n-input logic gate, the truth table always has 2ⁿ input combinations (2 inputs → 4 rows; 3 inputs → 8 rows).",
      "De Morgan's Law Shortcut: 'Break the bar, change the sign' — (A + B)' = A' · B' (so a bubbled-input AND gate equals a NOR gate!).",
      "Antenna length must be at least ~λ / 4 for efficient electromagnetic radiation—explaining why audio (~3 kHz, λ = 100 km!) MUST be modulated onto MHz carriers!",
      "Ionospheric skywave reflection works only below ~30–40 MHz; TV/FM/satellite signals (>40 MHz) pass straight through the ionosphere and need line-of-sight towers or geostationary satellites.",
    ],
    concepts: [
      {
        name: "Essential Boolean Algebra Identities",
        formula: "A + A' = 1  |  A · A' = 0  |  A + AB = A  |  A + A'B = A + B",
        explanation:
          "Absorption and De Morgan simplifications shrink multi-gate circuits down to minimum silicon hardware.",
        examNote:
          "Minimum NAND gates needed to build: NOT (1), AND (2), OR (3), NOR (4), XOR (4)!",
      },
      {
        name: "Amplitude Modulation (AM) Sidebands & Power",
        formula: "BW = 2 fm (USB = fc + fm, LSB = fc − fm)  |  Pt = Pc (1 + μ² / 2)",
        explanation:
          "At 100% modulation (μ = 1), total transmitted power is 1.5 Pc—meaning two-thirds wastes power in the carrier while sidebands carry 100% of information!",
        examNote:
          "Over-modulation (μ > 1) clips signal peaks and causes severe envelope distortion.",
      },
      {
        name: "Line-of-Sight (Space Wave) Horizon Distance",
        formula: "d_horizon = √(2 R h)  (Earth radius R ≈ 6,400 km)  |  d_max = √(2 R ht) + √(2 R hr)",
        explanation:
          "Doubling a TV broadcast tower's height increases coverage radius by √2 (~1.414×) and doubles ground coverage area (πd²).",
      },
      {
        name: "Optical Fiber Numerical Aperture",
        formula: "NA = sin θ_a = √(μ₁² − μ₂²)  (Core μ₁ > Cladding μ₂)",
        explanation:
          "Total Internal Reflection traps laser pulses inside the high-index silica core with minimal attenuation (~0.2 dB/km).",
      },
    ],
    equationsAndUnits: {
      coreEquations: "(A+B)' = A'·B'; μ = (Vmax−Vmin)/(Vmax+Vmin); Pt = Pc(1 + μ²/2); d = √(2Rh)",
      siUnitsAndDimensions:
        "Bandwidth & Carrier Frequency: Hz / MHz / GHz [T⁻¹]; Modulation Index μ & Bit Logic: dimensionless; Attenuation: dB/km.",
      realWorldApplications:
        "Smartphone CPUs, binary adders, automated industrial interlocks, FM/AM radio receivers, GPS satellite telemetry, and undersea fiber-optic cables.",
    },
    dimensionalAndVectorNotes:
      "In logic-gate diagrams, pay strict attention to the tiny inversion BUBBLE (○) at the tip or input: a curved D-shape with a bubble is NAND; a pointed shield with a bubble is NOR.",
    commonMistakes: [
      "Confusing (A + B)' with A' + B': De Morgan's theorem flips the operator—(A + B)' = A' · B'!",
      "Assuming an AND gate outputs 1 when both inputs are 0: ONLY NAND, NOR, XNOR, and NOT output 1 for all-zero (0, 0) inputs!",
      "Forgetting AM bandwidth is TWICE the highest modulating audio frequency (2 × fm) because both upper and lower sidebands exist.",
    ],
    quickFacts: [
      "NAND and NOR are called Universal Gates because either type alone can synthesize NOT, AND, OR, XOR, and full computer CPUs.",
      "Binary half-adder uses an XOR gate for the Sum bit (A ⊕ B) and an AND gate for the Carry bit (A · B).",
      "In amplitude modulation, μ = (A_max − A_min) / (A_max + A_min) cleanly computes modulation index directly from oscilloscope envelopes.",
      "Geostationary satellites relay global microwave links at ~4–14 GHz because microwaves pass freely through the ionosphere.",
    ],
  },
];
