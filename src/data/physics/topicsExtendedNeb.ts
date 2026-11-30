import type { PhysicsTopic } from "./types";

export const EXTENDED_NEB_TOPICS: PhysicsTopic[] = [
  {
    id: "units-dimensions-errors",
    name: "Physical Quantities, Dimensions & Error Analysis",
    domain: "Mechanics",
    gradeLevel: "Class 11",
    subtitle: "SI fundamental units, dimensional homogeneity, error propagation, significant figures, and vernier/screw gauge",
    image: "/images/physics/units-dimensions-errors.svg",
    whatIsIt:
      "The foundational metrology of physics—defining 7 fundamental SI base quantities, expressing all derived quantities via powers of [M, L, T, A, K, mol, cd], verifying physical equations through dimensional homogeneity, and quantifying experimental uncertainty.",
    whereApplied:
      "Applied across every NEB Grade 11 & 12 laboratory practical (Vernier calipers, screw gauge, spherometer, pendulum g-measurement) and dimensional formula derivations in IOE/CEE entrance exams.",
    purpose:
      "To standardize measurement globally, test algebraic correctness of unfamiliar physics equations, convert units across systems (SI ↔ CGS), and bound propagated experimental errors.",
    keyMetrics: [
      { label: "7 SI Base Quantities", value: "m, kg, s, A, K, mol, cd" },
      { label: "Supplementary SI Units", value: "radian (plane angle) · steradian (solid)" },
      { label: "Dimensional Homogeneity", value: "LHS dims = RHS dims (for every term)" },
      { label: "Vernier Least Count (LC)", value: "LC = 1 MSD − 1 VSD = 1 MSD / N" },
      { label: "Screw Gauge Least Count", value: "LC = Pitch / Circular Scale Divisions" },
      { label: "Astronomical Distances", value: "1 AU = 1.496×10¹¹ m · 1 ly = 9.46×10¹⁵ m · 1 pc = 3.08×10¹⁶ m" },
    ],
    howItWorks: [
      "Fundamental vs. Derived Units: Seven independent base units combine multiplicatively or divisionally to express any physical quantity (e.g., Force = kg·m·s⁻² → [MLT⁻²]).",
      "Principle of Dimensional Homogeneity: Only quantities with IDENTICAL dimensions can be added, subtracted, or equated; arguments of sin, cos, log, and exp MUST be completely dimensionless.",
      "Deriving Relations: Writing X ∝ a^x b^y c^z and equating exponents of M, L, T on both sides reveals unknown formula exponents up to a dimensionless constant.",
      "Significant Figures & Rounding: All non-zero digits and captive/trailing decimal zeros count as significant; addition/subtraction keeps fewest decimal places, whereas multiplication/division keeps fewest significant figures.",
      "Error Propagation: For Z = A^a B^b / C^c, fractional uncertainties always ADD regardless of division: ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C).",
    ],
    types: [
      {
        name: "Four Dimensional Categories",
        description:
          "Dimensional Variables (Force, Velocity), Dimensional Constants (G, h, c, k_B, ε₀), Dimensionless Variables (Angle, Strain, Refractive index), and Dimensionless Constants (π, e, pure numbers).",
      },
      {
        name: "Identical-Dimension Pairs (Exam Favorites)",
        description:
          "[ML²T⁻²]: Work, Energy, Torque, Moment of Force. [ML⁻¹T⁻²]: Pressure, Stress, Young's/Bulk/Shear Modulus, Energy Density. [ML²T⁻¹]: Planck's constant h & Angular Momentum. [T⁻¹]: Frequency, Angular Velocity, Decay Constant.",
      },
      {
        name: "Systematic vs. Random Errors",
        description:
          "Systematic errors (instrumental zero error, calibration bias) shift readings one way and can be corrected; Random errors fluctuate unpredictably and shrink by taking N repeated readings (reducing error by 1/√N).",
      },
      {
        name: "Accuracy vs. Precision",
        description:
          "Accuracy = closeness to the true accepted value; Precision = closeness of repeated readings to each other / instrument least count resolution (a clock reading 0.001 s can be precise yet inaccurate if 5 min fast!).",
      },
    ],
    overview:
      "Measurement and dimensional analysis form the grammar of physics—preventing algebraic blunders via homogeneity, converting units effortlessly, and propagating lab uncertainties through vernier calipers, screw gauges, and derived formulas.",
    keyPrinciples: [
      "Dimensionally correct equations MAY still be numerically wrong (e.g., s = ½at² vs. s = 2at²), whereas dimensionally WRONG equations are GUARANTEED false!",
      "Dimensional analysis CANNOT determine dimensionless constants (like ½ or 2π), CANNOT handle trigonometric/exponential terms, and fails if a quantity depends on more than 3 independent base variables in mechanics.",
      "Absolute errors ALWAYS add (even in subtraction Δ(A − B) = ΔA + ΔB!), and percentage errors add weighted by exponent magnitude.",
      "If zero of Vernier scale lies ahead of main scale zero (+ zero error), SUBTRACT it; if behind (− zero error), ADD it.",
    ],
    concepts: [
      {
        name: "Unit Conversion Across Systems",
        formula: "n₁ [M₁^a L₁^b T₁^c] = n₂ [M₂^a L₂^b T₂^c]  |  1 J = 10⁷ erg  |  1 N = 10⁵ dyne",
        explanation:
          "Because physical magnitude Q = n·u stays invariant, shrinking unit size u increases numerical measure n proportionally.",
      },
      {
        name: "Propagation of Maximum Fractional Error",
        formula: "If Z = (A^p B^q) / C^r → (ΔZ/Z)_max = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)",
        explanation:
          "Denominator power r ADDS positively (never subtracts!) to give worst-case maximum error; highest-power variables dominate uncertainty (e.g., error in r contributes 4× in Poiseuille's r⁴!).",
        examNote:
          "In simple pendulum g = 4π²L/T², measuring T accurately is critical because Δg/g = ΔL/L + 2(ΔT/T).",
      },
      {
        name: "Key Constants & Dimensions to Memorize",
        formula: "G: [M⁻¹L³T⁻²]  |  R_gas: [ML²T⁻²K⁻¹mol⁻¹]  |  ε₀: [M⁻¹L⁻³T⁴A²]  |  RC = L/R = √(LC): [T]",
        explanation:
          "Time constants RC, L/R, and √(LC) all carry pure dimension of TIME [T]; ½ε₀E² and B²/(2μ₀) carry Pressure/Energy Density dimensions [ML⁻¹T⁻²].",
      },
      {
        name: "Order-of-Magnitude & Micro/Cosmic Scales",
        formula: "1 fm = 10⁻¹⁵ m · 1 Å = 10⁻¹⁰ m · 1 nm = 10⁻⁹ m · 1 Parsec = 3.26 ly",
        explanation:
          "Parsec (parallax arc-second) is the largest practical astronomical distance unit; Barn (10⁻²⁸ m²) measures nuclear cross-section; Shake (10⁻⁸ s) measures nuclear pulse duration.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "n₁u₁ = n₂u₂; Δ(A±B) = ΔA+ΔB; ΔZ/Z = p(ΔA/A)+q(ΔB/B)+r(ΔC/C); c = 1/√(μ₀ε₀)",
      siUnitsAndDimensions:
        "SI Prefixes: femto (10⁻¹⁵), pico (10⁻¹²), nano (10⁻⁹), micro (10⁻⁶), milli (10⁻³), kilo (10³), mega (10⁶), giga (10⁹), tera (10¹²).",
      realWorldApplications:
        "Aerospace tolerance engineering, atomic-clock GPS synchronization, particle collider cross-sections, astronomical distance ladders, and metrology calibration.",
    },
    dimensionalAndVectorNotes:
      "In arguments like y = A sin(ωt − kx + φ), the entire bracket (ωt − kx + φ) must be dimensionless [M⁰L⁰T⁰]—immediately fixing ω = [T⁻¹] and k = [L⁻¹]. Similarly in van der Waals (P + a/V²)(V − b) = RT, [a] = [PV²] and [b] = [V].",
    commonMistakes: [
      "Subtracting errors when dividing or subtracting measurements (e.g., computing Δ(A−B) = ΔA − ΔB or Δ(A/B) = ΔA/A − ΔB/B): uncertainties NEVER cancel; they ALWAYS ADD!",
      "Counting leading zeros in 0.00450 as significant: leading zeros are mere decimal placeholders, so 0.00450 has only 3 significant figures (4, 5, trailing 0).",
      "Confusing radian (angle = arc/radius, dimensionless yet has an SI supplementary unit!) with quantities having zero units.",
    ],
    quickFacts: [
      "1 Light Year (~9.46 × 10¹⁵ m) is a unit of DISTANCE, NOT time!",
      "1/√(μ₀ε₀) has dimensions of Velocity [LT⁻¹] and equals the speed of light c = 3 × 10⁸ m/s.",
      "Standard 1 kg is now defined exactly via Planck's constant h (since 2019 SI redefinition), and 1 meter via the speed of light c.",
      "In 2.300, there are 4 significant figures; in 2300 (no decimal point), there are only 2 significant figures.",
    ],
  },
  {
    id: "hygrometry-heat-transfer",
    name: "Hygrometry, Conduction & Blackbody Radiation",
    domain: "Heat & Thermodynamics",
    gradeLevel: "Class 11",
    subtitle: "Relative humidity, dew point, thermal conductivity slabs, Kirchhoff/Stefan/Wien laws, and Newton's cooling",
    image: "/images/physics/hygrometry-heat-transfer.svg",
    whatIsIt:
      "Thermal transport and atmospheric moisture physics—covering saturated vapor pressure & hygrometry, steady-state heat conduction through composite solids, and electromagnetic thermal emission from blackbodies.",
    whereApplied:
      "Explains morning dew & fog formation, air-conditioning comfort, double-glazed insulated windows, spacecraft thermal tiles, pyrometer star temperature measurements, and thermos flasks.",
    purpose:
      "To calculate relative humidity, steady-state heat flow and interface temperatures across layered rods/walls, cooling times, and blackbody radiation spectra.",
    keyMetrics: [
      { label: "Relative Humidity (RH)", value: "RH = (SVP at Dew Point / SVP at Room T) × 100%" },
      { label: "Fourier Conduction Law", value: "H = dQ/dt = −k A (dT / dx)" },
      { label: "Thermal Resistance (R_th)", value: "R_th = L / (k A)  [H = ΔT / R_th]" },
      { label: "Stefan–Boltzmann Law", value: "E = e σ A T⁴  (σ = 5.67×10⁻⁸ W/m²K⁴)" },
      { label: "Wien's Displacement Law", value: "λ_m · T = b = 2.898 × 10⁻³ m·K" },
      { label: "Solar Constant (S)", value: "S ≈ 1.36–1.4 kW/m² (1360 W/m²)" },
    ],
    howItWorks: [
      "Hygrometry & Dew Point: Air holds more water vapor at higher temperatures; cooling moist air at constant vapor content eventually reaches 100% saturation at the Dew Point temperature, condensing fog/dew.",
      "Steady-State Conduction: In a lagged metal rod after steady state is reached, every cross-section passes equal heat current H = kA(T₁ − T₂)/L and temperatures fall linearly without storing extra heat.",
      "Composite Slabs (Series & Parallel): Just like electrical resistors, series slabs add thermal resistances (R_eq = L₁/k₁A + L₂/k₂A) with constant heat flux H, while parallel slabs add conductances.",
      "Kirchhoff & Stefan Radiation: Every body above 0 K radiates EM waves (Prevost's theory); at thermal equilibrium, emissivity e equals absorptivity a (good absorbers are good emitters), and net radiative loss scales as eσA(T⁴ − T₀⁴).",
      "Wien Spectrum Shift: Raising a filament or star's Kelvin temperature shifts peak emitted color toward shorter wavelengths (red → orange → white → blue-white) while total area under the Planck curve explodes as T⁴.",
    ],
    types: [
      {
        name: "Saturated vs. Unsaturated Vapor",
        description:
          "Saturated vapor is in dynamic equilibrium with liquid, depends ONLY on temperature (NOT volume!), and does NOT obey Boyle's law; unsaturated vapor obeys ideal gas laws closely until condensation.",
      },
      {
        name: "Series vs. Parallel Composite Rods (Equal Cross-Section/Length)",
        description:
          "Two equal-length rods in Series: k_eq = 2 k₁ k₂ / (k₁ + k₂) (harmonic mean!). Two equal-area rods in Parallel: k_eq = (k₁ + k₂) / 2 (arithmetic mean!).",
      },
      {
        name: "Conduction vs. Convection vs. Radiation",
        description:
          "Conduction (solids, zero bulk particle drift, slow), Convection (fluids via gravity-driven buoyancy currents—stops in weightless space!), Radiation (vacuum-capable EM photons at speed c, fastest).",
      },
      {
        name: "Féry's & Ideal Blackbody Cavity",
        description:
          "A hollow double-walled sphere with a tiny pinhole traps entering light via multiple reflections until absorption reaches ~100% (a = 1, e = 1), glowing purely according to temperature T.",
      },
    ],
    overview:
      "Heat transfer and hygrometry govern atmospheric humidity alongside the three thermal transport mechanisms—connecting Fourier's resistor-like thermal conduction laws to blackbody radiation laws that measure distant star temperatures.",
    keyPrinciples: [
      "Electrical–Thermal Analogy: Temperature difference ΔT plays the role of Voltage V, Heat current H = dQ/dt plays the role of Current I, and Thermal Resistance L/(kA) plays the role of Electrical Resistance R!",
      "Wiedemann–Franz Law: Good electrical conductors (Silver, Copper, Aluminum) are also top thermal conductors because mobile free electrons carry both charge and heat.",
      "For identical excess temperature (T − T₀), Newton's Law of Cooling (−dT/dt ∝ T − T₀) is simply the small-ΔT Taylor approximation of Stefan's Law (T⁴ − T₀⁴ ≈ 4T₀³ ΔT).",
      "Human comfort feels muggy when Relative Humidity is high because slow sweat evaporation prevents cooling, NOT because temperature alone is extreme.",
    ],
    concepts: [
      {
        name: "Series Interface Temperature & Melting Ice Rods",
        formula: "T_junction = (k₁ T₁ / L₁ + k₂ T₂ / L₂) / (k₁ / L₁ + k₂ / L₂)",
        explanation:
          "Equating steady heat flux H₁ = H₂ through joined copper–iron bars solves the intermediate junction temperature immediately.",
        examNote:
          "In Ingen-Hausz wax-melting experiment, thermal conductivity k ∝ (melted wax length l)²!",
      },
      {
        name: "Newton's Law of Cooling Formula",
        formula: "(T₁ − T₂) / t = K [ (T₁ + T₂)/2 − T_surroundings ]",
        explanation:
          "Cooling rate depends on excess temperature above surroundings AND inversely on (m·s)—so a hotter object cools much faster at 80 °C than at 40 °C in a 20 °C room.",
      },
      {
        name: "Cooling by Radiation (Sphere Radius Effect)",
        formula: "−dT/dt = (e σ A (T⁴ − T₀⁴)) / (m s) = [3 e σ (T⁴ − T₀⁴)] / (ρ r s)",
        explanation:
          "Rate of temperature drop is proportional to Surface Area / Mass ∝ 1/r—so a SMALL hot copper sphere cools faster than a large solid sphere of the same material!",
      },
      {
        name: "Dew Point, Fog & Mist Formation",
        formula: "RH = (Actual Vapor Pressure / Saturated Vapor Pressure at T) × 100%",
        explanation:
          "Relative humidity rises when air cools (SVP drops) or moisture increases; inside a warm room at 25 °C, RH drops compared to cold outdoor air even with identical absolute moisture.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "H = kAΔT/L; k_ser = 2k₁k₂/(k₁+k₂); E = eσAT⁴; λ_m T = b; RH = SVP(dp)/SVP(T)",
      siUnitsAndDimensions:
        "Thermal Conductivity k: W/(m·K) [MLT⁻³K⁻¹]; Thermal Resistance: K/W [M⁻¹L⁻²T³K]; Stefan Constant σ: W/(m²·K⁴) [MT⁻³K⁻⁴]; Wien Constant b: m·K [LK].",
      realWorldApplications:
        "Double-pane glass window insulation, CPU copper heat pipes, greenhouse glass trapping (transparent to short solar visible, opaque to long IR), thermography fever cameras, and star color spectroscopy.",
    },
    dimensionalAndVectorNotes:
      "Heat flow rate H = dQ/dt is measured in Watts (J/s), whereas Stefan's Emissive Power E = dQ/(A·dt) is intensity per unit area in W/m²—check whether a question states 'total power radiated' (multiply by 4πr²) or 'emissive power per m²'!",
    commonMistakes: [
      "Thinking two equal-length slabs in series have average conductivity (k₁ + k₂)/2: series slabs give the HARMONIC mean 2k₁k₂/(k₁ + k₂), whereas parallel slabs give the arithmetic mean!",
      "Confusing absolute humidity (grams of water per m³) with Relative Humidity (% ratio of actual vapor pressure to SVP at current temperature).",
      "Forgetting to double-check emissivity e (e = 1 only for a perfect blackbody; polished silver has tiny e ≈ 0.03).",
    ],
    quickFacts: [
      "Silver has the highest thermal conductivity among pure metals (~406 W/m·K), followed by Copper (~385 W/m·K) and Diamond (~2000 W/m·K crystal lattice!).",
      "A black rough surface heats up fastest in sunlight AND cools down fastest in the dark (Kirchhoff's Law: good absorbers are equally good emitters!).",
      "In the darkroom, a red-hot piece of white china with a black ink spot glows BRIGHTER at the black spot because higher absorptivity = higher emissivity!",
      "At the Dew Point temperature, Relative Humidity is 100% and a wet-and-dry bulb hygrometer reads identical temperatures (zero evaporation cooling).",
    ],
  },
  {
    id: "waves-strings-pipes-acoustics",
    name: "Waves in Strings, Pipes & Acoustic Phenomena",
    domain: "Waves & Optics",
    gradeLevel: "Class 12",
    subtitle: "Sonometer laws, Melde's experiment, resonance air tubes, decibels, reverberation, and ultrasonic waves",
    image: "/images/physics/waves-strings-pipes-acoustics.svg",
    whatIsIt:
      "Applied mechanical wave acoustics from the NEB Grade 12 curriculum—covering standing-wave modes in stretched strings (sonometer), resonant air columns, overtone harmonics, acoustic loudness/decibels, and architectural reverberation.",
    whereApplied:
      "Stringed instruments (sarangi, guitar, sitar), wind instruments (bansuri flute, organ pipes), NEB lab resonance-tube sound speed measurement, concert hall acoustics, and medical ultrasound sonar.",
    purpose:
      "To calculate resonant string and pipe frequencies under varying tension/length/mass, measure unknown sound speeds via resonance tubes, and quantify acoustic loudness and echo decay.",
    keyMetrics: [
      { label: "Stretched String Fundamental", value: "f₁ = (1 / 2L) √(T / μ)  [μ = πr²ρ]" },
      { label: "Resonance Tube Sound Speed", value: "v = 2 f (l₂ − l₁)  [cancels end error e!]" },
      { label: "End Correction (Cylindrical Pipe)", value: "e ≈ 0.6 r = 0.3 d = (l₂ − 3 l₁)/2" },
      { label: "Sound Intensity vs. Amplitude", value: "I = 2 π² f² A² ρ v  (I ∝ A² f²)" },
      { label: "Decibel Loudness Level (β)", value: "β = 10 log₁₀(I / I₀)  [I₀ = 10⁻¹² W/m²]" },
      { label: "Sabine's Reverberation Time", value: "T_60 = 0.165 V / ∑(a S)" },
    ],
    howItWorks: [
      "Standing Loops on a String: Clamping both ends forces displacement Nodes at L apart; integer half-wavelengths fit (L = p λ/2), generating fundamental plus ALL integer harmonics f_p = (p / 2L)√(T/μ).",
      "Three Sonometer Laws: Fundamental pitch scales inversely with vibrating length (f ∝ 1/L), directly with square root of tension (f ∝ √T), and inversely with square root of linear mass density (f ∝ 1/√μ = 1/(r√πρ)).",
      "Resonance Tube Method: Adjusting water level in a vertical tube under a vibrating tuning fork finds the 1st resonance at l₁ + e = λ/4 and 2nd resonance at l₂ + e = 3λ/4; subtracting l₂ − l₁ = λ/2 eliminates unknown end correction e cleanly!",
      "Weber–Fechner Loudness Perception: Human ears respond logarithmically to acoustic intensity; multiplying intensity by 10 adds +10 dB, while pain threshold sits near 120 dB (1 W/m²).",
      "Architectural Reverberation: Sound bouncing persistently after a speaker stops causes muddy reverberation; lining auditorium walls with porous absorbers raises ∑(aS) to tune reverberation time T_60 (~0.8–1.5 s).",
    ],
    types: [
      {
        name: "Harmonics vs. Overtones (Critical Distinction!)",
        description:
          "Harmonics are integer multiples of fundamental f₁ (1f₁, 2f₁, 3f₁...). Overtones count resonant frequencies ABOVE f₁: in an Open pipe/string 1st overtone = 2nd harmonic (2f₁); in a Closed pipe 1st overtone = 3rd harmonic (3f₁)!",
      },
      {
        name: "Melde's Experiment Modes",
        description:
          "Transverse arrangement (fork vibrates ⊥ string): f_fork = f_string = (p/2L)√(T/μ). Longitudinal arrangement (fork vibrates ∥ string): f_fork = 2 f_string = (p/L)√(T/μ), so p²T remains constant!",
      },
      {
        name: "Infrasonic, Audible & Ultrasonic Waves",
        description:
          "Infrasonic (<20 Hz: earthquakes, elephants); Audible (20 Hz–20 kHz); Ultrasonic (>20 kHz: piezoelectric quartz/magnetostriction generators used in fetal sonography, NDT metal flaw detection, and sonar).",
      },
      {
        name: "Intensity (Objective) vs. Loudness (Subjective)",
        description:
          "Intensity (W/m²) is a physical energy flux measurable by microphone; Loudness (Phon / Sone / dB level) depends on both intensity AND human ear sensitivity (peaking ~2–5 kHz).",
      },
    ],
    overview:
      "Standing waves in strings and pipes turn mechanical oscillations into rich musical spectra, while acoustic physics quantifies decibel loudness perception, auditorium reverberation, and ultrasonic imaging.",
    keyPrinciples: [
      "Fundamental vs. 1st Overtone trap: Closed organ pipe misses ALL even harmonics (2f₁, 4f₁, 6f₁), so its 1st overtone is 3f₁ and 2nd overtone is 5f₁—giving a hollow/woody timbre compared to an open flute!",
      "Because an open pipe creates a richer set of both even AND odd harmonics, an open pipe of identical pitch sounds musically brighter than a closed pipe.",
      "Doubling the number of identical violins playing together adds only +3 dB (10 log₁₀ 2 ≈ 3.01 dB), NOT double the decibels!",
      "In a stationary wave on a string, ALL particles within the same segment between two adjacent nodes vibrate in IDENTICAL phase, while adjacent segments differ by 180° (π).",
    ],
    concepts: [
      {
        name: "Sonometer Frequency Scaling Laws",
        formula: "f₁ L₁ = f₂ L₂ (const T, μ)  |  f ∝ √T / (r L √ρ)",
        explanation:
          "Doubling wire diameter (2r) halves frequency unless tension quadruples; twisting or tightening a guitar peg raises T and raises pitch.",
        examNote:
          "If a steel wire is stretched with a hanging weight immersed completely in water, apparent tension drops by buoyancy (T' = T(1 − ρ_w/ρ_s)), lowering frequency!",
      },
      {
        name: "Resonance Tube Sound Speed & End Correction",
        formula: "l₁ + e = λ/4,  l₂ + e = 3λ/4  →  v = 2 f (l₂ − l₁)  |  e = (l₂ − 3l₁)/2",
        explanation:
          "Second resonance length l₂ is always slightly MORE than 3× the first resonance length l₁ because of open-end correction e = 0.6 r.",
      },
      {
        name: "Decibel Arithmetic & Inverse-Square Sound Drop",
        formula: "Δβ = 10 log₁₀(I₂ / I₁)  |  I ∝ 1 / r²  →  Δβ = −20 log₁₀(r₂ / r₁)",
        explanation:
          "Moving 10× farther from a loudspeaker drops intensity 100×, reducing loudness by 20 dB; 1,000,000× intensity jump = +60 dB.",
      },
      {
        name: "Beats & Tuning Unknown Forks",
        formula: "f_beat = |f₁ − f₂|  (Time between loud beats = 1 / |f₁ − f₂|)",
        explanation:
          "If filing fork A reduces beat count, A originally had LOWER frequency (filing raises f); if adding wax to A reduces beats, A originally had HIGHER frequency (wax lowers f).",
      },
    ],
    equationsAndUnits: {
      coreEquations: "f = (p/2L)√(T/μ); v = 2f(l₂−l₁); β = 10 log₁₀(I/I₀); T_60 = 0.165 V / ∑(aS)",
      siUnitsAndDimensions:
        "Linear Mass Density μ: kg/m [ML⁻¹]; Sound Intensity I: W/m² [MT⁻³]; Sound Level β: decibel (dB, dimensionless ratio); Reverberation Time T_60: seconds [T].",
      realWorldApplications:
        "Concert hall acoustic design (Sabine), piezoelectric ultrasound scanners, marine depth sonar, string instrument tuning via beats, and noise-canceling headphones.",
    },
    dimensionalAndVectorNotes:
      "Beware radius r vs. diameter d in end correction: e ≈ 0.6 r = 0.3 d! Also note linear mass density μ = Mass / Length = ρ × Area = ρ π r², NOT bulk volume density ρ.",
    commonMistakes: [
      "Assuming 'first overtone' of a closed organ pipe is 2f₁: a closed pipe has NO even harmonics, so its 1st overtone is 3f₁ (3rd harmonic)!",
      "Saying l₂ = 3 l₁ exactly in a resonance tube: l₂ = 3 l₁ + 2e, so l₂ > 3 l₁ slightly due to open-end correction.",
      "Adding decibels arithmetically (50 dB + 50 dB ≠ 100 dB!): two equal 50 dB sources double intensity, yielding 53 dB!",
    ],
    quickFacts: [
      "An open organ pipe of length L has the exact same fundamental frequency as a closed organ pipe of length L/2.",
      "If an open organ pipe is dipped halfway vertically into water, it turns into a closed pipe of length L/2—leaving fundamental frequency UNCHANGED (v/(4·L/2) = v/2L)!",
      "Human persistence of hearing is ~0.1 s, requiring a minimum reflector distance of ~17 m (at v = 340 m/s) to hear a distinct echo.",
      "Energy of a vibrating string loop crosses zero potential and zero kinetic simultaneously? No—at extreme amplitude ALL particles stop (0 KE, max elastic PE), while passing flat equilibrium ALL segments carry max KE!",
    ],
  },
  {
    id: "geomagnetism-magnetic-materials",
    name: "Earth's Magnetism, Hall Effect & Magnetic Materials",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 12",
    subtitle: "Geomagnetism (declination & dip), magnetometers, Hall voltage, Curie's law, and hysteresis",
    image: "/images/physics/geomagnetism-magnetic-materials.svg",
    whatIsIt:
      "Magnetostatics of matter and planetary fields—covering Earth's geomagnetic elements (declination, dip, horizontal field BH), bar-magnet dipoles, the Hall voltage proving charge-carrier sign in conductors, and dia/para/ferromagnetic classification.",
    whereApplied:
      "Magnetic compass navigation, Hall-effect smartphone/ABS speed sensors, deflection/vibration magnetometers, soft-iron transformer cores, hard-steel permanent magnets, and superconducting levitation.",
    purpose:
      "To resolve Earth's 3D magnetic vector, measure carrier density and polarity via Hall voltage, and match magnetic core alloys to transformer vs. permanent-magnet applications.",
    keyMetrics: [
      { label: "Earth Magnetic Elements", value: "BH = B cosδ  |  BV = B sinδ  |  tanδ = BV / BH" },
      { label: "Magnetic Dipole Axial / Eq", value: "B_ax = (μ₀/4π)(2M/r³) = 2 B_eq" },
      { label: "Bar Magnet Torque & Energy", value: "τ = M B sinθ  |  U = −M B cosθ" },
      { label: "Hall Voltage (VH)", value: "VH = (B I) / (n q t)  [RH = 1/(nq)]" },
      { label: "Susceptibility & Permeability", value: "χ = I / H  |  μ_r = 1 + χ  |  B = μ₀(H + I)" },
      { label: "Curie Paramagnetic Law", value: "χ = C / T  [Ferro above Tc: χ = C/(T − Tc)]" },
    ],
    howItWorks: [
      "Earth's Dynamo & Elements: Liquid iron–nickel convection currents in Earth's outer core act as a giant tilted dipole; at any location, total field B is completely defined by Declination θ (angle between geographic & magnetic meridians), Dip/Inclination δ (tilt below horizontal), and Horizontal component BH.",
      "Tangent & Vibration Magnetometers: Placing a test field B perpendicular to BH deflects a compass needle by Tangent Law (B = BH tanθ), while oscillating a suspended bar magnet yields T = 2π √(I / M BH) to compare magnetic moments.",
      "Hall Effect Carrier Probe: Passing current I through a thin ribbon of thickness t inside perpendicular field B pushes carriers sideways by Lorentz force until transverse Hall voltage VH = BI/(nqt) balances it—revealing BOTH carrier concentration n AND sign (+ holes vs. − electrons)!",
      "Atomic Origin of Magnetism: Paired electrons cancel spin/orbital moments in Diamagnets (weak negative χ induced by Lenz repulsion); unpaired spins align weakly with external H in Paramagnets (χ > 0); strong quantum exchange coupling locks entire microscopic Domains together in Ferromagnets.",
      "Hysteresis & Curie Transition: Cycling a ferromagnet lags B behind H (area = energy lost per m³ per cycle); heating beyond Curie temperature Tc breaks domain order into simple paramagnetism.",
    ],
    types: [
      {
        name: "Geomagnetic Locations (Equator vs. Poles)",
        description:
          "At Magnetic Equator: δ = 0°, BV = 0, BH = B (maximum horizontal field, horizontal dip needle). At Magnetic Poles: δ = 90°, BH = 0, BV = B (dip needle stands strictly vertical!).",
      },
      {
        name: "Diamagnetic vs. Paramagnetic vs. Ferromagnetic",
        description:
          "Diamagnetic (Bi, Cu, Au, H₂O, superconductor): −1 < χ < 0, μ_r < 1, T-independent, moves strong→weak B. Paramagnetic (Al, Na, O₂, CuCl₂): 0 < χ small, μ_r > 1, χ ∝ 1/T, weak→strong B. Ferromagnetic (Fe, Co, Ni, Gadolinium): χ ~ 10²–10⁵, nonlinear hysteresis below Tc.",
      },
      {
        name: "Soft Iron vs. Steel / Alnico Cores",
        description:
          "Soft Iron: HIGH permeability, HIGH retentivity, LOW coercivity & NARROW hysteresis loop (tiny energy loss → electromagnets & transformers). Steel/Alnico: HIGH coercivity & wide loop (resists demagnetization → permanent magnets).",
      },
      {
        name: "Apparent Dip in Arbitrary Vertical Planes",
        description:
          "If a dip circle is rotated by angle α from magnetic meridian, apparent dip δ₁ obeys tan δ₁ = tan δ / cos α; in two orthogonal vertical planes: cot²δ = cot²δ₁ + cot²δ₂.",
      },
    ],
    overview:
      "Beyond coils and wires, magnetism shapes planetary navigation and solid-state materials. Earth's dip/declination elements, Hall voltage sensors, Curie's thermal law, and B–H hysteresis curves explain how compasses, memory media, and efficient transformer cores operate.",
    keyPrinciples: [
      "Cutting a thin bar magnet lengthwise (halving pole strength m) halves M; cutting transversely (halving length 2l) also halves M; bending a bar magnet of length L into a semicircle changes M to (2/π) M!",
      "Gauss's Law in Magnetism (∮ B·dA = 0) guarantees isolated magnetic monopoles NEVER exist—snapping a magnet in half always creates two complete North–South dipoles.",
      "In a uniform magnetic field, a bar magnet experiences ZERO net translational force yet feels restoring torque τ = MB sinθ.",
      "A superconductor cooled below Tc exhibits χ = −1 and μ_r = 0 (Meissner Effect), expelling 100% of magnetic flux lines.",
    ],
    concepts: [
      {
        name: "True Dip vs. Orthogonal Plane Apparent Dips",
        formula: "B = √(BH² + BV²)  |  tanδ = BV / BH  |  cot²δ_true = cot²δ₁ + cot²δ₂",
        explanation:
          "Measuring apparent dip in any two mutually perpendicular vertical planes gives the true geomagnetic dip without needing to know where magnetic North lies!",
      },
      {
        name: "Vibration Magnetometer Moment & Earth Field",
        formula: "T = 2π √(I / M BH)  |  Sum-Difference: M₁ / M₂ = (T₂² + T₁²) / (T₂² − T₁²)",
        explanation:
          "Co-aligning two magnets (M₁ + M₂) speeds oscillation (shorter T₁), while opposing them (M₁ − M₂) slows oscillation (longer T₂).",
      },
      {
        name: "Hall Effect Sign & Concentration",
        formula: "VH = B I / (n q t) = B v_d w  |  Hall Angle: tan θ_H = μ B",
        explanation:
          "Notice Hall voltage is INVERSELY proportional to thickness t (requiring ultra-thin semiconductor wafers) and distinguishes n-type (−VH) from p-type (+VH) silicon directly!",
      },
      {
        name: "Magnetization, Intensity & Hysteresis Loss",
        formula: "B = μ₀(H + I) = μ₀(1 + χ)H  |  P_hyst = V · f · (Area of B–H loop)",
        explanation:
          "Notice H (Ampere/m) depends ONLY on external solenoid free currents (H = nI), whereas B (Tesla) includes internal atomic material magnetization I.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "BH = B cosδ; tanδ = BV/BH; VH = BI/(nqt); B = μ₀(H+I); χ = C/T; cot²δ = cot²δ₁ + cot²δ₂",
      siUnitsAndDimensions:
        "Magnetic Moment M: A·m² (or J/T) [L²A]; Magnetizing Field H & Intensity I: A/m [L⁻¹A]; Susceptibility χ & μ_r: dimensionless; Pole Strength m: A·m [LA].",
      realWorldApplications:
        "Aircraft/ship compasses, brushless DC motor Hall sensors, smartphone electronic compasses (magnetometers), magnetic hard drives, transformer silicon-steel cores, and MRI shielding.",
    },
    dimensionalAndVectorNotes:
      "Magnetic dipole moment vector M points from SOUTH pole to NORTH pole internally (identical to electric dipole −q to +q). Remember BH is purely horizontal, so a freely suspended dip needle points strictly straight down (90°) at Earth's magnetic poles.",
    commonMistakes: [
      "Thinking a compass needle points toward geographic true North: it aligns along the local Magnetic Meridian, offset from geographic North by Magnetic Declination θ!",
      "Saying paramagnetic susceptibility χ rises with temperature: thermal agitation disrupts alignment, so χ = C/T DECREASES with rising temperature (only diamagnets stay temperature-independent).",
      "Confusing Earth's geographic North pole with its internal magnetic North pole: Earth's geographic North pole acts magnetically like a South magnetic pole (attracting a compass's North tip!).",
    ],
    quickFacts: [
      "A vertical metal rod falling anywhere except the magnetic poles cuts BH (and at equator cuts BH maximally!), inducing motional EMF e = BH L v; an East–West horizontal wire falling cuts BV everywhere except the equator!",
      "Liquid oxygen (O₂) is famously PARAMAGNETIC (sticks between magnet poles!) due to two unpaired antibonding π* electrons.",
      "Neutral points around a bar magnet lie on its equatorial line when its North points geographic North, and on its axial line when its North points geographic South.",
      "Curie temperature of pure Iron is ~1043 K (770 °C); Cobalt is ~1400 K; Nickel is ~631 K.",
    ],
  },
  {
    id: "electromagnetic-waves-maxwell",
    name: "Maxwell's Equations & Electromagnetic Waves",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 12",
    subtitle: "Displacement current, Maxwell's 4 laws, transverse E×B propagation, Poynting intensity, and EM spectrum",
    image: "/images/physics/electromagnetic-waves-maxwell.svg",
    whatIsIt:
      "The grand unification of electricity, magnetism, and light—showing how a time-varying electric flux creates displacement current (Maxwell), locking oscillating perpendicular E and B fields into self-sustaining transverse waves traveling at speed c = 1/√(μ₀ε₀).",
    whereApplied:
      "Wireless 5G/Wi-Fi antennas, microwave ovens, infrared thermal cameras, solar radiation pressure, X-ray medical imaging, UV sterilization, and gamma-ray radiotherapy.",
    purpose:
      "To relate E and B field amplitudes, wave energy density, intensity, momentum transfer (radiation pressure), and the complete electromagnetic spectrum.",
    keyMetrics: [
      { label: "Displacement Current (Id)", value: "Id = ε₀ (dΦ_E / dt) = C (dV / dt)" },
      { label: "Vacuum Wave Speed (c)", value: "c = 1 / √(μ₀ ε₀) = 2.998 × 10⁸ m/s" },
      { label: "Field Amplitude Ratio", value: "E₀ / B₀ = c  (E and B oscillate IN PHASE)" },
      { label: "Total Energy Density (u)", value: "u = ½ε₀E² + B²/(2μ₀) = ε₀ E_rms²" },
      { label: "Poynting Intensity (S)", value: "S = (E × B) / μ₀  |  I_avg = u·c = ½ c ε₀ E₀²" },
      { label: "EM Spectrum Span", value: "Gamma (<0.01 nm) → Visible (400–700 nm) → Radio (>0.1 m)" },
    ],
    howItWorks: [
      "Ampere–Maxwell Fix: Inside a charging parallel-plate capacitor gap, zero conduction current Ic flows across air yet a magnetic field still wraps around the gap—driven by changing electric flux (Displacement Current Id = ε₀ dΦE/dt = Ic).",
      "Self-Sustaining Mutually Orthogonal Fields: Changing B induces looping E (Faraday), and changing E induces looping B (Ampere–Maxwell), propelling electromagnetic energy forward at c without needing any material medium.",
      "Transverse Phase Lock: E, B, and propagation direction (E × B) form a right-handed orthogonal triad; unlike mechanical phasors, E and B reach peaks and zeros SIMULTANEOUSLY in phase (u_E = u_B exactly 50/50!).",
      "Energy & Momentum Flux: Electromagnetic waves transport energy (Intensity I = c u_avg) and real linear momentum (p = U / c), exerting radiation pressure I/c on absorbers and 2I/c on mirrors.",
      "Spectrum Generation: Oscillating LC circuits radiate Radio waves, magnetrons emit Microwaves, hot molecular vibrations emit IR, valence electron jumps emit Visible/UV, inner-shell braking emits X-rays, and nuclear decay emits Gamma rays.",
    ],
    types: [
      {
        name: "Maxwell's Four Fundamental Equations",
        description:
          "1. Gauss Electricity: ∮E·dA = q/ε₀; 2. Gauss Magnetism: ∮B·dA = 0; 3. Faraday Induction: ∮E·dl = −dΦB/dt; 4. Ampere–Maxwell: ∮B·dl = μ₀(Ic + ε₀ dΦE/dt).",
      },
      {
        name: "Long-Wave Bands (Radio, Microwave, Infrared)",
        description:
          "Radio (>0.1 m: AM/FM/TV via LC oscillators); Microwaves (0.1 m–1 mm: radar, GPS, 2.45 GHz water-resonance microwave ovens); Infrared (1 mm–700 nm: heat radiation, night vision, remote controls, greenhouse trapping).",
      },
      {
        name: "Visible & Ionizing Bands (UV, X-Rays, Gamma)",
        description:
          "Visible (400–700 nm); Ultraviolet (400–1 nm: sunburn, vitamin D, water sterilization, blocked by stratospheric O₃); X-Rays (1 nm–10⁻³ nm: bone CT/XRD); Gamma (<10⁻³ nm: nuclear medicine, highest frequency & energy).",
      },
      {
        name: "Vacuum vs. Dielectric Medium Speed",
        description:
          "In a transparent medium of permittivity ε = Kε₀ and permeability μ = μ_r μ₀, speed slows to v = 1/√(με) = c / √(K μ_r), giving refractive index μ_refractive = √(K μ_r).",
      },
    ],
    overview:
      "Maxwell discovered that a changing electric field acts like an electric current in generating magnetism—locking electric and magnetic waves together as light itself and unifying everything from radio waves to gamma rays on one continuous spectrum.",
    keyPrinciples: [
      "Inside an EM wave, average electric energy density (½ε₀E_rms²) ALWAYS equals average magnetic energy density (½B_rms²/μ₀)—splitting total energy strictly 50% electric and 50% magnetic!",
      "Electromagnetic waves are NOT deflected by external static electric or magnetic fields because photons carry zero electric charge.",
      "Oscillating / accelerating electric charges radiate EM waves (stationary charges create only E; constant-velocity charges create steady E & B without radiation!).",
      "Visible light occupies only a razor-thin sliver (400 nm Violet to 700 nm Red, ~4.3×10¹⁴ – 7.5×10¹⁴ Hz) of the full EM spectrum.",
    ],
    concepts: [
      {
        name: "Wave Propagation Vector & Direction Check",
        formula: "E = E₀ sin(ωt − kz) î  &  B = B₀ sin(ωt − kz) ĵ  ⇒  Propagates along +k̂ (E × B)",
        explanation:
          "Using the right-hand curl from E to B gives the exact wave travel direction; magnitudes strictly satisfy E₀ = c B₀.",
      },
      {
        name: "Displacement Current in Capacitors",
        formula: "Id = ε₀ d(E·A)/dt = ε₀ d(Q/ε₀)/dt = dQ/dt = Ic",
        explanation:
          "Continuity of current is restored across capacitor plates: inside the copper leads I = Ic (Id = 0), while inside the air gap I = Id (Ic = 0), keeping Ic + Id identical everywhere!",
      },
      {
        name: "Radiation Force & Pressure (Solar Sails / Lasers)",
        formula: "p = U / c  |  P_rad = I / c (black absorber)  |  P_rad = 2I / c (perfect mirror)",
        explanation:
          "Reflecting photons reverses momentum Δp = 2U/c, exerting TWICE the radiation pressure of black absorption (the principle behind laser optical tweezers and solar sails).",
      },
      {
        name: "Wavelength Order Mnemonic (Long → Short)",
        formula: "Radio > Micro > IR > Red..Violet > UV > X-Ray > Gamma  (c = f λ)",
        explanation:
          "Since c = fλ is constant in vacuum, shorter wavelength means proportionally HIGHER frequency and HIGHER photon energy E = hf.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "Id = ε₀ dΦE/dt; c = 1/√(μ₀ε₀); E₀ = c B₀; S = (E×B)/μ₀; I = ½cε₀E₀²; P_rad = I/c",
      siUnitsAndDimensions:
        "Displacement Current Id: Ampere (A); Poynting Vector S / Intensity I: W/m² [MT⁻³]; Energy Density u: J/m³ [ML⁻¹T⁻²]; Radiation Pressure: Pa (N/m²).",
      realWorldApplications:
        "5G cellular towers, Doppler police radar, microwave ovens, laser communication, Earth's ozone UV shield, radiotherapy gamma knives, and optical tweezers.",
    },
    dimensionalAndVectorNotes:
      "Poynting vector S = (E × B)/μ₀ has units W/m² and points in the exact direction of wave propagation. Check E₀/B₀ = 3 × 10⁸ m/s instantly in numerical problems—if E₀ = 300 V/m, then B₀ MUST be 10⁻⁶ T (1 μT)!",
    commonMistakes: [
      "Thinking E and B in an electromagnetic wave are 90° out of phase in time: they are 90° perpendicular in SPACE yet 0° IN PHASE in time (both peak and cross zero at the exact same instant)!",
      "Saying stationary or steady-current wires radiate EM waves: ONLY ACCELERATING charges (or alternating currents) radiate EM waves.",
      "Thinking vacuum energy resides mostly in the electric field because E₀ numerically looks huge (V/m) vs. B₀ (Tesla): in energy terms, ½ε₀E² = B²/(2μ₀) EXACTLY!",
    ],
    quickFacts: [
      "Hertz first experimentally generated and detected radio EM waves in 1887 using spark-gap LC resonators.",
      "Ozone (O₃) in the upper stratosphere absorbs dangerous UV-B/UV-C radiation (~200–310 nm), while atmospheric greenhouse gases (CO₂, H₂O, CH₄) absorb outgoing long-wave Infrared heat.",
      "A 100 W isotropic light bulb at distance r produces intensity I = P / (4πr²), from which E_rms = √(I / (c ε₀)).",
      "EM waves in vacuum travel at identical speed c regardless of wavelength or intensity—gamma rays do NOT outrun radio waves!",
    ],
  },
  {
    id: "particle-astrophysics-recent-trends",
    name: "Particle Physics, Cosmology & Recent Trends",
    domain: "Modern & Nuclear",
    gradeLevel: "Class 11 & 12",
    subtitle: "Quarks & leptons, Big Bang & Hubble's law, Chandrasekhar limit, seismology P/S waves, and lasers/nanotech",
    image: "/images/physics/particle-astrophysics-recent-trends.svg",
    whatIsIt:
      "Modern frontier physics directly mandated in the NEB Grade 11 & 12 curriculum—covering the Standard Model of quarks and leptons, Big Bang cosmology & stellar evolution, Earth seismology waves, and gravitational waves & nanotechnology.",
    whereApplied:
      "CERN LHC particle physics, astronomical redshift & dark-energy surveys, Nepal Himalayan earthquake monitoring (P & S waves), laser metrology, and nanoscale electronics/medicine.",
    purpose:
      "To classify fundamental matter particles and force carriers, compute cosmic expansion distances via Hubble's law, predict stellar fates via the Chandrasekhar limit, and distinguish seismic body/surface waves.",
    keyMetrics: [
      { label: "Quark Charges (Up / Down)", value: "u = +2/3 e  |  d = −1/3 e  (p=uud, n=udd)" },
      { label: "Pair Production Threshold", value: "E_min = 2 m_e c² = 1.022 MeV (e⁻ + e⁺)" },
      { label: "Hubble's Expansion Law", value: "v = H₀ d  (H₀ ≈ 70 km/s/Mpc · Age ≈ 13.8 Gyr)" },
      { label: "Chandrasekhar White Dwarf Limit", value: "M_ch ≈ 1.4 M_sun (Solar Masses)" },
      { label: "Schwarzschild Black Hole Radius", value: "R_s = 2 G M / c²" },
      { label: "Cosmic Microwave Background", value: "T_CMB ≈ 2.725 K (Big Bang echo)" },
    ],
    howItWorks: [
      "Standard Model Building Blocks: Ordinary atoms reduce to 1st-generation Quarks (u, d forming protons uud and neutrons udd via Strong Gluons) and Leptons (electrons e⁻ & electron neutrinos ν_e), interacting via 4 fundamental forces.",
      "Antimatter & Annihilation: Every particle has an antiparticle of identical mass and opposite charge (e⁺ positron); a >1.02 MeV gamma photon near a nucleus splits into an e⁻–e⁺ pair, while meeting back releases two 0.511 MeV gamma photons.",
      "Expanding Universe (Hubble's Law): Light from distant galaxies is redshifted proportionally to distance (z = Δλ/λ ≈ v/c = H₀d/c), rewinding cosmic expansion to the hot dense Big Bang ~13.8 billion years ago (leaving a 2.7 K microwave glow).",
      "Stellar Life & Collapse: Gravity compresses hydrogen clouds until fusion ignites (main sequence); after fuel runs out, stars < 1.4 M_sun end as White Dwarfs (electron degeneracy pressure), ~1.4–3 M_sun collapse into Neutron Stars (supernova), and heavier cores crush into Black Holes!",
      "Seismic Tomography: Earthquakes launch fast longitudinal P-waves (travel through crust AND liquid outer core) and slower transverse S-waves (blocked completely by liquid core, revealing Earth's interior layers!).",
    ],
    types: [
      {
        name: "Fermions (Quarks & Leptons) vs. Bosons (Force Carriers)",
        description:
          "6 Quarks (u, d, c, s, t, b — fractional charges +2/3 or −1/3, confined inside Baryons qqq & Mesons q q̄) + 6 Leptons (e, μ, τ + 3 neutrinos). Force Bosons: Photon (EM), Gluon (Strong), W±/Z⁰ (Weak), Graviton (Gravity), Higgs Boson (gives mass).",
      },
      {
        name: "Four Fundamental Forces (Strongest → Weakest)",
        description:
          "Strong Nuclear (relative 1, range ~10⁻¹⁵ m, gluons) > Electromagnetic (10⁻², ∞ range, photons) > Weak Nuclear (10⁻⁶, ~10⁻¹⁸ m, drives β-decay!) > Gravitational (10⁻³⁹, ∞ range, weakest yet dominates cosmos).",
      },
      {
        name: "Seismic Waves (P, S & Surface L/R Waves)",
        description:
          "P-waves (Primary, compressional longitudinal, ~6–8 km/s, solid + liquid). S-waves (Secondary, shear transverse, ~3.5–4.5 km/s, SOLIDS ONLY). Surface Love & Rayleigh waves arrive last with largest destructive shaking amplitude.",
      },
      {
        name: "Stellar Remnants & Luminosity",
        description:
          "Main sequence luminosity L = 4πR²σT⁴. White Dwarf (<1.4 M_sun); Neutron Star / Pulsar (1.4–3 M_sun); Black Hole (>3 M_sun, escape speed ≥ c inside R_s = 2GM/c²).",
      },
    ],
    overview:
      "Bridging the smallest subatomic quarks to the largest expanding universe—and connecting classroom wave physics to Himalayan seismology, lasers, gravitational wave astronomy, and nanotechnology—completes the modern NEB Physics syllabus.",
    keyPrinciples: [
      "Conservation Laws in Particle Decays: Electric charge, Baryon number (B = +1/3 per quark), and Lepton number MUST stay strictly conserved in every interaction.",
      "Redshift vs. Blueshift: Receding galaxies stretch wavelengths toward red (Δλ > 0); rare approaching Andromeda galaxy shows blueshift (Δλ < 0).",
      "In earthquakes, seismograph arrival time lag (t_S − t_P) measures epicenter distance d = (t_S − t_P) · (v_P v_S) / (v_P − v_S); 3 stations triangulate the exact epicenter.",
      "Nanotechnology (1–100 nm scale) dramatically boosts surface-area-to-volume ratio (~1/r) and unlocks quantum confinement effects (color-tunable quantum dots).",
    ],
    concepts: [
      {
        name: "Proton & Neutron Quark Composition",
        formula: "Proton = u u d (+2/3 + 2/3 − 1/3 = +1e)  |  Neutron = u d d (+2/3 − 1/3 − 1/3 = 0)",
        explanation:
          "During β⁻ decay (n → p + e⁻ + ν̄_e), a single down quark flips into an up quark via Weak W⁻ boson emission!",
      },
      {
        name: "Hubble's Law & Age of the Universe",
        formula: "v = H₀ d  |  Hubble Time t₀ ≈ 1 / H₀ ≈ 13.8 × 10⁹ years",
        explanation:
          "Doubling a galaxy's distance doubles its recession velocity; extrapolating backward at constant expansion gives the Hubble age estimate.",
      },
      {
        name: "Astronomical Luminosity & Apparent Brightness",
        formula: "L = 4 π R² σ T⁴  |  Apparent Brightness b = L / (4 π d²)",
        explanation:
          "Measuring a star's color peak (Wien T) and brightness/parallax distance lets astronomers compute stellar radius R directly.",
      },
      {
        name: "Laser Action & Seismology Epicenter Lag",
        formula: "He–Ne Laser: 632.8 nm (Population Inversion)  |  d_epicenter = Δt · (v_P v_S)/(v_P − v_S)",
        explanation:
          "Stimulated emission yields coherent, monochromatic, unidirectional beams; S-wave shadow zone (103°–180° from epicenter) proves Earth's outer core is molten liquid!",
      },
    ],
    equationsAndUnits: {
      coreEquations: "p = uud, n = udd; v = H₀ d; z = Δλ/λ = v/c; L = 4πR²σT⁴; R_s = 2GM/c²",
      siUnitsAndDimensions:
        "Hubble Constant H₀: km/(s·Mpc) → Dimension [T⁻¹]; Solar Mass M_sun: 1.989 × 10³⁰ kg; Electron-volt Mass: MeV/c²; Earthquake Magnitude: logarithmic Richter/Moment Mw scale.",
      realWorldApplications:
        "PET medical imaging (positron annihilation), Himalayan earthquake early-warning seismographs, LIGO gravitational wave interferometers, carbon-nanotube composites, and GPS relativistic time corrections.",
    },
    dimensionalAndVectorNotes:
      "Remember Hubble constant H₀ = velocity / distance has pure SI dimensions of inverse time [T⁻¹], which is why 1 / H₀ gives the approximate age of the Universe in seconds/years!",
    commonMistakes: [
      "Thinking S-waves travel through water or Earth's liquid outer core: fluids lack shear rigidity (η = 0), so ONLY compressional P-waves cross liquid layers!",
      "Saying the Big Bang exploded outward from one point into pre-existing empty space: space itself expanded everywhere simultaneously, carrying galaxies apart.",
      "Confusing Baryons (3 quarks: proton, neutron) with Leptons (fundamental point-like particles NOT made of quarks: electron, muon, neutrinos).",
    ],
    quickFacts: [
      "Every +1 step on the Richter earthquake magnitude scale multiplies wave amplitude 10× and released seismic energy ~31.6× (~32×)!",
      "Gravitational waves—tiny ripples in spacetime predicted by Einstein in 1916—were first directly detected by LIGO in 2015 from two colliding black holes.",
      "Penzias and Wilson won the 1978 Nobel Prize for accidentally discovering the 2.7 K Cosmic Microwave Background Radiation (CMBR).",
      "1 Parsec = 3.26 light-years = 3.086 × 10¹⁶ m; 1 Megaparsec (Mpc) = 10⁶ pc.",
    ],
  },
];
