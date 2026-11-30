import type { PhysicsTopic } from "./types";
import { PHYSICS_IMAGES } from "../../assets/assetPaths";

export const OPTICS_EM_TOPICS: PhysicsTopic[] = [
  {
    id: "shm-wave-motion-sound",
    name: "Simple Harmonic Motion, Waves & Sound",
    domain: "Waves & Optics",
    gradeLevel: "Class 12",
    subtitle: "Restoring oscillations, progressive & standing waves, organ pipes, beats, and Doppler effect",
    image: "/images/physics/shm-wave-motion-sound.svg",
    whatIsIt:
      "Periodic oscillatory motion driven by a linear restoring force proportional to displacement (F = −kx), which couples between neighboring particles to propagate mechanical waves, standing resonances, and acoustic sound.",
    whereApplied:
      "Governs simple pendulums, helical springs, seismic waves, musical strings and open/closed organ pipes, acoustic beats, and Doppler radar/sirens.",
    purpose:
      "To relate oscillation period, wave speed, wavelength, frequency, resonance harmonics, and apparent frequency shifts during relative source/observer motion.",
    keyMetrics: [
      { label: "SHM Defining Law", value: "a = −ω² x  (T = 2π / ω)" },
      { label: "Simple Pendulum Period", value: "T = 2π √(l / g) [mass-independent]" },
      { label: "Speed of Sound in Air (0 °C)", value: "~331–332 m/s (~343 m/s at 20 °C)" },
      { label: "Beat Frequency", value: "f_beat = |f₁ − f₂| (audible ≤ ~10 Hz)" },
      { label: "Closed vs. Open Pipe Harmonics", value: "Closed: Odd only (1:3:5) · Open: All (1:2:3)" },
      { label: "Human Audible / Intensity", value: "20 Hz – 20 kHz · I₀ = 10⁻¹² W/m²" },
    ],
    howItWorks: [
      "SHM Energy Exchange: At extreme amplitude x = ±A, velocity is zero (100% potential energy ½kA²) and restoring acceleration is maximum; racing past equilibrium x = 0, potential drops to zero and kinetic energy peaks (½mω²A²).",
      "Wave Propagation: Mechanical waves carry energy and momentum forward at v = fλ without net transport of medium particles; transverse waves oscillate perpendicular to v (solids/strings), while longitudinal sound waves compress/rarefy parallel to v (all 3 states).",
      "Laplace Sound Speed: Acoustic pressure oscillations occur adiabatically in gas (B = γP), yielding v = √(γRT / M) — rising with √T and humidity, independent of static pressure changes at constant temperature.",
      "Superposition & Standing Waves: Identical waves traveling in opposite directions interfere into stationary Nodes (zero amplitude, λ/2 apart) and Antinodes (max amplitude), locking musical strings and air columns into quantized resonant harmonics.",
      "Doppler Shift: Motion of a sound source compresses or stretches wavefronts in the medium (changing λ), while motion of the observer changes wavefront encounter rate—shifting perceived pitch f' = f (v ± vo) / (v ∓ vs).",
    ],
    types: [
      {
        name: "Springs in Series vs. Parallel",
        description:
          "Series springs (less stiff): 1/k_eq = 1/k₁ + 1/k₂ (Period increases). Parallel springs (stiffer): k_eq = k₁ + k₂ (Period decreases).",
      },
      {
        name: "Progressive vs. Stationary (Standing) Waves",
        description:
          "Progressive waves transfer net energy forward with constant amplitude everywhere and varying phase; Standing waves trap energy between nodes with identical phase inside each loop.",
      },
      {
        name: "Open vs. Closed Organ Pipes",
        description:
          "Open pipe (antinodes both ends, length L): f_n = n v/(2L) gives ALL harmonics (1:2:3). Closed pipe (node closed, antinode open): f_n = (2k−1) v/(4L) gives ONLY ODD harmonics (1:3:5); open fundamental is 2× closed of same length!",
      },
      {
        name: "Free, Damped & Forced Resonance",
        description:
          "Damped amplitude decays exponentially via drag; Forced oscillation explodes into Resonance (max amplitude) when driving frequency matches natural frequency f₀.",
      },
    ],
    overview:
      "SHM and wave acoustics explain periodic oscillations and mechanical energy propagation—linking pendulum gravity tests, string/pipe music harmonies, beat tuning, decibel loudness, and moving-siren Doppler shifts.",
    keyPrinciples: [
      "In SHM, energy oscillates at TWICE the mechanical frequency (2f): total energy E = ½mω²A² stays constant and splits 50/50 (K = U) specifically at x = ±A / √2.",
      "Seconds pendulum has total period T = 2.0 s (1 s per half-swing) and length ≈ 0.993 m (~1 m) on Earth.",
      "Speed of sound in air does NOT depend on atmospheric pressure (since P/ρ stays constant at fixed T), rises by ~0.61 m/s per °C, and increases slightly in humid air (water vapor M=18 < dry air M≈29).",
      "Loudness level in decibels is logarithmic: L = 10 log₁₀(I / I₀) — every +10 dB multiplies sound intensity 10×!",
    ],
    concepts: [
      {
        name: "SHM Kinematics, Phase & Energy",
        formula: "x = A sin(ωt + φ)  |  v = ω√(A² − x²)  |  U = ½mω²x²  |  K = ½mω²(A² − x²)",
        explanation:
          "Velocity leads displacement by 90° (π/2 rad) and acceleration leads velocity by another 90° (180° opposite to displacement).",
        examNote:
          "If a pendulum clock goes inside a mine or up a mountain (g decreases) or into orbit (g_eff = 0 → T = ∞), it slows down or stops!",
      },
      {
        name: "Progressive Wave Equation & String Speed",
        formula: "y(x,t) = A sin(ωt − kx)  |  v = ω / k = f λ  |  v_string = √(T / μ)",
        explanation:
          "Wave speed along a stretched wire increases with square root of tension T and decreases with linear mass density μ (mass/length).",
      },
      {
        name: "Organ Pipes & End Correction",
        formula: "Open: f₁ = v / [2(L + 2e)]  |  Closed: f₁ = v / [4(L + e)]  (e ≈ 0.6 r)",
        explanation:
          "Pressure antinode sits slightly outside the open end by end correction e = 0.6r, increasing effective acoustic length.",
        examNote:
          "Filing a tuning fork's prongs near the tips raises its frequency (less inertia), whereas loading tips with wax lowers frequency!",
      },
      {
        name: "Doppler Effect Sign Shortcut",
        formula: "f' = f [ (v + vo) / (v − vs) ] (when approaching)",
        explanation:
          "Use TOP sign (+ numerator, − denominator) to RAISE pitch whenever motion brings source and observer CLOSER; flip signs when moving apart. Wind speed w simply shifts medium speed v → v ± w.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "T = 2π√(m/k); T = 2π√(l/g); v_sound = √(γRT/M); y = A sin(ωt−kx); f' = f(v±vo)/(v∓vs)",
      siUnitsAndDimensions:
        "Frequency f: Hz (s⁻¹) [T⁻¹]; Angular frequency ω: rad/s; Wave number k = 2π/λ: m⁻¹ [L⁻¹]; Intensity I: W/m² [MT⁻³].",
      realWorldApplications:
        "Seismographs, automotive shock absorbers, musical instruments, ultrasound medical imaging, sonar depth sounding, Doppler weather radar, and acoustic noise-canceling.",
    },
    dimensionalAndVectorNotes:
      "In y = A sin(ωt − kx), opposite signs between ωt and kx mean wave travels toward +x; same signs (ωt + kx) mean wave travels toward −x. Sound intensity I ∝ (Amplitude)² × (Frequency)².",
    commonMistakes: [
      "Thinking increasing sound pressure increases air sound speed at constant temperature: because density ρ rises proportionally with P, P/ρ stays constant!",
      "Thinking a child standing up on a swinging swing slows the period: standing raises the center of mass closer to the pivot, SHORTENING effective length l and making the swing FASTER!",
      "Forgetting that when sound passes from air into water, frequency f stays UNCHANGED while wavelength λ and speed v jump ~4.4×.",
    ],
    quickFacts: [
      "At x = A/2 in SHM, kinetic energy is 75% (3/4) and potential energy is 25% (1/4) of total energy.",
      "A hollow pendulum bob filled with mercury that slowly drains first lowers CM (T increases) then returns to original center once empty (T returns to original!).",
      "Intensity of a sound wave from a point source falls off as 1/r² (amplitude ∝ 1/r).",
      "Shock waves / sonic booms occur when a supersonic jet exceeds Mach 1 (vs > v_sound), forming a Mach cone with sinθ = v / vs.",
    ],
  },
  {
    id: "geometrical-ray-optics",
    name: "Geometrical Ray Optics: Mirrors, Prisms & Lenses",
    domain: "Waves & Optics",
    gradeLevel: "Class 11",
    subtitle: "Reflection, Snell's refraction, Total Internal Reflection, prism dispersion, and optical instruments",
    image: PHYSICS_IMAGES.opticsAtlas,
    whatIsIt:
      "The straight-line ray approximation of light propagation (valid when apertures/objects are much larger than light's ~500 nm wavelength) governing reflection at mirrors, refraction across media, prisms, thin lenses, and compound microscopes/telescopes.",
    whereApplied:
      "Eyeglasses, DSLR cameras, optical fiber telecommunications, surgical endoscopes, spectrometers, periscopes, compound microscopes, and astronomical telescopes.",
    purpose:
      "To trace exact image positions, real vs. virtual nature, magnification, refractive index, focal power, and angular magnification of optical systems.",
    keyMetrics: [
      { label: "Speed of Light in Vacuum (c)", value: "3.0 × 10⁸ m/s (v = c / μ)" },
      { label: "Mirror & Thin Lens Equations", value: "1/v + 1/u = 1/f (Mirror) · 1/v − 1/u = 1/f (Lens)" },
      { label: "Optical Power (Diopters)", value: "P = 1 / f (in meters) [Convex +, Concave −]" },
      { label: "Critical Angle Condition", value: "sin C = μ_rarer / μ_denser (C_glass ≈ 42°, C_diamond ≈ 24°)" },
      { label: "Minimum Prism Deviation", value: "μ = sin[(A + δm)/2] / sin(A/2)" },
      { label: "Normal Near / Far Points", value: "D = 25 cm · Far point = ∞" },
    ],
    howItWorks: [
      "Reflection & Mirrors: Angle of incidence equals angle of reflection (i = r); concave mirrors converge parallel rays to a real focus (magnifying when closer than F), while convex mirrors always create upright diminished virtual images (wide rear-view).",
      "Snell's Refraction: Entering a denser optical medium (higher μ) slows light down and bends the ray TOWARD the normal (μ₁ sin i = μ₂ sin r) while keeping frequency strictly unchanged.",
      "Total Internal Reflection (TIR): When light travels from DENSER → RARER medium at i > critical angle C, 100% of energy reflects internally with zero refraction loss—powering optical fibers and sparkling diamonds.",
      "Prism Dispersion: Because glass refractive index μ rises slightly for shorter wavelengths (Cauchy's law: μ_violet > μ_red), violet bends most strongly and red bends least, fanning white light into ROYGBIV.",
      "Lenses & Instruments: Double refraction through curved lens surfaces focuses rays per Lens Maker's formula; coupling an objective lens and eyepiece magnifies tiny cells (microscope) or distant stars (telescope).",
    ],
    types: [
      {
        name: "Converging vs. Diverging Elements",
        description:
          "Concave Mirror & Convex Lens converge parallel rays (real inverted images, OR magnified virtual image inside F). Convex Mirror & Concave Lens always diverge rays into upright, diminished virtual images (real objects).",
      },
      {
        name: "Real vs. Virtual Images",
        description:
          "Real images form by actual intersection of rays (inverted, capturable on a screen); Virtual images form by backward ray extension (erect, cannot fall on screen, seen by eye/camera).",
      },
      {
        name: "Achromatic Doublet vs. Dispersion",
        description:
          "Combining Crown (convex) and Flint (concave) glass lenses with ω₁/f₁ + ω₂/f₂ = 0 cancels chromatic aberration while retaining net focusing power.",
      },
      {
        name: "Microscope vs. Astronomical Telescope",
        description:
          "Compound Microscope (short f_o, moderate f_e; object just outside f_o): M = −(L/f_o)(1 + D/f_e). Telescope (huge f_o, tiny f_e; distant object): M = f_o / f_e, tube length L = f_o + f_e.",
      },
    ],
    overview:
      "Ray optics treats light as geometric rays bending by reflection and Snell's refraction—unlocking mirrors, prisms, TIR optical fibers, corrective eyewear prescriptions, and high-power microscopes and telescopes.",
    keyPrinciples: [
      "New Cartesian Sign Convention: Measure ALL distances from pole/optical center; distances along incident light are POSITIVE (+), opposite are NEGATIVE (−).",
      "Frequency f is an invariant property of the light source and NEVER changes during reflection or refraction; only speed v = c/μ and wavelength λ = λ₀/μ change.",
      "If a glass lens (μ_g = 1.5) is immersed in water (μ_w = 1.33), its focal length INCREASES ~4× (power drops); immersed in CS₂ (μ = 1.63 > 1.5), a convex lens behaves as a DIVERGING lens!",
      "Total Internal Reflection requires BOTH conditions: light traveling denser → rarer AND angle of incidence i > critical angle C.",
    ],
    concepts: [
      {
        name: "Lens Maker's Formula & Equivalent Power",
        formula: "1/f = (μ_rel − 1)(1/R₁ − 1/R₂)  |  P_eq = P₁ + P₂ − d P₁ P₂",
        explanation:
          "Shows focal length depends on refractive index contrast (μ_lens / μ_medium) and surface curvature; lenses touching in contact simply add powers (1/F = 1/f₁ + 1/f₂).",
        examNote:
          "Slicing a convex lens vertically along its diameter doubles focal length (half power); slicing horizontally along optical axis leaves focal length unchanged (half brightness)!",
      },
      {
        name: "Refraction through Prism, Dispersion & Dispersive Power",
        formula: "A = r₁ + r₂  |  δ = (μ−1)A (thin prism)  |  ω = (μv − μr) / (μy − 1)  |  θ = (μv − μr)A",
        explanation:
          "At minimum deviation δm, ray travels symmetrically parallel to prism base (i = e, r₁ = r₂ = A/2). Dispersive power ω depends ONLY on prism glass material, NOT on prism angle A.",
      },
      {
        name: "Real vs. Apparent Depth, Slab Shift & Displacement Method",
        formula: "μ = Real / Apparent Depth  |  Normal Shift = t(1 − 1/μ)  |  f = (D² − d²) / (4D)  |  x₁ x₂ = f²",
        explanation:
          "Displacement method measures convex focal length without touching the lens (O = √(I₁ I₂)); Newton's formula relates distances from foci x₁x₂ = f².",
      },
      {
        name: "Simple Magnifier & Eye Defects",
        formula: "M_max = 1 + D/f (at D = 25 cm)  |  M_relaxed = D/f (image at ∞)",
        explanation:
          "Myopia (near-sighted, far point finite) needs Concave lens (f = −far point); Hypermetropia (far-sighted) needs Convex lens; Astigmatism needs Cylindrical lens.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "μ₁ sin i = μ₂ sin r; 1/f = (μ−1)(1/R₁ − 1/R₂); P = 1/f; δm: μ = sin[(A+δm)/2]/sin(A/2); ω = (μv−μr)/(μy−1)",
      siUnitsAndDimensions:
        "Focal length f: meter (m) [L]; Optical Power P: Diopter (D = m⁻¹) [L⁻¹]; Refractive index μ & Magnification m: dimensionless.",
      realWorldApplications:
        "Fiber-optic internet (TIR), laparoscopic medical endoscopes, corrective spectacles & LASIK, binoculars (Porro prisms), and Hubble/James Webb mirrors.",
    },
    dimensionalAndVectorNotes:
      "Linear magnification m_mirror = −v/u whereas m_lens = +v/u! Positive m = virtual & erect; negative m = real & inverted. Rotating a plane mirror by θ rotates the reflected ray by 2θ.",
    commonMistakes: [
      "Mixing up mirror sign (+ in 1/v + 1/u = 1/f) with thin lens sign (− in 1/v − 1/u = 1/f) and their magnification signs.",
      "Thinking a plane mirror needs to be as tall as a person to see full height: a vertical plane mirror only needs HALF the person's height (H/2) mounted midway!",
      "Forgetting that cutting part of a lens (covering top half with black paper) still forms a COMPLETE image—just at reduced brightness.",
    ],
    quickFacts: [
      "Minimum distance between a real object and its real image formed by a convex lens is 4f!",
      "Mirror focal length f = R/2 is independent of surrounding medium (air vs. water), whereas lens focal length changes drastically in water!",
      "Silvering one curved face of a plano-convex lens turns it into an equivalent concave mirror of focal length f_eq = R / [2(μ − 1)].",
      "A swimming pool looks shallower than real depth by factor 3/4 (since μ_water = 4/3).",
    ],
  },
  {
    id: "wave-optics-interference",
    name: "Wave Optics: Interference, Diffraction & Polarization",
    domain: "Waves & Optics",
    gradeLevel: "Class 12",
    subtitle: "Huygens' principle, Young's double-slit fringes, single-slit diffraction, and Brewster's law",
    image: "/images/physics/wave-optics-interference.svg",
    whatIsIt:
      "Physical optics treating light as transverse electromagnetic waves whose overlapping wavefronts superimpose in phase or out of phase to produce interference fringes, bend around obstacle edges (diffraction), and vibrate in restricted planes (polarization).",
    whereApplied:
      "Explains soap-bubble rainbow colors, anti-reflective lens coatings, laser diffraction gratings, telescope resolving limits, LCD displays, and polarized sunglasses.",
    purpose:
      "To demonstrate light's wave nature and transverse polarization, and to measure microscopic wavelengths and thin-film thicknesses accurately.",
    keyMetrics: [
      { label: "YDSE Fringe Width (β)", value: "β = λ D / d (equal bright & dark)" },
      { label: "Constructive Path Diff", value: "Δx = n λ (Δφ = 2n π)" },
      { label: "Destructive Path Diff", value: "Δx = (2n − 1) λ/2 (Δφ = odd π)" },
      { label: "Diffraction Central Width", value: "2θ = 2 λ / a (twice side maxima!)" },
      { label: "Brewster's Polarizing Law", value: "μ = tan(i_p)  [i_p + r = 90°]" },
      { label: "Malus' Intensity Law", value: "I = I₀ cos²θ" },
    ],
    howItWorks: [
      "Huygens' Wavelets: Every point on a primary wavefront acts as a secondary source of spherical wavelets moving at medium speed; their forward envelope defines the next wavefront.",
      "Coherent Superposition (YDSE): Two coherent slits spaced by d split one source so waves arriving at screen point y travel path difference Δx = d sinθ ≈ yd / D; integer λ produces bright maxima and half-integer λ produces dark minima.",
      "Single-Slit Diffraction: Waves from opposite halves of a single slit of width a cancel at a sinθ = nλ (notice the condition matches interference's MINIMA!), producing a broad, bright central peak twice as wide as secondary fringes.",
      "Polarization & Transverse Proof: Polaroids absorb electric-field components perpendicular to their pass-axis—proving light is a TRANSVERSE wave (longitudinal sound waves CANNOT be polarized!).",
      "Brewster Glare Elimination: Reflecting off glass at polarizing angle i_p makes the reflected and refracted rays mutually perpendicular (90°), leaving the reflected glare 100% plane-polarized.",
    ],
    types: [
      {
        name: "Interference vs. Diffraction",
        description:
          "Interference combines two separate coherent beams (YDSE: all bright fringes have EQUAL width β and EQUAL peak intensity 4I₀). Diffraction combines wavelets from ONE aperture (central maximum is TWICE as wide and intensities drop sharply outward).",
      },
      {
        name: "Coherent vs. Incoherent Sources",
        description:
          "Coherent sources maintain constant phase difference & identical frequency (created by splitting 1 beam—never 2 independent bulbs!); incoherent sources wash out fringes into uniform sum I₁ + I₂.",
      },
      {
        name: "Plane, Circular & Unpolarized Light",
        description:
          "Unpolarized sunlight vibrates symmetrically in all transverse directions (passing through first polarizer drops intensity to I₀/2); subsequent analyzer follows Malus' law I = I_pass cos²θ.",
      },
      {
        name: "Rayleigh Resolving Power Limit",
        description:
          "Diffraction blurs point stars into Airy discs; angular resolution limit θ_min = 1.22 λ / D (why large-diameter telescopes and short-wavelength UV/electron microscopes resolve finer details).",
      },
    ],
    overview:
      "Where ray geometry breaks down around narrow slits and thin films, wave optics takes over—quantifying bright/dark YDSE fringe spacing, diffraction resolution limits of cameras/telescopes, and transverse polarization.",
    keyPrinciples: [
      "Interference and diffraction strictly conserve total energy: energy missing at dark destructive fringes is redistributed into bright constructive fringes (average intensity = I₁ + I₂).",
      "In Young's Double Slit Experiment, inserting a thin glass plate of thickness t and index μ in one path shifts the ENTIRE fringe pattern by Δy = (μ − 1)t D / d toward that slit without changing fringe width β.",
      "Polarization is the ONLY wave optics phenomenon that proves light is a TRANSVERSE wave rather than a longitudinal wave.",
      "Submerging a YDSE setup in water (index μ) shrinks wavelength λ' = λ/μ and narrows fringe spacing β' = β/μ.",
    ],
    concepts: [
      {
        name: "Resultant Interference Intensity & Fringe Visibility",
        formula: "I = I₁ + I₂ + 2√(I₁I₂) cosφ  |  I_max = (√I₁ + √I₂)²  |  I_min = (√I₁ − √I₂)²",
        explanation:
          "When two slits have equal intensity I₀, I(φ) = 4I₀ cos²(φ/2), ranging from 0 (pure dark) to 4I₀ (bright peak); unequal slit widths leave gray non-zero minima.",
      },
      {
        name: "Young's Double Slit with White Light",
        formula: "y_bright = n λ D / d  (Central fringe n = 0 is ALWAYS pure white)",
        explanation:
          "At y = 0, path difference is zero for all colors simultaneously (white center), flanked immediately by violet inner edge and red outer edge.",
      },
      {
        name: "Single-Slit Diffraction & Grating Equation",
        formula: "Minima (single slit): a sinθ = n λ  |  Grating Maxima: (a + b) sinθ = n λ",
        explanation:
          "Narrowing a slit (smaller a) SPREADS the central diffraction band wider (θ ≈ λ/a); diffraction gratings sharpen maxima into razor-thin spectral lines.",
      },
      {
        name: "Brewster Angle & Crossed Polaroids",
        formula: "tan i_p = μ  |  I_out = (I₀ / 2) cos²θ (after polarizer + analyzer)",
        explanation:
          "For crown glass (μ = 1.5), i_p ≈ 56.3°; inserting a 3rd polarizer at 45° between two crossed 90° polaroids restores transmission to I₀/8!",
      },
    ],
    equationsAndUnits: {
      coreEquations: "β = λD/d; I = 4I₀ cos²(φ/2); a sinθ = nλ; μ = tan i_p; I = I₀ cos²θ",
      siUnitsAndDimensions:
        "Wavelength λ & Fringe Width β: meter (m, often nm or mm) [L]; Phase difference φ: radian [dimensionless]; Intensity I: W/m² [MT⁻³].",
      realWorldApplications:
        "Anti-reflective coatings on spectacles/solar panels, interferometers (LIGO gravitational waves), polarized driving sunglasses, 3D cinema glasses, and optical spectroscopy.",
    },
    dimensionalAndVectorNotes:
      "Phase difference Δφ = (2π / λ) × Path difference Δx = (2π / T) × Δt. Notice that diffraction minima condition (a sinθ = nλ) uses the same algebraic form as interference MAXIMA (d sinθ = nλ)!",
    commonMistakes: [
      "Thinking two identical independent LED lamps placed side-by-side produce YDSE interference fringes: independent thermal/LED emitters suffer random phase jumps every ~10⁻⁸ s, yielding NO stationary fringes.",
      "Forgetting the initial ½ factor when UNPOLARIZED light passes through an ideal polarizer: the first polarizer ALWAYS halves intensity (I₀ → I₀/2) before Malus' cos²θ applies to the second!",
      "Assuming YDSE slit width and screen distance affect all fringes differently: in small-angle approximation (sinθ ≈ tanθ), fringe width β = λD/d stays uniform.",
    ],
    quickFacts: [
      "Doppler shift of light depends ONLY on relative speed between source and observer (special relativity): red-shift (Δλ > 0) proves galaxies are receding!",
      "At Brewster's angle, the angle between the reflected ray and refracted ray is ALWAYS 90°.",
      "If one slit in YDSE is covered with opaque tape, interference vanishes and you see a broad single-slit diffraction pattern instead.",
      "A soap film appears bright red/blue in sunlight due to thin-film constructive interference (with a π phase flip at the air–soap front reflection!).",
    ],
  },
  {
    id: "electrostatics-capacitance",
    name: "Electrostatics, Gauss's Law & Capacitors",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 11",
    subtitle: "Coulomb's force, electric field & potential, Gauss flux symmetry, and dielectric capacitors",
    image: "/images/physics/electrostatics-capacitance.svg",
    whatIsIt:
      "The physics of stationary electric charges—quantifying inverse-square electrostatic forces, conservative vector electric fields (E), scalar electric potentials (V), electric flux symmetries, and electrostatic energy storage inside capacitors.",
    whereApplied:
      "Governs defibrillators, camera flash capacitors, touchscreen capacitive sensors, Van de Graaff generators, electrostatic precipitators, and IC memory cells.",
    purpose:
      "To determine electric field distributions around point charges, dipoles, shells, and plates, compute potential work, and design series/parallel capacitive energy networks.",
    keyMetrics: [
      { label: "Coulomb Constant k = 1/(4πε₀)", value: "8.99 × 10⁹ N·m²/C²" },
      { label: "Permittivity of Free Space ε₀", value: "8.854 × 10⁻¹² C²/(N·m²)" },
      { label: "Elementary Charge (e)", value: "1.602 × 10⁻¹⁹ C (quantized q = ±ne)" },
      { label: "Parallel-Plate Capacitance", value: "C = K ε₀ A / d" },
      { label: "Capacitor Stored Energy", value: "U = ½CV² = Q²/(2C) = ½QV" },
      { label: "Electric Energy Density", value: "u_E = ½ ε₀ E² (in vacuum)" },
    ],
    howItWorks: [
      "Coulomb Interaction: Like charges repel and opposite charges attract with force F = kq₁q₂/r² along the line joining them, reduced inside a dielectric medium of constant K by factor 1/K.",
      "Field vs. Potential Mapping: Force per unit test charge defines vector field E = F/q₀, while work per unit charge defines scalar potential V = kq/r; field always points perpendicular to equipotentials toward LOWER V (E = −dV/dr).",
      "Gauss's Flux Law: Net electric flux Φ = ∮ E·dA through any closed Gaussian surface depends ONLY on enclosed charge (q_enc / ε₀)—proving E = 0 inside a hollow spherical conductor or Faraday cage.",
      "Capacitor Charging: Connecting a battery pumps +Q to one plate and −Q to the other, building uniform field E = σ/ε₀ across gap d until plate voltage V = Ed matches the battery.",
      "Dielectric Polarization: Slipping a polar/nonpolar insulator (K > 1) between plates induces opposing surface dipoles that weaken internal E by 1/K, boosting capacitance K-fold!",
    ],
    types: [
      {
        name: "Conducting Shell vs. Solid Insulating Sphere",
        description:
          "Hollow/Conducting sphere: E_inside = 0, V_inside = kQ/R (constant!). Uniformly charged non-conducting sphere: E_inside = kQr/R³ (linear!), E_outside = kQ/r².",
      },
      {
        name: "Electric Dipole (Axial vs. Equatorial)",
        description:
          "Dipole moment p = q·2a (from −q to +q). Far field falls as 1/r³: E_axial = 2kp/r³ (parallel to p) = 2× E_equatorial = kp/r³ (antiparallel to p); V_equatorial = 0!",
      },
      {
        name: "Capacitors in Parallel vs. Series (Opposite to Resistors!)",
        description:
          "Parallel (same V): C_eq = C₁ + C₂ + C₃ (increases C). Series (same Q): 1/C_eq = 1/C₁ + 1/C₂ + 1/C₃ (decreases C).",
      },
      {
        name: "Dielectric Insertion (Battery Connected vs. Disconnected)",
        description:
          "Battery CONNECTED (V fixed): C→KC, Q→KQ, E unchanged, U→KU. Battery DISCONNECTED (Q fixed): C→KC, V→V/K, E→E/K, U→U/K!",
      },
    ],
    overview:
      "Electrostatics links invisible electric field lines and equipotential surfaces to practical energy storage. Gauss's law simplifies symmetric geometries instantly, while capacitors show how geometric spacing and dielectrics pack charge and energy.",
    keyPrinciples: [
      "Conservation & Quantization of Charge: Net isolated charge is strictly conserved and exists in integer multiples of e = 1.6 × 10⁻¹⁹ C.",
      "Two electric field lines NEVER intersect (otherwise one point would have two field directions), and field lines NEVER form closed loops in electrostatics.",
      "Conductor in Electrostatic Equilibrium: E = 0 inside conductor bulk, excess charge resides 100% on outer surface (densest at sharp tips!), and entire surface is an equipotential (field hits surface at 90°).",
      "When charging a capacitor via battery of voltage V, the battery supplies total energy QV, half (½QV) stores in the capacitor and the other HALF is ALWAYS dissipated as heat in circuit resistance!",
    ],
    concepts: [
      {
        name: "Gauss's Law Key Field Results",
        formula: "Infinite Line: E = λ / (2πε₀r)  |  Infinite Sheet: E = σ / (2ε₀)  |  Conductor surface: σ / ε₀",
        explanation:
          "Field near a uniformly charged flat insulating sheet is completely independent of distance r from the sheet!",
      },
      {
        name: "Electrostatic Potential, Potential Energy & Dipole Torque",
        formula: "U = k q₁ q₂ / r  |  τ = p × E = pE sinθ  |  U_dipole = −p · E = −pE cosθ",
        explanation:
          "A dipole experiences zero net force in a uniform electric field, yet feels restoring torque aligning it with E (stable equilibrium at θ = 0°).",
      },
      {
        name: "Capacitor Sharing & Common Potential",
        formula: "V_common = (C₁V₁ + C₂V₂) / (C₁ + C₂)  |  ΔU_loss = ½ [C₁C₂/(C₁+C₂)] (V₁ − V₂)²",
        explanation:
          "Connecting two capacitors at unequal voltages redistributes charge until potentials equalize—always losing energy as spark/heat unless V₁ = V₂.",
      },
      {
        name: "Slab-Filled & Metal-Inserted Capacitors",
        formula: "C = ε₀ A / (d − t + t/K)  (for dielectric slab thickness t; metal has K = ∞ → t/∞ = 0)",
        explanation:
          "Inserting a thin conducting foil (thickness t) increases capacitance by effectively shrinking air gap to d − t; zero-thickness foil leaves C unchanged.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "F = kq₁q₂/r²; E = −dV/dr; ∮E·dA = q_enc/ε₀; C = Kε₀A/d; U = ½CV²",
      siUnitsAndDimensions:
        "Charge: Coulomb (C) [AT]; Potential V: Volt (J/C) [ML²T⁻³A⁻¹]; Electric Field E: N/C or V/m [MLT⁻³A⁻¹]; Capacitance C: Farad (C/V) [M⁻¹L⁻²T⁴A²].",
      realWorldApplications:
        "Faraday cage lightning shielding in cars/airplanes, cardiac defibrillators, capacitive touchscreens, laser printers, and lightning rods (corona discharge at sharp points).",
    },
    dimensionalAndVectorNotes:
      "Electric Field E is a vector (follow signs or draw direction arrows then add magnitudes!), whereas Potential V and Energy U are scalars (ALWAYS plug + and − charge signs directly into V = kq/r!).",
    commonMistakes: [
      "Thinking E = 0 implies V = 0 (or V = 0 implies E = 0): inside a charged spherical shell E = 0 yet V = kQ/R ≠ 0; at the midpoint of an equal-opposite dipole V = 0 yet E ≠ 0!",
      "Adding capacitors in series like resistors (C₁ + C₂): series capacitors add RECIPROCALLY (1/C_eq = 1/C₁ + 1/C₂), always yielding C_eq smaller than the smallest capacitor.",
      "Forgetting the 50% energy loss when charging a capacitor from a constant-voltage DC battery.",
    ],
    quickFacts: [
      "Zero work is done moving any charge along an equipotential surface (since ΔV = 0 and E ⊥ surface).",
      "Isolated spherical conductor capacitance: C = 4πε₀R (Earth R = 6,400 km has capacitance of only ~711 μF!).",
      "Adding a neutral water droplet (K ≈ 80) or splitting one charged drop: N identical charged drops of potential V merge into a big drop of potential N^(2/3) V!",
      "Dielectric breakdown strength of dry air is ~3 × 10⁶ V/m (~30 kV/cm), causing sparks.",
    ],
  },
  {
    id: "current-dc-circuits",
    name: "Electric Current & DC Circuits",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 11 & 12",
    subtitle: "Drift velocity, Ohm's law, Kirchhoff's rules, Wheatstone bridge, and potentiometer",
    image: "/images/physics/current-dc-circuits.svg",
    whatIsIt:
      "The physics of steady electric charge flow through conductors—connecting microscopic electron drift and thermal collisions to macroscopic resistance, Joule heating, Kirchhoff circuit networks, and precision null-balance instruments.",
    whereApplied:
      "Powering household circuits, fuses/MCBs, strain-gauge Wheatstone bridges, meter bridges, internal resistance cell tests, and ammeter/voltmeter instrument conversion.",
    purpose:
      "To analyze currents, node voltages, power dissipation, and battery terminal voltage across arbitrary multi-loop DC circuits.",
    keyMetrics: [
      { label: "Drift Current Formula", value: "I = n e A v_d  (vd ~ 0.1 mm/s!)" },
      { label: "Ohm's Law & Resistivity", value: "V = I R  |  R = ρ L / A  |  J = σ E" },
      { label: "Kirchhoff Junction / Loop", value: "∑I = 0 (charge)  |  ∑V = 0 (energy)" },
      { label: "Balanced Wheatstone Bridge", value: "P / Q = R / S (I_galvanometer = 0)" },
      { label: "Cell Terminal Voltage", value: "V = E − I r (discharging) · E + Ir (charging)" },
      { label: "1 kWh Commercial Unit", value: "3.6 × 10⁶ Joules" },
    ],
    howItWorks: [
      "Microscopic Drift: Applying voltage establishes an electric field near c that nudges ~10²⁸ free electrons/m³ along the wire at slow average drift speed vd (~10⁻⁴ m/s) between lattice collisions (relaxation time τ).",
      "Resistance & Stretching: Resistance scales directly with length and inversely with area (R = ρL/A); stretching a wire to n times its original length at constant volume shrinks area to A/n, multiplying resistance by n²!",
      "Battery Internal Resistance: Real cells have internal electrolyte resistance r; drawing current I drops terminal voltage V = E − I r, with peak external load power achieved when load R = r (Maximum Power Transfer Theorem).",
      "Kirchhoff's Two Laws: KCL enforces charge conservation at every junction (current in = current out), while KVL enforces energy conservation around every closed loop (algebraic sum of EMF + IR drops = 0).",
      "Null Instruments: Wheatstone/Meter bridges and Potentiometers achieve zero galvanometer current at balance—eliminating voltmeter loading errors to measure true EMF and tiny internal resistance.",
    ],
    types: [
      {
        name: "Ohmic vs. Non-Ohmic Conductors",
        description:
          "Ohmic (copper, silver, nichrome at constant T): linear V–I graph through origin. Non-ohmic (silicon diodes, thermistors, tungsten bulb filament): curved V–I characteristics.",
      },
      {
        name: "Temperature Coefficient α (Metals vs. Semiconductors)",
        description:
          "Metals have POSITIVE α (higher T increases lattice scattering → ρ rises); Semiconductors (Si, Ge) & Carbon have NEGATIVE α (higher T frees exponentially more carriers → ρ drops!).",
      },
      {
        name: "Series vs. Parallel Cells",
        description:
          "n identical cells in Series: I = nE / (R + nr) [best when R ≫ nr]. m identical rows in Parallel: I = E / (R + r/m) [best when R ≪ r].",
      },
      {
        name: "Ammeter vs. Voltmeter Conversion",
        description:
          "Ammeter (series, needs near-zero R): connect tiny SHUNT resistance S = Ig G / (I − Ig) in PARALLEL with galvanometer. Voltmeter (parallel, needs huge R): connect large multiplier R = (V/Ig) − G in SERIES.",
      },
    ],
    overview:
      "DC circuits bridge electron transport inside metals with practical network analysis—empowering students to solve resistor networks, maximize bulb brightness and power transfer, convert galvanometers, and perform zero-error potentiometer measurements.",
    keyPrinciples: [
      "Kirchhoff's Current Law (KCL) expresses Conservation of Charge; Kirchhoff's Voltage Law (KVL) expresses Conservation of Energy.",
      "Resistivity ρ is an INTENSIVE property depending ONLY on material and temperature—NEVER on wire length or thickness!",
      "A potentiometer draws ZERO current from the test cell at the null point, effectively acting as an ideal voltmeter of infinite resistance (unlike an ordinary moving-coil voltmeter).",
      "In parallel household wiring (fixed voltage V): lower-resistance / higher-wattage appliances draw more current and glow BRIGHTER (P = V²/R); in series (fixed current I): higher-resistance / lower-wattage bulbs glow brighter (P = I²R)!",
    ],
    concepts: [
      {
        name: "Wire Stretching & Recasting Rules",
        formula: "R_new = n² R_old (if L → nL)  |  R_new = n⁴ R_old (if radius r → r/n)",
        explanation:
          "Because volume V = A·L remains fixed when pulling wire through a die: R ∝ L² ∝ 1/A² ∝ 1/r⁴. A 0.1% length stretch increases R by ~0.2%.",
        examNote:
          "If two bulbs rated 100W-220V and 25W-220V are wired in SERIES across 220V, the 25W bulb (4× higher resistance!) glows brighter and risks burning out first!",
      },
      {
        name: "Maximum Power Transfer & Joule Heating",
        formula: "P_load = I² R = E² R / (R + r)²  →  P_max = E² / (4r) when R = r  (η = 50%)",
        explanation:
          "External circuit absorbs maximum power when load resistance matches internal resistance (R = r), at 50% efficiency.",
      },
      {
        name: "Potentiometer Applications",
        formula: "V = k · l (potential gradient k = V_wire / L)  |  E₁/E₂ = l₁/l₂  |  r = R (l₁/l₂ − 1)",
        explanation:
          "Smaller potential gradient k gives higher potentiometer sensitivity (achieved by longer wire or lower driver current).",
      },
      {
        name: "Thermoelectric Seebeck, Peltier & Thomson Effects",
        formula: "E = α θ + ½ β θ²  |  θ_neutral = −α / β  |  θ_inversion = 2 θ_neutral − θ_cold",
        explanation:
          "Thermocouple EMF peaks at Neutral temperature θ_n (independent of cold junction!), drops to zero and reverses sign at Inversion temperature θ_i.",
      },
      {
        name: "Fuse Wire Current Rating",
        formula: "I_fuse² ∝ r³ (independent of fuse wire length!)",
        explanation:
          "Fuse rating depends ONLY on wire radius and resistivity/melting point (Sn–Pb alloy: high ρ, low melting point)—never on length.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "I = neAvd; R = ρL/A; V = E − Ir; P = VI = I²R = V²/R; P/Q = R/S; E = αθ + ½βθ²",
      siUnitsAndDimensions:
        "Current I: Ampere (A); Resistance R: Ohm (Ω = V/A) [ML²T⁻³A⁻²]; Resistivity ρ: Ω·m [ML³T⁻³A⁻²]; Conductivity σ = 1/ρ: S/m.",
      realWorldApplications:
        "Home circuit breakers & fuses, digital strain-gauge weighing scales (Wheatstone bridge), battery health testing, heating coils (Nichrome), and precision voltage calibration.",
    },
    dimensionalAndVectorNotes:
      "Electric current has both magnitude and wire direction yet is a SCALAR because it obeys ordinary scalar addition at junctions (not vector parallelogram addition). Current density J = I/A (A/m²) IS a vector!",
    commonMistakes: [
      "Thinking a potentiometer driver battery voltage can be smaller than the test cell's EMF: driver EMF MUST exceed test cell EMF, otherwise no null point exists on the wire!",
      "Assuming resistivity ρ doubles if wire length doubles: R doubles, whereas ρ stays completely unchanged.",
      "Applying P = I²R blindly to parallel bulbs or P = V²/R blindly to series bulbs—always pick the formula matching whichever variable (V or I) is constant across the components.",
    ],
    quickFacts: [
      "Color code mnemonic for resistors: 'BB ROY of Great Britain had a Very Good Wife' (0 Black, 1 Brown, 2 Red, 3 Orange, 4 Yellow, 5 Green, 6 Blue, 7 Violet, 8 Grey, 9 White).",
      "Superconductors (cooled below critical Tc) drop resistivity strictly to ZERO, exhibiting perfect diamagnetism (Meissner effect).",
      "Swapping the battery and galvanometer in a balanced Wheatstone bridge leaves the balance condition P/Q = R/S completely intact!",
      "Moving-coil galvanometer cannot directly measure AC because rapid current reversals average torque to zero.",
    ],
  },
  {
    id: "magnetism-electromagnetic-induction",
    name: "Magnetism, Lorentz Force & EM Induction",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 12",
    subtitle: "Biot–Savart law, Lorentz cyclotron orbits, Faraday–Lenz induction, inductance, and transformers",
    image: PHYSICS_IMAGES.emAtlas,
    whatIsIt:
      "Electromagnetism uniting magnetic fields generated by moving charges/currents (Biot–Savart & Ampere's laws), magnetic forces deflecting charges and wires, and time-varying magnetic flux inducing electric EMF (Faraday & Lenz).",
    whereApplied:
      "Electric motors, particle cyclotrons, loudspeakers, hydroelectric generators, power-grid step-up/step-down transformers, induction cooktops, and MRI magnets.",
    purpose:
      "To calculate magnetic fields from wires/solenoids, predict circular/helical charge paths, and harvest or transform electrical energy via changing magnetic flux.",
    keyMetrics: [
      { label: "Permeability of Free Space μ₀", value: "4π × 10⁻⁷ T·m/A (N/A²)" },
      { label: "Magnetic Lorentz Force", value: "F = q(v × B)  |  F_wire = I(L × B)" },
      { label: "Cyclotron Radius & Frequency", value: "r = mv / (qB)  |  f = qB / (2πm)" },
      { label: "Solenoid Interior Field", value: "B = μ₀ n I  (n = N / L)" },
      { label: "Faraday–Lenz Induced EMF", value: "e = −N dΦ_B / dt  (Φ_B = BA cosθ)" },
      { label: "1 Tesla (SI) in Gauss", value: "1 T = 10⁴ Gauss (Wb/m²)" },
    ],
    howItWorks: [
      "Origin of B-Fields: Moving charges and steady currents produce looping closed magnetic field lines (no isolated magnetic monopoles exist: ∮ B·dA = 0) quantified by Biot–Savart and Ampere's circuital law.",
      "Magnetic Deflection (Zero Work): Magnetic force q(v × B) pushes perpendicular to BOTH v and B—so it curves a charge into a circle/helix WITHOUT ever changing its speed or kinetic energy!",
      "Parallel Wire Forces: Same-direction parallel currents ATTRACT each other (F/L = μ₀ I₁ I₂ / 2πd), while opposite currents REPEL (used to define the SI Ampere).",
      "Electromagnetic Induction: Changing magnetic flux Φ_B (by changing B, area A, or coil angle θ) induces EMF e = −N dΦ/dt; Lenz's law ensures the induced current always OPPOSES the flux change that created it (energy conservation!).",
      "Self/Mutual Inductance & Transformers: Coils store magnetic energy ½LI² and oppose rapid current jumps (back-EMF −L dI/dt); laminated iron-core transformers couple changing flux across windings to step AC voltages up or down.",
    ],
    types: [
      {
        name: "Dia-, Para- & Ferromagnetic Materials",
        description:
          "Diamagnetic (Bi, Cu, water, χ < 0 small): weakly repelled by magnets. Paramagnetic (Al, O₂, χ > 0 small): weakly attracted, obeys Curie law (χ ∝ 1/T). Ferromagnetic (Fe, Co, Ni, χ ≫ 1): strongly attracted, forms domains & hysteresis loop above/below Curie temp.",
      },
      {
        name: "Biot–Savart Standard Fields",
        description:
          "Long straight wire: B = μ₀I / (2πr). Circular loop center: B = μ₀NI / (2R). Long solenoid core: B = μ₀nI (ends: ½μ₀nI).",
      },
      {
        name: "Motional EMF vs. Self/Mutual Inductance",
        description:
          "Moving rod across B: e = B l v (rotating spoke wheel: e = ½ B ω L²). Inductor self-EMF: e = −L dI/dt; Mutual EMF: e₂ = −M dI₁/dt (M = k√(L₁L₂)).",
      },
      {
        name: "Step-Up vs. Step-Down Transformers (AC Only!)",
        description:
          "Vs / Vp = Ns / Np = Ip / Is: Step-up (Ns > Np) raises voltage & lowers current for low-loss grid lines (P_loss = I²R); Step-down (Ns < Np) lowers voltage for home appliances.",
      },
    ],
    overview:
      "Electromagnetism powers modern electrical civilization: steady currents build controllable magnetic fields, magnetic forces spin electric motors, and changing magnetic flux generates grid electricity and transforms voltages efficiently.",
    keyPrinciples: [
      "Lenz's Law is a direct consequence of the Law of Conservation of Energy (you must push mechanically against magnetic opposition to generate electrical energy!).",
      "Induced charge q_induced = N ΔΦ / R depends ONLY on total flux change ΔΦ and total resistance R—completely INDEPENDENT of how fast or slow the flux changed!",
      "In a cyclotron, orbital time period T = 2πm / (qB) is completely INDEPENDENT of particle speed and radius (non-relativistic).",
      "Transformers work ONLY on alternating/varying current—connecting DC saturates/overheats the primary coil with zero continuous secondary output.",
    ],
    concepts: [
      {
        name: "Earth's Magnetism Elements",
        formula: "B_H = B cosδ  |  B_V = B sinδ  |  tanδ = B_V / B_H",
        explanation:
          "Magnetic Dip (inclination δ) is 0° at the magnetic equator and 90° at magnetic poles; Angle of Declination separates geographic meridian from magnetic meridian.",
      },
      {
        name: "Torque on Current Loop & Moving-Coil Galvanometer",
        formula: "τ = N I A B sinθ  |  Radial field gives steady I ∝ θ",
        explanation:
          "Cylindrical soft-iron core creates radial B always at 90° to the coil plane, giving linear angular deflection proportional to current.",
      },
      {
        name: "Energy Stored in Inductor & Eddy Currents",
        formula: "U_B = ½ L I²  |  u_B = B² / (2μ₀)  |  P_loss(eddy) ∝ f² B²",
        explanation:
          "Bulk metallic cores experience swirling eddy currents when flux changes—exploited in induction furnaces & electromagnetic brakes, and minimized in transformers via thin laminated silicon-steel sheets!",
      },
      {
        name: "Transformer Losses (4 Types & Fixes)",
        formula: "Ideal: Vp Ip = Vs Is  |  Real η = P_out / P_in (~95–99%)",
        explanation:
          "1. Copper loss (I²R → thick copper wire), 2. Eddy current loss (laminated core), 3. Hysteresis loss (soft iron with narrow loop), 4. Flux leakage (interleaved shell-type windings).",
      },
    ],
    equationsAndUnits: {
      coreEquations: "F = q(v×B); B_sol = μ₀nI; e = −NdΦ/dt; U_L = ½LI²; Vs/Vp = Ns/Np",
      siUnitsAndDimensions:
        "Magnetic Field B: Tesla (Wb/m² = N/(A·m)) [MT⁻²A⁻¹]; Flux Φ_B: Weber (T·m²) [ML²T⁻²A⁻¹]; Inductance L: Henry (Wb/A = V·s/A) [ML²T⁻²A⁻²].",
      realWorldApplications:
        "AC generators & turbines, high-voltage power transmission, MRI superconducting magnets, maglev trains, electric motors, induction stoves, and metal detectors.",
    },
    dimensionalAndVectorNotes:
      "Use Right-Hand Palm/Thumb Rules for B-fields and Forces (remember negative electrons deflect OPPOSITE to positive convention!). Fleming's Left-Hand Rule gives Motor Force; Fleming's Right-Hand Rule gives Generator Induced Current.",
    commonMistakes: [
      "Thinking a stationary magnet next to a stationary coil induces current: relative flux CHANGE (dΦ/dt ≠ 0) is mandatory!",
      "Assuming magnetic field does work on a moving electron: since F ⊥ v always, magnetic work and ΔKE are ALWAYS ZERO (electric fields accelerate charges, magnetic fields only steer them).",
      "Saying a step-up transformer creates extra energy: it multiplies Voltage by Ns/Np while stepping Current DOWN by Np/Ns so power V·I remains constant.",
    ],
    quickFacts: [
      "Velocity selector passes only charges moving at exact speed v = E / B regardless of mass or charge (q cancels out!).",
      "A charge entering B at an arbitrary angle θ (neither 0° nor 90°) traces a HELIX with pitch p = (v cosθ) × (2πm / qB).",
      "Soft iron (high permeability, low retentivity & low coercivity) makes electromagnets and transformer cores; Alnico/hard steel (high retentivity & coercivity) makes permanent magnets.",
      "Above Curie temperature, ferromagnetic materials turn paramagnetic due to thermal agitation breaking domain alignment.",
    ],
  },
  {
    id: "alternating-current-lcr",
    name: "Alternating Current & LCR Resonance",
    domain: "Electricity & Magnetism",
    gradeLevel: "Class 12",
    subtitle: "RMS values, capacitive & inductive reactance, phasors, impedance Z, and power factor",
    image: "/images/physics/alternating-current-lcr.svg",
    whatIsIt:
      "Circuit physics of sinusoidally reversing voltages and currents (I = I₀ sin ωt)—analyzing phase lead/lag across resistors, inductors, and capacitors via rotating phasors, impedance Z, resonant tuning, and real vs. wattless power.",
    whereApplied:
      "Household 220V / 50Hz AC mains, radio/TV frequency tuners, fluorescent choke ballasts, industrial power-factor correction capacitors, and audio crossover networks.",
    purpose:
      "To calculate RMS voltage/current, net circuit impedance, resonant frequency, Quality factor selectivity, and actual power consumed by reactive loads.",
    keyMetrics: [
      { label: "RMS vs. Peak Value", value: "I_rms = I₀ / √2 ≈ 0.707 I₀" },
      { label: "Half-Cycle Mean Value", value: "I_avg(half) = 2I₀ / π ≈ 0.637 I₀ (Full = 0)" },
      { label: "Inductive & Capacitive Reactance", value: "XL = ωL = 2πfL  |  XC = 1/(ωC)" },
      { label: "Series LCR Impedance", value: "Z = √[ R² + (XL − XC)² ]" },
      { label: "Resonant Frequency (fr)", value: "fr = 1 / (2π √(LC))  [XL = XC, Z = R]" },
      { label: "AC Real Power & Power Factor", value: "P = V_rms I_rms cosφ  (cosφ = R / Z)" },
    ],
    howItWorks: [
      "RMS Heating Equivalence: Because full-cycle average AC current is zero, AC magnitude is rated by Root-Mean-Square (I_rms = I₀/√2)—the exact DC current that produces equal I²R heat.",
      "Reactive Phase Shifts: In pure R, voltage and current stay IN PHASE; in pure L, voltage LEADS current by 90° ('ELI'); in pure C, current LEADS voltage by 90° ('ICE').",
      "Phasor Combination: Because VL and VC point 180° opposite, net reactive voltage is |VL − VC| at 90° to VR—giving total voltage V = √[VR² + (VL − VC)²] and impedance Z = √[R² + (XL − XC)²].",
      "Series Resonance: Tuning frequency to fr = 1/(2π√LC) makes XL = XC so reactive drops cancel completely; impedance hits minimum Z = R, current surges to peak I_max = V/R, and power factor reaches unity (cosφ = 1).",
      "Wattless Current: Pure inductors and capacitors store and return energy every quarter-cycle with φ = ±90° → cos90° = 0, consuming ZERO average real power!",
    ],
    types: [
      {
        name: "Pure R, Pure L & Pure C Behaviors",
        description:
          "Resistor: φ = 0°, R independent of f, P = V·I. Inductor: XL ∝ f (blocks high-freq AC, passes DC!), P = 0. Capacitor: XC ∝ 1/f (blocks DC completely, passes high-freq AC!), P = 0.",
      },
      {
        name: "Series LCR (Acceptor) vs. Parallel LCR (Rejector)",
        description:
          "Series LCR at fr has MINIMUM impedance Z = R and MAXIMUM current (passes resonant station!). Parallel LCR at fr has MAXIMUM impedance and MINIMUM line current (rejects resonant frequency).",
      },
      {
        name: "Quality Factor (Q-Factor) & Sharpness",
        description:
          "Q = (1/R) √(L/C) = ωr L / R = fr / Bandwidth (Δf): high Q (small R) produces a razor-sharp tuning peak in radio receivers.",
      },
      {
        name: "AC Form Factor & Peak-to-RMS",
        description:
          "Form factor = RMS / Mean = (I₀/√2) / (2I₀/π) = π / (2√2) ≈ 1.11 for pure sine waves.",
      },
    ],
    overview:
      "AC circuits govern oscillating power grids and resonant electronics. Using phasor geometry to track phase shifts between R, L, and C explains how radios isolate single stations at resonance and why inductors limit AC current without wasting heat.",
    keyPrinciples: [
      "Civil / ELI-ICE Mnemonic: In Inductor (L), EMF leads Current ('ELI'); in Capacitor (C), Current leads EMF ('ICE').",
      "Household '220 V, 50 Hz' means V_rms = 220 V—peak voltage actually swings up to ±220√2 ≈ ±311 V 100 times per second!",
      "At series resonance, individual coil/capacitor voltages (VL = I·XL and VC = I·XC = Q·V_source) can safely exceed the source supply voltage while cancelling each other out.",
      "A Choke Coil (high L, tiny R) dims AC tube-lights/appliances efficiently with minimal energy waste, whereas a series resistor wastes massive I²R heat.",
    ],
    concepts: [
      {
        name: "Impedance Triangle & Phase Angle",
        formula: "Z = √[R² + (XL − XC)²]  |  tanφ = (XL − XC) / R  |  cosφ = R / Z",
        explanation:
          "If XL > XC circuit is inductive (V leads I); if XC > XL circuit is capacitive (I leads V); at XL = XC circuit is purely resistive (φ = 0°).",
      },
      {
        name: "Voltage Magnitudes in Series LCR",
        formula: "V_source = √[ VR² + (VL − VC)² ]  (NOT VR + VL + VC!)",
        explanation:
          "Voltmeters across R, L, and C do NOT add algebraically—they add vectorially as phasors because VL and VC are 180° out of phase.",
      },
      {
        name: "LC Tank Oscillations",
        formula: "q = Q₀ cos(ωt)  |  ω = 1 / √(LC)  |  ½ C V₀² = ½ L I₀²",
        explanation:
          "An ideal resistanceless LC loop oscillates energy endlessly between capacitor electric field and inductor magnetic field—exact electrical analogue of a frictionless mass–spring SHM!",
      },
      {
        name: "Hot-Wire Instruments vs. Moving Coil",
        formula: "H ∝ I_rms² R t",
        explanation:
          "AC ammeters and voltmeters use hot-wire thermal expansion or rectifier bridges and are calibrated to display RMS values directly.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "I_rms = I₀/√2; XL = 2πfL; XC = 1/(2πfC); Z = √[R²+(XL−XC)²]; P = V_rms I_rms cosφ",
      siUnitsAndDimensions:
        "Reactance XL, XC & Impedance Z: Ohm (Ω); Resonant frequency fr: Hz; Quality Factor Q & Power Factor cosφ: dimensionless; Apparent Power: VA (Real Power: Watt).",
      realWorldApplications:
        "National 50/60 Hz AC transmission grids, radio/Wi-Fi LC frequency filters, inductive choke ballasts, metal detectors, and wireless inductive phone charging.",
    },
    dimensionalAndVectorNotes:
      "Impedance Z, XL, XC, and R all share the Ohm [ML²T⁻³A⁻²] unit, yet behave like orthogonal vectors on a phasor diagram (R along +x, XL along +y, XC along −y).",
    commonMistakes: [
      "Adding AC component voltages directly (e.g., claiming 30V + 40V + 80V = 150V): correct phasor sum is √[30² + (80 − 40)²] = 50 V!",
      "Multiplying V_rms × I_rms without cosφ for real power: that gives APPARENT power (VA), which overestimates true heat/work power unless cosφ = 1.",
      "Thinking 220V DC is equally dangerous as 220V AC: 220V AC hits peak ±311 V and crosses 50 Hz muscle-tetany resonance, making AC more hazardous at equal RMS!",
    ],
    quickFacts: [
      "For an ideal pure inductor or pure capacitor in an AC circuit, power factor cosφ = 0—current is called 'wattless current'.",
      "At frequency f = 0 (DC), XL = 0 (inductor acts as short circuit) and XC = ∞ (capacitor acts as open break).",
      "For a 50 Hz AC mains supply, current reverses direction 100 times per second and hits zero 100 times per second.",
      "Adding a resistor in series with an LCR circuit does NOT change resonant frequency fr = 1/(2π√LC)—it only lowers peak current and flattens Q-factor.",
    ],
  },
];
