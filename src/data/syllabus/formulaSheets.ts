export interface FormulaItem {
  id: string;
  name: string;
  formula: string; // KaTeX formatted string ($$...$$ or $...$)
  description?: string;
  keyApplication?: string;
}

export interface FormulaUnitGroup {
  unitName: string;
  chapterNames?: string[];
  formulas: FormulaItem[];
}

export interface SubjectFormulaSheet {
  subject: string;
  grade: 11 | 12;
  title: string;
  description: string;
  units: FormulaUnitGroup[];
}

export const formulaSheets: Record<string, SubjectFormulaSheet> = {
  // ==========================================
  // PHYSICS GRADE 11 (NEB CDC NEPAL)
  // ==========================================
  Physics_11: {
    subject: "Physics",
    grade: 11,
    title: "Grade 11 Physics Formula Cheatsheet",
    description:
      "Complete NEB Class 11 Physics formulas covering Units & Errors, Vectors, Kinematics, Dynamics, Work-Energy, Gravitation, Elasticity, Heat & Thermodynamics, Geometrical Optics, Electrostatics, and Nuclear/Astrophysics.",
    units: [
      {
        unitName: "Unit 1: Physical Quantities, Dimensions, Errors & Vectors",
        chapterNames: [
          "Physical Quantities & Units",
          "Dimensional Analysis",
          "Error Analysis & Instruments",
          "Vectors (Dot & Cross Products)",
        ],
        formulas: [
          {
            id: "p11_dim_1",
            name: "Dimensional Homogeneity & Unit Conversion",
            formula:
              "$$[Q] = [M^a L^b T^c], \\quad n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c]$$",
            description:
              "Every valid physical equation has identical dimensions on both sides; used to check formula validity and convert numerical values between CGS and SI systems.",
            keyApplication: "Checking equation consistency and deriving power-law relations.",
          },
          {
            id: "p11_err_1",
            name: "Propagation of Errors & Measuring Instruments",
            formula:
              "$$Z = \\frac{A^a B^b}{C^c} \\implies \\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}, \\quad \\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{div}}}$$",
            description:
              "Maximum fractional/percentage error adds individual relative errors weighted by exponents; Vernier LC $= 1\\text{ MSD} - 1\\text{ VSD}$ and Screw Gauge LC $= \\text{Pitch}/N$.",
            keyApplication: "NEB practical error bounds and experimental precision.",
          },
          {
            id: "p11_vec_1",
            name: "Vector Addition, Dot & Cross Products",
            formula:
              "$$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\quad \\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}, \\quad \\vec{A}\\cdot\\vec{B} = AB\\cos\\theta, \\quad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$$",
            description:
              "Triangle/parallelogram resultant magnitude $R$ and direction $\\alpha$ with $\\vec{A}$; scalar dot product for work/projection and vector cross product for torque/area.",
            keyApplication: "Resolving forces, river-boat relative velocity, torque.",
          },
        ],
      },
      {
        unitName: "Unit 2: Kinematics, Dynamics, Work, Energy & Gravitation",
        chapterNames: [
          "Kinematics & Projectile Motion",
          "Newton's Laws, Impulse & Friction",
          "Work, Energy, Power & Collisions",
          "Circular Motion & Gravitation",
        ],
        formulas: [
          {
            id: "p11_kin_1",
            name: "Equations of Motion (Constant Acceleration)",
            formula:
              "$$v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad v^2 = u^2 + 2as, \\quad s_n = u + \\frac{a}{2}(2n - 1)$$",
            description:
              "Relates initial velocity $u$, final velocity $v$, uniform acceleration $a$, displacement $s$, and displacement during the $n$-th second $s_n$.",
            keyApplication: "1D rectilinear motion and vertical free-fall problems.",
          },
          {
            id: "p11_proj_1",
            name: "Projectile Motion (Ground-to-Ground & Trajectory)",
            formula:
              "$$T = \\frac{2u\\sin\\theta}{g}, \\quad H_{\\max} = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$$",
            description:
              "Time of flight $T$, maximum height $H_{\\max}$, horizontal range $R$ (max at $\\theta = 45^\\circ$, equal ranges for $\\theta$ and $90^\\circ - \\theta$), and parabolic trajectory.",
            keyApplication: "2D trajectories, horizontal cliff projection ($R = u\\sqrt{2h/g}$).",
          },
          {
            id: "p11_dyn_1",
            name: "Momentum, Impulse, Atwood Machine & Friction",
            formula:
              "$$J = \\Delta p = \\int F\\,dt, \\quad a_{\\text{Atwood}} = \\frac{(m_1 - m_2)g}{m_1 + m_2}, \\quad f_s \\le \\mu_s N, \\quad f_k = \\mu_k N, \\quad \\mu_s = \\tan\\alpha_{\\text{repose}}$$",
            description:
              "Impulse equals momentum change; pulley tension $T = \\frac{2m_1 m_2 g}{m_1 + m_2}$; limiting friction and angle of repose $\\alpha$.",
            keyApplication: "Rocket thrust ($F = v_{\\text{rel}} dm/dt$), inclined planes.",
          },
          {
            id: "p11_circ_1",
            name: "Circular Motion, Conical Pendulum & Banking of Roads",
            formula:
              "$$a_c = \\frac{v^2}{r} = \\omega^2 r, \\quad \\tan\\theta = \\frac{v^2}{rg}, \\quad v_{\\max} = \\sqrt{rg\\left(\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}\\right)}, \\quad T_{\\text{conical}} = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$$",
            description:
              "Centripetal acceleration, ideal banking angle $\\theta$, friction-assisted safe turn speed $v_{\\max}$, and vertical loop critical top speed $v_{\\text{top}} = \\sqrt{gR}$, bottom $v_{\\text{bot}} = \\sqrt{5gR}$.",
            keyApplication: "Curved roads, cyclists leaning, vertical circular loops.",
          },
          {
            id: "p11_work_1",
            name: "Work-Energy Theorem, Spring Potential & Power",
            formula:
              "$$W = \\vec{F}\\cdot\\vec{s} = \\Delta K, \\quad U_{\\text{spring}} = \\frac{1}{2}kx^2, \\quad P = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v}, \\quad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}$$",
            description:
              "Net work equals change in kinetic energy; Hookean spring potential energy and instantaneous mechanical power.",
            keyApplication: "Variable-force integration, pumps lifting water, spring compression.",
          },
          {
            id: "p11_coll_1",
            name: "1D Collisions & Coefficient of Restitution",
            formula:
              "$$e = \\frac{v_2 - v_1}{u_1 - u_2}, \\quad v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}, \\quad \\Delta K_{\\text{inelastic}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)$$",
            description:
              "Restitution $e = 1$ (elastic), $0 < e < 1$ (inelastic), $e = 0$ (perfectly inelastic); kinetic energy loss during impact.",
            keyApplication: "Ballistic pendulum, bouncing ball heights ($h_n = e^{2n}h_0$).",
          },
          {
            id: "p11_grav_1",
            name: "Gravitation, Altitude/Depth g, Orbital & Escape Velocity",
            formula:
              "$$F = \\frac{GMm}{r^2}, \\quad g_h = \\frac{g}{(1 + h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right), \\quad g_d = g\\left(1 - \\frac{d}{R}\\right), \\quad v_o = \\sqrt{\\frac{GM}{r}}, \\quad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}v_o$$",
            description:
              "Variation of $g$ with height $h$ and depth $d$, satellite orbital speed $v_o$, and escape velocity ($v_e \\approx 11.2\\text{ km/s}$ on Earth).",
            keyApplication: "Geostationary satellites ($T = 24\\text{ h}$, $h \\approx 35,800\\text{ km}$).",
          },
          {
            id: "p11_grav_2",
            name: "Gravitational Potential, Energy & Kepler's Third Law",
            formula:
              "$$V_g = -\\frac{GM}{r}, \\quad U_g = -\\frac{GMm}{r}, \\quad E_{\\text{orbit}} = -\\frac{GMm}{2r}, \\quad T^2 = \\frac{4\\pi^2}{GM}r^3 \\propto r^3$$",
            description:
              "Gravitational potential $V_g$, bound orbit total energy $E = -K = U/2$, and Kepler's harmonic law of periods.",
            keyApplication: "Orbital transfer energy, planetary period comparisons.",
          },
        ],
      },
      {
        unitName: "Unit 3: Elasticity & Properties of Matter",
        chapterNames: [
          "Hooke's Law & Elastic Moduli",
          "Poisson's Ratio & Elastic Energy",
        ],
        formulas: [
          {
            id: "p11_elast_1",
            name: "Elastic Moduli & Thermal Stress",
            formula:
              "$$Y = \\frac{F L}{A \\Delta L}, \\quad B = -V\\frac{\\Delta P}{\\Delta V}, \\quad \\eta = \\frac{F/A}{\\theta}, \\quad \\sigma_{\\text{thermal}} = Y\\alpha\\Delta\\theta$$",
            description:
              "Young's modulus $Y$, Bulk modulus $B$ (compressibility $K = 1/B$), Shear modulus $\\eta$, and thermal stress in clamped rods.",
            keyApplication: "Wire stretching, hydraulic compression, bridge rail expansion stress.",
          },
          {
            id: "p11_elast_2",
            name: "Poisson's Ratio & Elastic Energy Density",
            formula:
              "$$\\sigma = \\frac{-\\Delta r / r}{\\Delta L / L}, \\quad u = \\frac{1}{2}\\times\\text{Stress}\\times\\text{Strain} = \\frac{1}{2}Y(\\text{Strain})^2 = \\frac{(\\text{Stress})^2}{2Y}$$",
            description:
              "Lateral-to-longitudinal strain ratio $\\sigma$ (theoretical $-1 < \\sigma < 0.5$, real metals $0.2$–$0.4$) and elastic energy stored per unit volume.",
            keyApplication: "Structural beam bending and spring wire work.",
          },
        ],
      },
      {
        unitName: "Unit 4: Heat, Expansion, Hygrometry, Transfer & Thermodynamics",
        chapterNames: [
          "Thermal Expansion & Calorimetry",
          "Hygrometry & Dew Point",
          "Conduction, Radiation & Newton Cooling",
          "Kinetic Theory & First Law",
        ],
        formulas: [
          {
            id: "p11_therm_1",
            name: "Thermal Expansion & Calorimetry",
            formula:
              "$$L_t = L_0(1 + \\alpha\\Delta\\theta), \\quad \\alpha:\\beta:\\gamma = 1:2:3, \\quad \\gamma_{\\text{real}} = \\gamma_{\\text{app}} + \\gamma_{\\text{vessel}}, \\quad Q = ms\\Delta\\theta + mL$$",
            description:
              "Linear ($\\alpha$), superficial ($\\beta$), and volumetric ($\\gamma$) expansion; apparent liquid expansion and method of mixtures ($Q_{\\text{lost}} = Q_{\\text{gained}}$).",
            keyApplication: "Pendulum clock drift ($\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta$), steam-ice calorimetry.",
          },
          {
            id: "p11_hyg_1",
            name: "Relative Humidity & Dew Point",
            formula:
              "$$\\text{RH} = \\frac{\\text{SVP at Dew Point}}{\\text{SVP at Room Temp}} \\times 100\\% = \\frac{\\text{Actual Vapor Density}}{\\text{Saturated Vapor Density}} \\times 100\\%$$",
            description:
              "Relative humidity expressed via saturated vapor pressure (SVP) at dew point and ambient air temperature.",
            keyApplication: "Hygrometers, fog/dew formation, weather comfort.",
          },
          {
            id: "p11_cond_1",
            name: "Thermal Conduction, Series/Parallel Slabs & Ingenhausz",
            formula:
              "$$\\frac{dQ}{dt} = -kA\\frac{dT}{dx}, \\quad R_{\\text{th}} = \\frac{L}{kA}, \\quad k_{\\text{series}} = \\frac{L_1 + L_2}{\\frac{L_1}{k_1} + \\frac{L_2}{k_2}}, \\quad k_{\\text{parallel}} = \\frac{k_1 A_1 + k_2 A_2}{A_1 + A_2}$$",
            description:
              "Fourier steady-state heat conduction law, thermal resistance analogy, and composite walls; Ingenhausz experiment $k \\propto l^2$.",
            keyApplication: "Composite insulation, freezing of lake ice ($t \\propto x^2$).",
          },
          {
            id: "p11_rad_1",
            name: "Stefan-Boltzmann, Wien's Law & Newton's Law of Cooling",
            formula:
              "$$P = e\\sigma A(T^4 - T_0^4), \\quad \\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}, \\quad -\\frac{d\\theta}{dt} = K(\\theta - \\theta_0)$$",
            description:
              "Blackbody radiation power ($\\sigma = 5.67\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$), Wien's peak wavelength shift, and Newton's cooling for small $\\Delta\\theta$.",
            keyApplication: "Stellar surface temperatures, calorimetry radiation correction.",
          },
          {
            id: "p11_ktg_1",
            name: "Ideal Gas & Kinetic Theory of Gases",
            formula:
              "$$PV = nRT = \\frac{1}{3}mNc_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}, \\quad \\gamma = 1 + \\frac{2}{f}$$",
            description:
              "Maxwell speed hierarchy ($v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$), mean translational KE $\\frac{3}{2}k_B T$, and adiabatic index $\\gamma$ from degrees of freedom $f$.",
            keyApplication: "Monatomic ($f=3, \\gamma=5/3$) vs. diatomic ($f=5, \\gamma=7/5$) gases.",
          },
          {
            id: "p11_firstlaw_1",
            name: "First Law of Thermodynamics & Molar Heat Capacities",
            formula:
              "$$dQ = dU + P\\,dV, \\quad dU = nC_v dT, \\quad C_p - C_v = R, \\quad \\gamma = \\frac{C_p}{C_v}$$",
            description:
              "Internal energy change depends only on state $T$; Mayer's relation between constant-pressure and constant-volume molar heat capacities.",
            keyApplication: "Isochoric ($W=0$), isobaric ($W=P\\Delta V$), and cyclic processes.",
          },
        ],
      },
      {
        unitName: "Unit 5: Geometrical Optics (Mirrors, Refraction, Prisms & Lenses)",
        chapterNames: [
          "Reflection at Curved Mirrors",
          "Refraction, TIR & Apparent Depth",
          "Prism Deviation & Dispersion",
          "Lenses & Optical Instruments",
        ],
        formulas: [
          {
            id: "p11_mir_1",
            name: "Spherical Mirror, Magnification & Newton's Formula",
            formula:
              "$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} = \\frac{2}{R}, \\quad m = -\\frac{v}{u} = \\frac{f}{f - u}, \\quad x_1 x_2 = f^2$$",
            description:
              "Cartesian sign-convention mirror formula, transverse magnification $m$, and Newton's focal-distance product $x_1 x_2 = f^2$.",
            keyApplication: "Concave/convex mirror ray tracing and image sizing.",
          },
          {
            id: "p11_optics_1",
            name: "Snell's Law, Apparent Depth, Lateral Shift & Critical Angle",
            formula:
              "$$\\mu_1\\sin i = \\mu_2\\sin r, \\quad \\mu = \\frac{d_{\\text{real}}}{d_{\\text{app}}}, \\quad \\text{Shift} = t\\left(1 - \\frac{1}{\\mu}\\right), \\quad \\sin C = \\frac{\\mu_{\\text{rarer}}}{\\mu_{\\text{denser}}}$$",
            description:
              "Law of refraction, normal shift through a glass slab of thickness $t$, and total internal reflection (TIR) critical angle $C$.",
            keyApplication: "Optical fibers, diamond brilliance, mirage & prism reflectors.",
          },
          {
            id: "p11_prism_1",
            name: "Prism Deviation, Minimum Deviation & Dispersive Power",
            formula:
              "$$\\delta = i + e - A, \\quad \\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\quad \\theta = (\\mu_v - \\mu_r)A, \\quad \\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$$",
            description:
              "Refracting angle $A = r_1 + r_2$, minimum deviation $\\delta_m$ (at $i=e$), angular dispersion $\\theta$, and dispersive power $\\omega$; achromatic prism condition $\\omega_1\\delta_1 + \\omega_2\\delta_2 = 0$.",
            keyApplication: "Spectrometer refractive index & achromatic lens/prism doublets.",
          },
          {
            id: "p11_lens_1",
            name: "Lens Maker's, Thin Lens, Displacement & Combination",
            formula:
              "$$\\frac{1}{f} = \\left(\\frac{\\mu_L}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad f_{\\text{disp}} = \\frac{D^2 - d^2}{4D}, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$$",
            description:
              "Lens Maker's relation (showing focal length shift in water), Bessel displacement method ($D > 4f$), and separated lens combination power $P = 1/f(\\text{m})$.",
            keyApplication: "Lab focal length measurement, corrective spectacles, doublets.",
          },
          {
            id: "p11_inst_1",
            name: "Simple Magnifier, Compound Microscope & Telescope",
            formula:
              "$$M_{\\text{simple}} = 1 + \\frac{D}{f} \\text{ (near)}, \\quad M_{\\text{micro}} = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right), \\quad M_{\\text{tele}} = \\frac{f_o}{f_e}\\text{ (normal), } L = f_o + f_e$$",
            description:
              "Angular magnification ($D = 25\\text{ cm}$) at least distance of distinct vision vs. relaxed eye ($M = D/f$ or $L f_o^{-1} D f_e^{-1}$).",
            keyApplication: "Laboratory microscopy and astronomical refracting telescopes.",
          },
        ],
      },
      {
        unitName: "Unit 6: Electrostatics & Capacitors (NEB Class 11)",
        chapterNames: [
          "Electric Charge & Coulomb's Law",
          "Electric Field, Dipole & Gauss's Law",
          "Electric Potential & Capacitance",
        ],
        formulas: [
          {
            id: "p11_elec_1",
            name: "Coulomb's Law, Electric Field & Electric Dipole",
            formula:
              "$$F = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q_1 q_2}{r^2}, \\quad E_{\\text{axial}} = \\frac{2kp}{r^3}, \\quad E_{\\text{eq}} = \\frac{kp}{r^3}, \\quad \\vec{\\tau} = \\vec{p}\\times\\vec{E}, \\quad U = -\\vec{p}\\cdot\\vec{E}$$",
            description:
              "Electrostatic force in dielectric medium $K$, dipole moment $p = q\\cdot 2a$, axial vs. equatorial field ($E_{\\text{axial}} = 2E_{\\text{eq}}$), and dipole torque/energy.",
            keyApplication: "Point charge equilibrium, molecular polarizability.",
          },
          {
            id: "p11_gauss_1",
            name: "Gauss's Law & Standard Field Distributions",
            formula:
              "$$\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}, \\quad E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\quad E_{\\text{conductor}} = \\frac{\\sigma}{\\varepsilon_0}$$",
            description:
              "Electric flux enclosed; fields for infinite line charge, infinite non-conducting sheet, and outside/inside a spherical shell ($E_{\\text{in}} = 0$).",
            keyApplication: "Symmetrical charge distributions, Faraday cage shielding.",
          },
          {
            id: "p11_cap_1",
            name: "Electric Potential, Capacitors & Common Potential",
            formula:
              "$$V = \\frac{kq}{r}, \\quad E = -\\frac{dV}{dr}, \\quad C = \\frac{K\\varepsilon_0 A}{d}, \\quad U = \\frac{1}{2}CV^2, \\quad V_{\\text{com}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}, \\quad \\Delta U = \\frac{C_1 C_2 (V_1 - V_2)^2}{2(C_1 + C_2)}$$",
            description:
              "Capacitance with full/partial dielectric ($d - t + t/K$), series/parallel combinations, and energy loss upon charge sharing.",
            keyApplication: "Defibrillators, camera flashes, RC decoupling.",
          },
        ],
      },
      {
        unitName: "Unit 7: Nuclear Fundamentals & Astrophysics (NEB Class 11)",
        chapterNames: [
          "Nucleus, Mass Defect & Binding Energy",
          "Particle Physics (Quarks & Leptons)",
          "Astrophysics & Cosmology",
        ],
        formulas: [
          {
            id: "p11_nuc_1",
            name: "Nuclear Radius, Mass Defect & Binding Energy",
            formula:
              "$$R = R_0 A^{1/3}\\;(R_0 \\approx 1.2\\text{ fm}), \\quad \\Delta m = [Z m_p + (A-Z)m_n] - M_{\\text{nuc}}, \\quad \\text{BE} = \\Delta m\\cdot 931.5\\text{ MeV}$$",
            description:
              "Constant nuclear density independent of mass number $A$; mass-energy equivalence $1\\text{ amu} \\approx 931.5\\text{ MeV}$ and quark composition ($p=uud, n=udd$).",
            keyApplication: "Nuclear stability curve (Fe-56 peak), elementary particle conservation.",
          },
          {
            id: "p11_astro_1",
            name: "Hubble's Law, Schwarzschild Radius & Stellar Limits",
            formula:
              "$$v = H_0 d, \\quad t_{\\text{universe}} \\approx \\frac{1}{H_0}, \\quad R_s = \\frac{2GM}{c^2}, \\quad M_{\\text{Chandrasekhar}} = 1.4\\,M_{\\odot}$$",
            description:
              "Cosmological galaxy recession velocity ($H_0 \\approx 70\\text{ km s}^{-1}\\text{Mpc}^{-1}$), black-hole event horizon radius $R_s$, and white dwarf mass ceiling.",
            keyApplication: "Big Bang expansion evidence, stellar evolution endpoints.",
          },
        ],
      },
    ],
  },

  // ==========================================
  // PHYSICS GRADE 12 (NEB CDC NEPAL)
  // ==========================================
  Physics_12: {
    subject: "Physics",
    grade: 12,
    title: "Grade 12 Physics Formula Cheatsheet",
    description:
      "Complete NEB Class 12 Physics formulas covering Rotational Dynamics, Fluid Mechanics, SHM, Thermodynamics II, Waves & Acoustics, Wave Optics, DC Circuits & Thermoelectricity, Magnetism, EMI, AC, EM Waves, Modern Physics, Semiconductors & Communications.",
    units: [
      {
        unitName: "Unit 1: Rotational Dynamics & Simple Harmonic Motion",
        chapterNames: [
          "Moment of Inertia & Torque",
          "Angular Momentum & Rolling Motion",
          "Simple Harmonic Motion (SHM)",
        ],
        formulas: [
          {
            id: "p12_rot_1",
            name: "Torque, Angular Momentum & Moment of Inertia Theorems",
            formula:
              "$$\\tau = I\\alpha, \\quad L = I\\omega = \\vec{r}\\times\\vec{p}, \\quad I = I_{cm} + Md^2 \\text{ (Parallel)}, \\quad I_z = I_x + I_y \\text{ (Perpendicular)}$$",
            description:
              "Standard $I$: Ring $MR^2$, Disc/Cylinder $\\frac{1}{2}MR^2$, Solid Sphere $\\frac{2}{5}MR^2$, Hollow Sphere $\\frac{2}{3}MR^2$, Rod (center) $\\frac{1}{12}ML^2$, Rod (end) $\\frac{1}{3}ML^2$.",
            keyApplication: "Flywheels, ice-skater spin conservation ($I_1\\omega_1 = I_2\\omega_2$).",
          },
          {
            id: "p12_roll_1",
            name: "Rolling Kinetic Energy & Inclined Plane Acceleration",
            formula:
              "$$K_{\\text{total}} = \\frac{1}{2}mv^2\\left(1 + \\frac{k^2}{R^2}\\right), \\quad a_{\\text{roll}} = \\frac{g\\sin\\theta}{1 + k^2/R^2}, \\quad v_{\\text{bot}} = \\sqrt{\\frac{2gh}{1 + k^2/R^2}}$$",
            description:
              "Pure rolling ($v = \\omega R$) acceleration down an incline of angle $\\theta$; radius of gyration $k = \\sqrt{I/M}$ determines race winners (Solid Sphere fastest).",
            keyApplication: "Rolling cylinders/spheres without slipping.",
          },
          {
            id: "p12_shm_1",
            name: "SHM Kinematics, Energy & Pendulum/Spring Systems",
            formula:
              "$$x = A\\sin(\\omega t + \\phi), \\quad v = \\omega\\sqrt{A^2 - x^2}, \\quad a = -\\omega^2 x, \\quad T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{pend}} = 2\\pi\\sqrt{\\frac{L}{g}}$$",
            description:
              "Total energy $E = \\frac{1}{2}m\\omega^2 A^2$; $K = U$ at $x = A/\\sqrt{2}$; Seconds pendulum $T = 2\\text{ s}$ ($L \\approx 0.993\\text{ m}$); series $k_{\\text{eq}}^{-1} = k_1^{-1}+k_2^{-1}$, parallel $k_{\\text{eq}} = k_1+k_2$.",
            keyApplication: "Physical pendulum ($2\\pi\\sqrt{I/mgd}$), U-tube liquid oscillations.",
          },
        ],
      },
      {
        unitName: "Unit 2: Fluid Statics, Surface Tension, Viscosity & Dynamics",
        chapterNames: [
          "Hydrostatics & Archimedes",
          "Surface Tension & Capillarity",
          "Viscosity, Stokes' Law & Bernoulli",
        ],
        formulas: [
          {
            id: "p12_surf_1",
            name: "Surface Tension, Excess Pressure & Capillary Rise",
            formula:
              "$$T = \\frac{F}{L} = \\frac{W}{\\Delta A}, \\quad \\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{bubble}} = \\frac{4T}{R}, \\quad h = \\frac{2T\\cos\\theta}{r\\rho g}$$",
            description:
              "Surface energy per unit area equals surface tension; Jurin's capillary rise ($h \\propto 1/r$) with contact angle $\\theta$; coalescence $W = 4\\pi T(n R^2 - R_{\\text{big}}^2)$.",
            keyApplication: "Soap films, wetting vs. non-wetting mercury depression.",
          },
          {
            id: "p12_visc_1",
            name: "Newton's Viscosity, Stokes' Law, Terminal Speed & Poiseuille",
            formula:
              "$$F = \\eta A\\frac{dv}{dy}, \\quad F_{\\text{drag}} = 6\\pi\\eta r v, \\quad v_t = \\frac{2 r^2 (\\rho - \\sigma)g}{9\\eta}, \\quad Q = \\frac{V}{t} = \\frac{\\pi P r^4}{8\\eta L}$$",
            description:
              "Viscous drag on spheres, terminal velocity ($v_t \\propto r^2$), and Poiseuille's laminar volume flow rate ($Q \\propto r^4$).",
            keyApplication: "Millikan oil-drop force balance, blood flow & capillary viscometry.",
          },
          {
            id: "p12_bern_1",
            name: "Continuity Equation, Bernoulli's Theorem & Torricelli",
            formula:
              "$$A_1 v_1 = A_2 v_2, \\quad P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}, \\quad v_{\\text{efflux}} = \\sqrt{2gh}, \\quad R_e = \\frac{\\rho v D}{\\eta}$$",
            description:
              "Incompressible steady ideal fluid energy conservation, orifice efflux speed $v_{\\text{efflux}}$, and Reynolds number ($R_e < 2000$ laminar).",
            keyApplication: "Venturimeter flow rate, Pitot tube, aerofoil lift, atomizer.",
          },
        ],
      },
      {
        unitName: "Unit 3: Thermodynamics II (Cycles, Engines & Entropy)",
        chapterNames: [
          "Isothermal & Adiabatic Processes",
          "Carnot Engine & Refrigerator",
          "Entropy & Second Law",
        ],
        formulas: [
          {
            id: "p12_gaswork_1",
            name: "Isothermal, Adiabatic & Polytropic Work",
            formula:
              "$$W_{\\text{iso}} = nRT\\ln\\left(\\frac{V_2}{V_1}\\right), \\quad PV^\\gamma = \\text{const}, \\quad TV^{\\gamma-1} = \\text{const}, \\quad W_{\\text{adi}} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$$",
            description:
              "Adiabatic slope is $\\gamma$ times isothermal slope on a $P$-$V$ diagram ($|dP/dV|_{\\text{adi}} = \\gamma |dP/dV|_{\\text{iso}}$).",
            keyApplication: "Compressors, rapid gas expansion cooling, $P$-$V$ cycle area.",
          },
          {
            id: "p12_carnot_1",
            name: "Carnot Efficiency, Petrol/Diesel & Refrigerator COP",
            formula:
              "$$\\eta = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{T_2}{T_1}, \\quad \\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma-1}}, \\quad \\beta_{\\text{COP}} = \\frac{Q_2}{W} = \\frac{T_2}{T_1 - T_2} = \\frac{1 - \\eta}{\\eta}$$",
            description:
              "Maximum theoretical efficiency between hot source $T_1$ and cold sink $T_2$ (Kelvin); heat pump $\\text{COP}_{\\text{HP}} = \\beta_{\\text{ref}} + 1$.",
            keyApplication: "Heat engine efficiency limits, Otto compression ratio $r$.",
          },
          {
            id: "p12_ent_1",
            name: "Entropy Change & Clausius Inequality",
            formula:
              "$$\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}, \\quad \\Delta S_{\\text{iso}} = nR\\ln\\left(\\frac{V_2}{V_1}\\right), \\quad \\Delta S_{\\text{phase}} = \\frac{mL}{T}, \\quad \\Delta S_{\\text{univ}} \\ge 0$$",
            description:
              "Entropy remains constant in reversible adiabatic (isentropic) steps and always increases in irreversible spontaneous processes.",
            keyApplication: "Melting/vaporization entropy, arrow of thermodynamic time.",
          },
        ],
      },
      {
        unitName: "Unit 4: Waves, Pipes, Strings & Acoustics",
        chapterNames: [
          "Progressive & Stationary Waves",
          "Waves in Strings & Organ Pipes",
          "Beats, Acoustics & Doppler Effect",
        ],
        formulas: [
          {
            id: "p12_wave_1",
            name: "Progressive Wave, Laplace Sound Speed & Intensity",
            formula:
              "$$y = A\\sin(\\omega t - kx), \\quad v = f\\lambda = \\frac{\\omega}{k}, \\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}, \\quad I = 2\\pi^2 f^2 A^2 \\rho v$$",
            description:
              "Wave equation ($k = 2\\pi/\\lambda$), adiabatic Laplace correction for sound in gases ($v \\propto \\sqrt{T}$), and wave intensity ($I \\propto f^2 A^2$).",
            keyApplication: "Temperature/humidity effect on sound speed in air.",
          },
          {
            id: "p12_str_1",
            name: "Standing Waves in Stretched Strings & Organ Pipes",
            formula:
              "$$f_{\\text{string}} = \\frac{p}{2L}\\sqrt{\\frac{T}{\\mu}}, \\quad f_{\\text{open}} = \\frac{n v}{2(L + 2e)}\\;(n=1,2,3..), \\quad f_{\\text{closed}} = \\frac{(2n-1)v}{4(L + e)}$$",
            description:
              "Sonometer string harmonics (all harmonics); Open pipe has all harmonics while Closed pipe supports only odd harmonics; end correction $e \\approx 0.6r$ and resonance tube $v = 2f(l_2 - l_1)$.",
            keyApplication: "Sonometer tuning, resonance air column lab experiment.",
          },
          {
            id: "p12_acous_1",
            name: "Beats, Decibel Level, Sabine Reverberation & Doppler",
            formula:
              "$$f_{\\text{beat}} = |f_1 - f_2|, \\quad \\beta_{\\text{dB}} = 10\\log_{10}\\left(\\frac{I}{I_0}\\right), \\quad T_R = \\frac{0.165\\,V}{\\sum a_i S_i}, \\quad f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$$",
            description:
              "Threshold intensity $I_0 = 10^{-12}\\text{ W/m}^2$, auditorium reverberation time $T_R$, and acoustic Doppler frequency shift.",
            keyApplication: "Tuning forks (waxing/filing), concert hall acoustics, ambulance siren.",
          },
        ],
      },
      {
        unitName: "Unit 5: Wave Optics (Interference, Diffraction & Polarization)",
        chapterNames: [
          "Huygens' Principle & Interference (YDSE)",
          "Fraunhofer Diffraction & Grating",
          "Polarization, Malus & Brewster",
        ],
        formulas: [
          {
            id: "p12_interf_1",
            name: "Coherent Intensity & Young's Double Slit (YDSE)",
            formula:
              "$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 4I_0\\cos^2\\left(\\frac{\\phi}{2}\\right), \\quad \\beta = \\frac{\\lambda D}{d}, \\quad \\Delta x_{\\text{slab}} = \\frac{(\\mu - 1)t D}{d}$$",
            description:
              "Phase-path link $\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$; fringe visibility $V = \\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}$; thin glass slab shifts central fringe toward the slab.",
            keyApplication: "Wavelength determination, thin-film interference ($2\\mu t\\cos r = n\\lambda$).",
          },
          {
            id: "p12_diff_1",
            name: "Single-Slit Diffraction, Grating & Resolving Power",
            formula:
              "$$a\\sin\\theta = n\\lambda\\text{ (Minima)}, \\quad \\text{Central Width} = \\frac{2\\lambda D}{a}, \\quad (a+b)\\sin\\theta = n\\lambda, \\quad \\theta_{\\text{min}} = \\frac{1.22\\lambda}{D}$$",
            description:
              "Single-slit minima vs. diffraction grating principal maxima ($N = 1/(a+b)$ lines/m); Rayleigh resolution limit for circular apertures.",
            keyApplication: "Optical spectroscopy, telescope & microscope resolving limits.",
          },
          {
            id: "p12_pol_1",
            name: "Malus's Law & Brewster's Law",
            formula:
              "$$I = I_0\\cos^2\\theta, \\quad \\mu = \\tan i_p, \\quad i_p + r = 90^\\circ$$",
            description:
              "Transmitted polarized intensity ($I_0/2$ after first polarizer from unpolarized beam) and reflected light complete polarization at Brewster angle $i_p$.",
            keyApplication: "Polaroid sunglasses, LCD screens, optical stress analysis.",
          },
        ],
      },
      {
        unitName: "Unit 6: Current Electricity, DC Circuits & Thermoelectricity",
        chapterNames: [
          "Drift Velocity, Ohm's Law & Stretching",
          "Kirchhoff's Laws, Bridges & Potentiometer",
          "Joule Heating & Thermoelectricity (Seebeck)",
        ],
        formulas: [
          {
            id: "p12_curr_1",
            name: "Drift Velocity, Resistance, Temperature & Wire Stretching",
            formula:
              "$$I = neAv_d, \\quad R = \\frac{\\rho L}{A}, \\quad R_t = R_0(1 + \\alpha\\Delta t), \\quad R_{\\text{stretched}} = n^2 R_0\\;(L \\to nL) = n^4 R_0\\;(r \\to r/n)$$",
            description:
              "Microscopic current ($J = \\sigma E$), positive $\\alpha$ for metals vs. negative $\\alpha$ for semiconductors, and constant-volume wire drawing.",
            keyApplication: "Conductors, RTD thermometers, cable sizing.",
          },
          {
            id: "p12_dc_1",
            name: "Cells, Maximum Power, Wheatstone & Potentiometer",
            formula:
              "$$V = E - Ir, \\quad P_{\\max} = \\frac{E^2}{4r}\\;(R = r), \\quad \\frac{P}{Q} = \\frac{R}{S}, \\quad \\frac{E_1}{E_2} = \\frac{l_1}{l_2}, \\quad r = R\\left(\\frac{l_1}{l_2} - 1\\right)$$",
            description:
              "Terminal PD, Jacobi maximum power theorem, Wheatstone/Meter Bridge null balance, and Potentiometer zero-current EMF & internal resistance measurement.",
            keyApplication: "Kirchhoff loop analysis, galvanometer conversion (Shunt $S = \\frac{I_g G}{I - I_g}$, Multiplier $R = \\frac{V}{I_g} - G$).",
          },
          {
            id: "p12_thermo_1",
            name: "Joule Heating & Seebeck Thermoelectric Effect",
            formula:
              "$$H = I^2 Rt = \\frac{V^2}{R}t, \\quad E = \\alpha\\theta + \\frac{1}{2}\\beta\\theta^2, \\quad \\theta_n = -\\frac{\\alpha}{\\beta}, \\quad \\theta_i = 2\\theta_n - \\theta_c$$",
            description:
              "Parabolic thermo-EMF vs. hot-junction temperature $\\theta$ (cold at $\\theta_c = 0^\\circ\\text{C}$), neutral temperature $\\theta_n$ (max EMF), and inversion temperature $\\theta_i$.",
            keyApplication: "Thermocouple pyrometers, Peltier cooling, Thomson effect.",
          },
        ],
      },
      {
        unitName: "Unit 7: Magnetism, Geomagnetism, EMI, AC & EM Waves",
        chapterNames: [
          "Biot-Savart, Ampere's Law & Lorentz Force",
          "Earth's Magnetism, Hall Effect & Hysteresis",
          "Faraday-Lenz EMI & Inductance",
          "Alternating Current (LCR), Maxwell & EM Waves",
        ],
        formulas: [
          {
            id: "p12_mag_1",
            name: "Biot-Savart, Straight Wire, Coil & Solenoid Fields",
            formula:
              "$$B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}, \\quad B_{\\text{loop}} = \\frac{\\mu_0 I}{2R}, \\quad B_{\\text{sol}} = \\mu_0 nI, \\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$$",
            description:
              "Magnetic fields from straight conductor, circular loop center, long solenoid ($n = N/L$), and force per unit length defining the SI Ampere.",
            keyApplication: "Moving-coil galvanometers ($I = k\\theta / NAB$), Helmholtz coils.",
          },
          {
            id: "p12_lor_1",
            name: "Lorentz Force, Cyclotron & Hall Voltage",
            formula:
              "$$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}), \\quad r = \\frac{mv}{qB}, \\quad f_c = \\frac{qB}{2\\pi m}, \\quad V_H = \\frac{BI}{nqt}$$",
            description:
              "Circular cyclotron frequency independent of speed, helical pitch $v\\cos\\theta\\cdot T$, and Hall voltage identifying $p$-type vs. $n$-type charge carriers.",
            keyApplication: "Mass spectrometers, velocity selectors ($v = E/B$), Hall probes.",
          },
          {
            id: "p12_geo_1",
            name: "Earth's Magnetism & Curie-Weiss Magnetic Materials",
            formula:
              "$$B_H = B\\cos\\delta, \\quad B_V = B\\sin\\delta, \\quad \\tan\\delta = \\frac{B_V}{B_H}, \\quad \\mu_r = 1 + \\chi, \\quad \\chi = \\frac{C}{T}\\text{ (Curie)}$$",
            description:
              "Dip angle $\\delta$ ($0^\\circ$ equator, $90^\\circ$ poles), magnetic declination, diamagnetic ($\\chi < 0$), paramagnetic ($\\chi > 0$), and ferromagnetic hysteresis.",
            keyApplication: "Tangent galvanometer ($I \\propto \\tan\\theta$), transformer soft-iron cores.",
          },
          {
            id: "p12_emi_1",
            name: "Faraday's Law, Motional EMF, Inductance & Transformers",
            formula:
              "$$\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}, \\quad \\mathcal{E}_{\\text{mot}} = Blv, \\quad e = -L\\frac{dI}{dt}, \\quad U_B = \\frac{1}{2}LI^2, \\quad \\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$$",
            description:
              "Lenz's conservation sign, rotating rod EMF $\\frac{1}{2}B\\omega L^2$, solenoid self-inductance $L = \\mu_0 n^2 A l$, mutual inductance $M = k\\sqrt{L_1 L_2}$, and ideal transformer ratio.",
            keyApplication: "AC generators ($\\mathcal{E}_0 = NBA\\omega$), eddy-current brakes, grid transmission.",
          },
          {
            id: "p12_ac_1",
            name: "AC RMS Values, Series LCR Impedance, Resonance & Power",
            formula:
              "$$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad f_r = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\quad P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$$",
            description:
              "Reactances $X_L = 2\\pi f L$, $X_C = \\frac{1}{2\\pi f C}$; phase $\\tan\\phi = \\frac{X_L - X_C}{R}$; power factor $\\cos\\phi = R/Z$; wattless current $I_{\\text{rms}}\\sin\\phi$.",
            keyApplication: "Radio tuning circuits, bandwidth $\\Delta f = f_r/Q$, choke coils.",
          },
          {
            id: "p12_emw_1",
            name: "Maxwell's Displacement Current & Electromagnetic Waves",
            formula:
              "$$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}, \\quad c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad S = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\quad I_{\\text{avg}} = \\frac{1}{2}c\\varepsilon_0 E_0^2$$",
            description:
              "Modified Ampere-Maxwell law, transverse $E \\perp B \\perp c$ propagation, equal electric & magnetic energy densities, and radiation pressure ($I/c$ absorbed, $2I/c$ reflected).",
            keyApplication: "EM spectrum ordering, antennas, solar sails.",
          },
        ],
      },
      {
        unitName: "Unit 8: Modern Physics, X-Rays, Nuclear & Seismology",
        chapterNames: [
          "Cathode Rays, Millikan & Photoelectric Effect",
          "X-Rays, Bragg & Moseley's Law",
          "Bohr Atom & Radioactivity",
          "Recent Trends: Lasers, Nanotech & Seismology",
        ],
        formulas: [
          {
            id: "p12_pe_1",
            name: "Photoelectric Effect, de Broglie & Heisenberg Uncertainty",
            formula:
              "$$hf = \\Phi_0 + K_{\\max} = hf_0 + eV_s, \\quad \\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2meV}}, \\quad \\Delta x\\,\\Delta p \\ge \\frac{h}{4\\pi}$$",
            description:
              "Photon energy $E = \\frac{12400\\text{ eV}\\cdot\\text{\\AA}}{\\lambda(\\text{\\AA})}$; Millikan droplet $qE = mg$; electron de Broglie $\\lambda(\\text{\\AA}) \\approx 12.27/\\sqrt{V}$.",
            keyApplication: "Photocells, electron diffraction, STM quantum tunneling.",
          },
          {
            id: "p12_xray_1",
            name: "X-Ray Cutoff Wavelength, Bragg's Law & Moseley's Law",
            formula:
              "$$\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V}\\text{ \\AA}, \\quad 2d\\sin\\theta = n\\lambda, \\quad \\sqrt{f} = a(Z - b)$$",
            description:
              "Bremsstrahlung minimum cutoff depends only on accelerating voltage $V$; Bragg crystal diffraction; Moseley atomic-number $Z$ identification.",
            keyApplication: "Medical radiography, crystallography, elemental X-ray spectroscopy.",
          },
          {
            id: "p12_bohr_1",
            name: "Bohr Hydrogen Atom, Spectral Series & Radioactivity",
            formula:
              "$$r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}, \\quad \\frac{1}{\\lambda} = R_H Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad N = N_0 e^{-\\lambda t}, \\quad T_{1/2} = \\frac{0.693}{\\lambda}$$",
            description:
              "Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Visible), Paschen ($n_1=3$, IR); Activity $A = \\lambda N$ (Bq, Ci), mean life $\\tau = 1/\\lambda = 1.44\\,T_{1/2}$, $N = N_0(1/2)^{t/T_{1/2}}$.",
            keyApplication: "Hydrogen spectroscopy, Carbon-14 dating, nuclear Q-value.",
          },
          {
            id: "p12_seis_1",
            name: "Seismology Epicenter Distance & Laser Coherence",
            formula:
              "$$d_{\\text{epicenter}} \\approx \\Delta t_{S-P} \\left(\\frac{v_P v_S}{v_P - v_S}\\right), \\quad \\text{Population Inversion: } N_2 > N_1$$",
            description:
              "Earthquake P-waves (longitudinal, faster) vs. S-waves (transverse, stopped by liquid outer core); stimulated emission LASER conditions.",
            keyApplication: "Nepal earthquake epicenter triangulation, optical holography & fiber lasers.",
          },
        ],
      },
      {
        unitName: "Unit 9: Semiconductors, Digital Logic & Communications",
        chapterNames: [
          "Energy Bands, Diodes & Rectifiers",
          "BJT Transistors & Amplifiers",
          "Boolean Algebra & Logic Gates",
          "Modulation, Optical Fiber & Satellites",
        ],
        formulas: [
          {
            id: "p12_semi_1",
            name: "Mass Action Law, Conductivity & Rectifiers",
            formula:
              "$$n_e n_h = n_i^2, \\quad \\sigma = e(n_e\\mu_e + n_h\\mu_h), \\quad I = I_0\\left(e^{eV/\\eta k_B T} - 1\\right), \\quad \\eta_{\\text{HW}} = 40.6\\%, \\quad \\eta_{\\text{FW}} = 81.2\\%$$",
            description:
              "Si barrier $\\approx 0.7\\text{ V}$, Ge $\\approx 0.3\\text{ V}$; Zener diode voltage regulation in reverse breakdown; full-wave ripple frequency $2f$.",
            keyApplication: "DC power supplies, LED/solar cells, voltage regulators.",
          },
          {
            id: "p12_bjt_1",
            name: "BJT Currents, Current Gains & CE Amplifier",
            formula:
              "$$I_E = I_B + I_C, \\quad \\alpha = \\frac{I_C}{I_E}, \\quad \\beta = \\frac{I_C}{I_B} = \\frac{\\alpha}{1 - \\alpha}, \\quad A_v = -\\beta\\frac{R_L}{R_{\\text{in}}}$$",
            description:
              "Common-emitter (CE) configuration provides $180^\\circ$ phase inversion and high voltage/power gain ($A_p = \\beta A_v$).",
            keyApplication: "Audio/RF signal amplification, digital switching.",
          },
          {
            id: "p12_logic_1",
            name: "Boolean Identities & De Morgan's Theorems",
            formula:
              "$$\\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\quad \\overline{A\\cdot B} = \\overline{A} + \\overline{B}, \\quad A \\oplus B = A\\overline{B} + \\overline{A}B$$",
            description:
              "Universal gates NAND and NOR can synthesize NOT, AND, OR, and XOR; fundamental identities $A + \\overline{A} = 1$, $A + AB = A$.",
            keyApplication: "Combinational digital logic, half/full adders, microcontrollers.",
          },
          {
            id: "p12_comm_1",
            name: "AM/FM Modulation, Line-of-Sight & Optical Fiber",
            formula:
              "$$m_a = \\frac{A_m}{A_c}, \\quad \\text{BW}_{\\text{AM}} = 2f_m, \\quad P_t = P_c\\left(1 + \\frac{m_a^2}{2}\\right), \\quad d_{\\text{LOS}} = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}, \\quad \\text{NA} = \\sqrt{\\mu_1^2 - \\mu_2^2}$$",
            description:
              "Modulation index ($m_a \\le 1$ avoids overmodulation distortion), antenna height horizon range, and optical fiber numerical aperture $\\text{NA} = \\sin\\theta_a$.",
            keyApplication: "Radio broadcasting, microwave towers, FTTH optical broadband.",
          },
        ],
      },
    ],
  },

  // ==========================================
  // MATHEMATICS GRADE 11
  // ==========================================
  Mathematics_11: {
    subject: "Mathematics",
    grade: 11,
    title: "Grade 11 Mathematics Formula Cheatsheet",
    description:
      "Trigonometric identities, coordinates, calculus foundations, and algebra theorems for NEB Grade 11.",
    units: [
      {
        unitName: "Trigonometry & Identities",
        chapterNames: [
          "Compound Angles",
          "Multiple & Submultiple Angles",
          "Transformation of Formulas",
          "Trigonometric Equations",
        ],
        formulas: [
          {
            id: "m11_trig_1",
            name: "Compound & Multiple Angle Formulas",
            formula:
              "$$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\quad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B, \\quad \\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$$",
            description:
              "Core addition and subtraction theorems for trigonometric functions.",
            keyApplication:
              "Expansion and evaluation of non-standard angle ratios.",
          },
          {
            id: "m11_trig_2",
            name: "Double Angle & Half Angle Forms",
            formula:
              "$$\\sin 2A = 2\\sin A\\cos A = \\frac{2\\tan A}{1 + \\tan^2 A}, \\quad \\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A = \\frac{1 - \\tan^2 A}{1 + \\tan^2 A}$$",
            description:
              "Double angle identities in terms of sine, cosine, and tangent.",
            keyApplication:
              "Calculus integration substitutions and simplification.",
          },
          {
            id: "m11_trig_3",
            name: "Product-to-Sum Transformations",
            formula:
              "$$2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B), \\quad 2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B), \\quad 2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B)$$",
            description:
              "Converts products of sinusoidal functions into sums and differences.",
            keyApplication:
              "Integrating products of sine and cosine in calculus.",
          },
        ],
      },
      {
        unitName: "Coordinate Geometry & Lines",
        chapterNames: ["Straight Lines", "Pair of Straight Lines", "Circle"],
        formulas: [
          {
            id: "m11_lines_1",
            name: "Straight Lines & Distance Formulas",
            formula:
              "$$d = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}}, \\quad \\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|, \\quad m_1 m_2 = -1 \\text{ (Perpendicular)}$$",
            description:
              "Perpendicular distance from $(x_1, y_1)$ to $ax+by+c=0$ and angle $\\theta$ between two lines.",
            keyApplication:
              "Analytical geometry proofs and coordinate transformations.",
          },
          {
            id: "m11_circle_1",
            name: "General Equation of Circle",
            formula:
              "$$x^2 + y^2 + 2gx + 2fy + c = 0 \\implies \\text{Centre} = (-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}$$",
            description:
              "Standard Cartesian circle equation with centre and radius condition $g^2+f^2 \\ge c$.",
            keyApplication:
              "Tangents, normals, and intersections with secants.",
          },
        ],
      },
      {
        unitName: "Differential & Integral Calculus",
        chapterNames: [
          "Limits and Continuity",
          "Derivatives",
          "Indefinite Integrals",
        ],
        formulas: [
          {
            id: "m11_calc_diff",
            name: "Fundamental Derivative Rules",
            formula:
              "$$\\frac{d}{dx}(x^n) = n x^{n-1}, \\quad \\frac{d}{dx}(uv) = u'v + uv', \\quad \\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{u'v - uv'}{v^2}, \\quad \\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$$",
            description:
              "Power rule, product rule, quotient rule, and chain rule for differentiable functions.",
            keyApplication:
              "Instantaneous rate of change, tangents, optimization.",
          },
          {
            id: "m11_calc_int",
            name: "Standard Indefinite Integrals",
            formula:
              "$$\\int x^n dx = \\frac{x^{n+1}}{n+1} + C, \\quad \\int \\frac{1}{x}dx = \\ln|x| + C, \\quad \\int e^{kx}dx = \\frac{e^{kx}}{k} + C, \\quad \\int \\sin x dx = -\\cos x + C, \\quad \\int \\sec^2 x dx = \\tan x + C$$",
            description:
              "Elementary anti-derivatives and basic integration forms.",
            keyApplication: "Area summation, velocity-displacement conversion.",
          },
        ],
      },
      {
        unitName: "Algebra & Series",
        chapterNames: [
          "Sequence and Series",
          "Quadratic Equations",
          "Complex Numbers",
          "Binomial Theorem",
        ],
        formulas: [
          {
            id: "m11_alg_1",
            name: "Arithmetic & Geometric Progressions",
            formula:
              "$$S_n^{(AP)} = \\frac{n}{2}[2a + (n-1)d], \\quad S_n^{(GP)} = \\frac{a(r^n - 1)}{r - 1}, \\quad S_\\infty^{(GP)} = \\frac{a}{1 - r} \\; (|r| < 1)$$",
            description:
              "Sum of $n$ terms in AP and GP, and infinite sum of convergent geometric series.",
            keyApplication: "Compounding finance, series summation, limits.",
          },
          {
            id: "m11_alg_2",
            name: "Binomial Expansion & General Term",
            formula:
              "$$(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r, \\quad T_{r+1} = \\binom{n}{r} a^{n-r} b^r, \\quad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$",
            description:
              "Expansion of positive integer powers and formula for the $(r+1)$-th term.",
            keyApplication:
              "Coefficient extraction, term independent of $x$, approximations.",
          },
        ],
      },
    ],
  },

  // ==========================================
  // MATHEMATICS GRADE 12
  // ==========================================
  Mathematics_12: {
    subject: "Mathematics",
    grade: 12,
    title: "Grade 12 Mathematics Formula Cheatsheet",
    description:
      "Integral calculus techniques, differential equations, 3D vectors, and probability for NEB Grade 12.",
    units: [
      {
        unitName: "Advanced Calculus & Integrals",
        chapterNames: [
          "Methods of Integration",
          "Definite Integrals",
          "Differential Equations",
        ],
        formulas: [
          {
            id: "m12_int_parts",
            name: "Integration by Parts (ILATE Rule)",
            formula:
              "$$\\int u v \\, dx = u \\int v\\, dx - \\int \\left(u' \\int v\\, dx\\right) dx, \\quad \\int e^x [f(x) + f'(x)]\\, dx = e^x f(x) + C$$",
            description:
              "Standard product integration choosing $u$ by Inverse, Logarithmic, Algebraic, Trigonometric, Exponential priority.",
            keyApplication: "Solving products of mixed function families.",
          },
          {
            id: "m12_int_standard",
            name: "Standard Special Integrals",
            formula:
              "$$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln|x + \\sqrt{x^2 \\pm a^2}| + C$$",
            description:
              "Inverse trigonometric and logarithmic anti-derivatives.",
            keyApplication:
              "Rational algebraic and quadratic radical integrations.",
          },
          {
            id: "m12_diff_eq",
            name: "First Order Linear Differential Equation",
            formula:
              "$$\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{I.F.} = e^{\\int P(x)dx}, \\quad y \\cdot (\\text{I.F.}) = \\int Q(x) \\cdot (\\text{I.F.}) \\, dx + C$$",
            description:
              "Integrating Factor (I.F.) method for solving non-homogeneous linear first-order differential equations.",
            keyApplication:
              "Population growth models, radioactive decay, Newton cooling law.",
          },
        ],
      },
      {
        unitName: "Vectors & 3D Geometry",
        chapterNames: [
          "Vectors in 3D",
          "Three Dimensional Coordinates",
          "The Plane",
        ],
        formulas: [
          {
            id: "m12_vec_1",
            name: "Dot & Cross Products in Components",
            formula:
              "$$\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3, \\quad \\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\quad \\text{Area}_{\\Delta} = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$$",
            description:
              "Scalar product for angles ($\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$) and vector product for normal directions and areas.",
            keyApplication:
              "Work done, torque, normal vector to planes, area of parallelograms.",
          },
          {
            id: "m12_plane_1",
            name: "Line & Plane Equations in 3D",
            formula:
              "$$\\text{Line: } \\frac{x - x_1}{l} = \\frac{y - y_1}{m} = \\frac{z - z_1}{n}, \\quad \\text{Plane: } a(x-x_1) + b(y-y_1) + c(z-z_1) = 0, \\quad d = \\frac{|a x_0 + b y_0 + c z_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$$",
            description:
              "Symmetric form of 3D line, Cartesian plane equation with normal $(a, b, c)$, and perpendicular point-to-plane distance.",
            keyApplication:
              "3D spatial geometry, intersection of rays and surfaces.",
          },
        ],
      },
      {
        unitName: "Probability & Statistics",
        chapterNames: ["Probability", "Binomial Distribution"],
        formulas: [
          {
            id: "m12_prob_1",
            name: "Conditional Probability & Bayes' Theorem",
            formula:
              "$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum_{k=1}^n P(E_k)P(A|E_k)}$$",
            description:
              "Updating probability priors based on observed evidence $A$ across mutually exclusive partitions $E_i$.",
            keyApplication:
              "Medical diagnostics, false positive analysis, decision trees.",
          },
          {
            id: "m12_binom_1",
            name: "Binomial Distribution Parameters",
            formula:
              "$$P(X = r) = \\binom{n}{r} p^r q^{n-r}, \\quad \\text{Mean } \\mu = n p, \\quad \\text{Variance } \\sigma^2 = n p q \\; (q = 1 - p)$$",
            description:
              "Probability mass function for $r$ successes in $n$ independent Bernoulli trials.",
            keyApplication:
              "Quality control, coin-toss modeling, reliability engineering.",
          },
        ],
      },
    ],
  },

  // ==========================================
  // CHEMISTRY GRADE 11 & 12
  // ==========================================
  Chemistry_11: {
    subject: "Chemistry",
    grade: 11,
    title: "Grade 11 Chemistry Formula Cheatsheet",
    description:
      "Stoichiometry, atomic quantum numbers, gas laws, bonding, thermodynamics, chemical equilibrium, and nuclear chemistry for NEB Grade 11.",
    units: [
      {
        unitName: "Stoichiometry, Mole Concept & Redox",
        chapterNames: [
          "Foundation & Chemical Calculations",
          "Stoichiometry",
          "Oxidation and Reduction",
        ],
        formulas: [
          {
            id: "c11_mole_1",
            name: "Mole Concept, Vapor Density & Concentrations",
            formula:
              "$$n = \\frac{w}{M} = \\frac{V(\\text{STP})}{22.4\\text{ L}} = \\frac{N}{6.022 \\times 10^{23}}, \\quad M_{\\text{mol}} = 2 \\times \\text{V.D.}, \\quad N = M \\times \\text{n-factor}$$",
            description:
              "Standard molar conversions, molarity $M$, molality $m = \\frac{1000 w_2}{M_2 w_1}$, and equivalence relation $N_1 V_1 = N_2 V_2$.",
            keyApplication:
              "Limiting reagent yield calculations, acid-base and redox titrations.",
          },
          {
            id: "c11_redox_1",
            name: "Equivalent Weight & H₂O₂ Volume Strength",
            formula:
              "$$E = \\frac{M}{\\text{n-factor}}, \\quad N_{\\text{H}_2\\text{O}_2} = \\frac{\\text{Volume Strength}}{5.6}, \\quad M_{\\text{H}_2\\text{O}_2} = \\frac{\\text{Volume Strength}}{11.2}$$",
            description:
              "For $\\text{KMnO}_4$: $n=5$ ($M/5$) in acidic, $n=3$ ($M/3$) in neutral, $n=1$ ($M$) in strong base; $10\\text{-vol H}_2\\text{O}_2 \\approx 3.035\\%\\text{ w/v}$.",
            keyApplication:
              "Permanganometry assays and commercial peroxide titration.",
          },
        ],
      },
      {
        unitName: "Atomic Structure & States of Matter",
        chapterNames: [
          "Atomic Structure",
          "States of Matter",
          "Chemical Bonding and Shapes of Molecules",
        ],
        formulas: [
          {
            id: "c11_atom_1",
            name: "Bohr Model, Rydberg Spectrum & de Broglie",
            formula:
              "$$r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}, \\quad \\frac{1}{\\lambda} = R_H Z^2\\left(\\frac{1}{n_1^2}-\\frac{1}{n_2^2}\\right), \\quad \\lambda = \\frac{h}{mv}$$",
            description:
              "Bohr radii, energy levels, hydrogen spectral lines (Lyman UV, Balmer visible), de Broglie wavelength, and Heisenberg $\\Delta x\\cdot \\Delta p \\ge \\frac{h}{4\\pi}$.",
            keyApplication:
              "Ionization energy of H-like ions, orbital nodes $(n-l-1)$ and spin-only $\\mu = \\sqrt{n(n+2)}\\text{ BM}$.",
          },
          {
            id: "c11_gas_1",
            name: "Ideal Gas, van der Waals & Molecular Speeds",
            formula:
              "$$PV = nRT, \\quad \\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT, \\quad \\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$$",
            description:
              "Real gas attraction ($a$) and volume ($b$) constants, Graham effusion law, and speed ratio $v_{\\text{mp}}:v_{\\text{avg}}:v_{\\text{rms}} = \\sqrt{2}:\\sqrt{8/\\pi}:\\sqrt{3}$.",
            keyApplication:
              "Gas stoichiometry, liquefaction ($T_c = \\frac{8a}{27Rb}$), molar mass via effusion.",
          },
          {
            id: "c11_bond_1",
            name: "Hybridization, Bond Order & Dipole Moment",
            formula:
              "$$H = \\frac{1}{2}(V + M - C + A), \\quad \\text{BO} = \\frac{1}{2}(N_b - N_a), \\quad \\mu = q \\times d$$",
            description:
              "Steric number $H$ predicts VSEPR geometry ($2\\to sp, 3\\to sp^2, 4\\to sp^3, 5\\to sp^3d, 6\\to sp^3d^2$) and MOT bond order predicts bond strength and paramagnetism.",
            keyApplication:
              "Geometry of $\\text{XeF}_4, \\text{ClF}_3, \\text{SF}_4$, and paramagnetic $\\text{O}_2$ / $\\text{B}_2$.",
          },
        ],
      },
      {
        unitName: "Chemical Equilibrium & Nuclear Chemistry",
        chapterNames: [
          "Chemical Equilibrium",
          "Nuclear Chemistry",
          "Applied Chemistry",
        ],
        formulas: [
          {
            id: "c11_eq_1",
            name: "Equilibrium Constants & Dissociation",
            formula:
              "$$K_p = K_c(RT)^{\\Delta n_g}, \\quad \\Delta G^\\circ = -RT\\ln K, \\quad \\alpha = \\frac{D - d}{(n - 1)d}$$",
            description:
              "Partial pressure vs. molar equilibrium constants, standard free energy, and degree of dissociation $\\alpha$ from theoretical ($D$) and observed ($d$) vapor densities.",
            keyApplication:
              "Haber ammonia and Contact $\\text{SO}_3$ Le Chatelier yield shifts.",
          },
          {
            id: "c11_nuc_1",
            name: "Nuclear Decay, Half-Life & Binding Energy",
            formula:
              "$$N = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{0.693}{\\lambda}, \\quad R = R_0 A^{1/3}, \\quad \\Delta E = \\Delta m\\,(\\text{amu}) \\times 931.5\\text{ MeV}$$",
            description:
              "First-order radioactive decay, Soddy-Fajans group shifts ($\\alpha: Z-2, A-4$; $\\beta^-: Z+1$), and ${}^{14}\\text{C}$ dating ($t_{1/2} = 5730\\text{ yr}$).",
            keyApplication:
              "Archaeological radiocarbon dating and nuclear mass defect calculations.",
          },
        ],
      },
    ],
  },

  Chemistry_12: {
    subject: "Chemistry",
    grade: 12,
    title: "Grade 12 Chemistry Formula Cheatsheet",
    description:
      "Volumetric analysis, ionic equilibrium, thermodynamics, electrochemistry, solid state, kinetics, surface chemistry, and organic syntheses for NEB Grade 12.",
    units: [
      {
        unitName: "Volumetric Analysis, Solutions & Solid State",
        chapterNames: [
          "Volumetric Analysis",
          "Solutions",
          "Solid State",
        ],
        formulas: [
          {
            id: "c12_vol_1",
            name: "Volumetric Conversions & Double Indicator",
            formula:
              "$$N_1 V_1 = N_2 V_2, \\quad M = \\frac{10 \\times d \\times \\%w/w}{M_{\\text{mol}}}, \\quad \\text{Hardness (ppm)} = \\frac{m_{\\text{CaCO}_3\\text{ eq}}}{V(\\text{L})}$$",
            description:
              "Titration normality balance, acid-bottle molarity formula, and $\\text{NaOH}+\\text{Na}_2\\text{CO}_3$ phenolphthalein/methyl orange volume split.",
            keyApplication:
              "NEB practical titrations (oxalic acid vs. $\\text{KMnO}_4$, iodometry of $\\text{Cu}^{2+}$).",
          },
          {
            id: "c12_collig_1",
            name: "Raoult Law, Colligative Properties & van't Hoff",
            formula:
              "$$\\frac{P^\\circ - P_s}{P^\\circ} = i X_B, \\quad \\Delta T_b = i K_b m, \\quad \\Delta T_f = i K_f m, \\quad \\pi = i C R T$$",
            description:
              "Relative vapor pressure lowering, ebullioscopy, cryoscopy, osmotic pressure, and dissociation factor $\\alpha = \\frac{i - 1}{n - 1}$.",
            keyApplication: "Molar mass of electrolytes and reverse osmosis desalination.",
          },
          {
            id: "c12_solid_1",
            name: "Unit Cell Density & Bragg Diffraction",
            formula:
              "$$\\rho = \\frac{Z \\times M}{a^3 \\times N_A}, \\quad n\\lambda = 2d\\sin\\theta, \\quad r_{\\text{FCC}} = \\frac{a}{2\\sqrt{2}}, \\quad r_{\\text{BCC}} = \\frac{\\sqrt{3}a}{4}$$",
            description:
              "Atoms per unit cell ($Z$: SC=1, BCC=2, FCC=4), packing efficiencies (52.4%, 68%, 74%), and X-ray interplanar spacing.",
            keyApplication:
              "Ionic crystal density ($1\\text{ pm} = 10^{-10}\\text{ cm}$) and defect analysis.",
          },
        ],
      },
      {
        unitName: "Thermodynamics, Ionic Equilibrium & Surface Chemistry",
        chapterNames: [
          "Chemical Thermodynamics",
          "Ionic Equilibrium",
          "Surface Chemistry",
        ],
        formulas: [
          {
            id: "c12_therm_1",
            name: "First Law, Enthalpy & Gibbs Free Energy",
            formula:
              "$$\\Delta U = q + w, \\quad \\Delta H = \\Delta U + \\Delta n_g RT, \\quad \\Delta G = \\Delta H - T\\Delta S, \\quad \\Delta G^\\circ = -2.303 RT\\log K$$",
            description:
              "Spontaneity criterion ($\\Delta G < 0$), Hess's law summation, and Kirchhoff temperature variation $\\Delta H_2 - \\Delta H_1 = \\Delta C_p(T_2 - T_1)$.",
            keyApplication:
              "Born-Haber lattice cycles and spontaneity regimes across temperatures.",
          },
          {
            id: "c12_ionic_1",
            name: "pH, Ostwald Dilution, Buffers & Solubility Product",
            formula:
              "$$K_a = \\frac{C\\alpha^2}{1-\\alpha}, \\quad \\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\quad K_{\\text{sp}}(A_x B_y) = x^x y^y s^{x+y}$$",
            description:
              "Henderson-Hasselbalch buffer equation, salt hydrolysis ($\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$), and selective precipitation ($Q_{\\text{sp}} > K_{\\text{sp}}$).",
            keyApplication:
              "Common-ion suppression in Group II/III qualitative salt analysis.",
          },
          {
            id: "c12_surf_1",
            name: "Freundlich Adsorption Isotherm",
            formula:
              "$$\\frac{x}{m} = k\\, P^{1/n} \\implies \\log\\left(\\frac{x}{m}\\right) = \\log k + \\frac{1}{n}\\log P \\quad (0 \\le \\tfrac{1}{n} \\le 1)$$",
            description:
              "Empirical adsorption isotherm pairing with Hardy-Schulze coagulation power ($\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^+$) and Gold Number.",
            keyApplication:
              "Charcoal gas adsorption, alum water purification, delta coagulation.",
          },
        ],
      },
      {
        unitName: "Electrochemistry & Chemical Kinetics",
        chapterNames: ["Electrochemistry", "Chemical Kinetics"],
        formulas: [
          {
            id: "c12_nernst_1",
            name: "Nernst Equation, Faraday Laws & Kohlrausch",
            formula:
              "$$E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q, \\quad \\Delta G^\\circ = -nFE^\\circ, \\quad w = \\frac{E_{\\text{eq}} I t}{96500}, \\quad \\Lambda_m = \\frac{1000\\kappa}{M}$$",
            description:
              "Galvanic cell potential at $298\\text{ K}$, Faraday electrolysis mass deposition, and Kohlrausch limiting molar conductivity $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$.",
            keyApplication:
              "Electrode EMF prediction, electroplating, fuel cells, and rusting prevention.",
          },
          {
            id: "c12_kin_1",
            name: "Rate Laws, Half-Life & Arrhenius Equation",
            formula:
              "$$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}, \\quad t_{1/2}^{(1)} = \\frac{0.693}{k}, \\quad t_{1/2}^{(n)} \\propto [A]_0^{1-n}, \\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$$",
            description:
              "Zero-order ($t_{1/2} = [A]_0/2k$), first-order ($t_{99.9\\%} \\approx 10\\, t_{1/2}$), and Arrhenius activation energy determination.",
            keyApplication:
              "Reaction order kinetics, catalyst lowering $E_a$, drug shelf-life.",
          },
        ],
      },
      {
        unitName: "Organic Conversions, Coordination & Polymers",
        chapterNames: [
          "Coordination Chemistry",
          "Haloalkanes and Haloarenes",
          "Alcohols, Phenols and Ethers",
          "Aldehydes and Ketones",
          "Carboxylic Acids",
          "Amines",
          "Polymers",
        ],
        formulas: [
          {
            id: "c12_coord_1",
            name: "CFSE & Spin-Only Magnetic Moment",
            formula:
              "$$\\mu = \\sqrt{n(n+2)}\\text{ BM}, \\quad \\text{CFSE} = (-0.4\\, t_{2g} + 0.6\\, e_g)\\Delta_o + mP, \\quad \\Delta_t \\approx \\frac{4}{9}\\Delta_o$$",
            description:
              "Crystal field splitting in octahedral vs. tetrahedral complexes and spectrochemical ligand ordering ($\\text{CO} > \\text{CN}^- > \\text{NH}_3 > \\text{H}_2\\text{O} > \\text{F}^- > \\text{I}^-$).",
            keyApplication:
              "High-spin vs. low-spin geometry and magnetic moment of $3d$ ions.",
          },
          {
            id: "c12_org_1",
            name: "Essential NEB Named Organic Reactions",
            formula:
              "$$\\text{Aldol: } 2\\text{RCH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\alpha,\\beta\\text{-enal} \\qquad \\text{Cannizzaro: } 2\\text{HCHO} \\xrightarrow{\\text{50\\% NaOH}} \\text{CH}_3\\text{OH} + \\text{HCOONa}$$ $$\\text{Hofmann: } R\\text{CONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\to R\\text{NH}_2 \\qquad \\text{Sandmeyer: } \\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCl/HCl}} \\text{ArCl}$$",
            description:
              "Core step-up/step-down reactions alongside Wurtz, Kolbe, Reimer-Tiemann, HVZ, Carbylamine, and Diazonium coupling (0–5°C).",
            keyApplication:
              "5M & 8M organic conversion roadmaps and functional identification tests.",
          },
        ],
      },
    ],
  },

  // ==========================================
  // ACCOUNTING GRADE 11 & 12
  // ==========================================
  Accounting_11: {
    subject: "Accounting",
    grade: 11,
    title: "Grade 11 Accounting Formula Cheatsheet",
    description:
      "Fundamental accounting equations, ledger balances, trial balance, and financial statement formulas.",
    units: [
      {
        unitName: "Accounting Equation & Financial Statements",
        chapterNames: [
          "Introduction to Accounting",
          "Accounting Equation",
          "Financial Statements",
        ],
        formulas: [
          {
            id: "acc11_eq_1",
            name: "Fundamental Accounting Equation",
            formula:
              "$$\\text{Assets} = \\text{Liabilities} + \\text{Capital (Owner's Equity)}$$",
            description:
              "The foundation of the double-entry bookkeeping system: every transaction keeps this equation in balance.",
            keyApplication:
              "Balance sheet reconciliation and transaction analysis.",
          },
          {
            id: "acc11_stmt_1",
            name: "Trading & Profit/Loss Statement Formulas",
            formula:
              "$$\\text{COGS} = \\text{Opening Stock} + \\text{Net Purchases} + \\text{Direct Expenses} - \\text{Closing Stock}$$ $$\\text{Gross Profit} = \\text{Net Sales} - \\text{COGS}$$ $$\\text{Net Profit} = \\text{Gross Profit} + \\text{Indirect Incomes} - \\text{Indirect Expenses}$$",
            description:
              "Standard derivation of trading results and operational net earnings.",
            keyApplication:
              "Preparation of final accounts and income statements.",
          },
          {
            id: "acc11_depr_1",
            name: "Straight-Line & Diminishing Depreciation",
            formula:
              "$$\\text{Annual Depreciation (SLM)} = \\frac{\\text{Cost of Asset} - \\text{Scrap Value}}{\\text{Estimated Useful Life in Years}}$$ $$\\text{Depreciation (WDV)} = \\text{Book Value at Start of Year} \\times \\text{Rate \\%}$$",
            description:
              "Fixed installment method vs. reducing balance / written-down value method.",
            keyApplication:
              "Asset depreciation schedules, machinery disposal accounts.",
          },
        ],
      },
    ],
  },

  Accounting_12: {
    subject: "Accounting",
    grade: 12,
    title: "Grade 12 Accounting Formula Cheatsheet",
    description:
      "Ratio analysis, cash flow statement metrics, share capital allotment and cost accounting equations.",
    units: [
      {
        unitName: "Ratio Analysis & Financial Diagnostics",
        chapterNames: ["Financial Statement Analysis", "Ratio Analysis"],
        formulas: [
          {
            id: "acc12_ratio_liq",
            name: "Liquidity Ratios",
            formula:
              "$$\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}} \\; (\\text{Standard } 2:1)$$ $$\\text{Quick / Liquid Ratio} = \\frac{\\text{Liquid Assets}}{\\text{Current Liabilities}} \\; (\\text{Standard } 1:1)$$ $$\\text{Liquid Assets} = \\text{Current Assets} - \\text{Closing Stock} - \\text{Prepaid Expenses}$$",
            description:
              "Measures a firm's short-term solvency and ability to honor immediate debt obligations.",
            keyApplication: "Working capital management and liquidity audits.",
          },
          {
            id: "acc12_ratio_prof",
            name: "Profitability & Turnover Ratios",
            formula:
              "$$\\text{Gross Profit Ratio} = \\frac{\\text{Gross Profit}}{\\text{Net Revenue / Sales}} \\times 100\\%$$ $$\\text{Net Profit Ratio} = \\frac{\\text{Net Profit after Tax}}{\\text{Net Sales}} \\times 100\\%$$ $$\\text{Inventory Turnover} = \\frac{\\text{Cost of Goods Sold}}{\\text{Average Inventory}} \\text{ (Times)}$$",
            description:
              "Operating efficiency metrics comparing bottom-line margins and inventory velocity.",
            keyApplication: "Comparative company performance benchmarks.",
          },
          {
            id: "acc12_ratio_solv",
            name: "Solvency & Capital Structure Ratios",
            formula:
              "$$\\text{Debt-to-Equity Ratio} = \\frac{\\text{Total Long-Term Debt}}{\\text{Shareholders' Equity / Net Worth}}$$ $$\\text{Proprietary Ratio} = \\frac{\\text{Shareholders' Funds}}{\\text{Total Assets}} \\times 100\\%$$",
            description:
              "Assesses financial leverage, risk exposure, and long-term solvency cushion for creditors.",
            keyApplication: "Credit appraisal, corporate bond issuance.",
          },
        ],
      },
      {
        unitName: "Share Capital & Cost Accounting",
        chapterNames: [
          "Accounting for Shares and Debentures",
          "Cash Flow Statement",
          "Cost Accounting",
        ],
        formulas: [
          {
            id: "acc12_cfs_1",
            name: "Cash Flow Statement Formula (NAS 07 / IAS 7)",
            formula:
              "$$\\text{Net Cash Flow} = \\text{Cash Flow from Operating (CFO)} + \\text{Cash Flow from Investing (CFI)} + \\text{Cash Flow from Financing (CFF)}$$",
            description:
              "Reconciles opening cash and cash equivalents to closing balance via operational, capital expenditure, and debt/equity activities.",
            keyApplication:
              "Mandatory NEB final examination 8-mark problem solving.",
          },
          {
            id: "acc12_shares_1",
            name: "Pro-Rata Allotment & Share Forfeiture",
            formula:
              "$$\\text{Allotment Ratio} = \\frac{\\text{Shares Offered}}{\\text{Shares Applied}}, \\quad \\text{Excess Application Money} = (\\text{Applied} - \\text{Allotted}) \\times \\text{Application Rate}$$ $$\\text{Max Discount on Re-issue} \\le \\text{Amount Forfeited per Share}$$",
            description:
              "Calculation of surplus advance money transferred to allotment and legal maximum re-issue discount.",
            keyApplication:
              "Corporate share allotment accounts and journal entries.",
          },
        ],
      },
    ],
  },
};

/**
 * Retrieves the formula sheet for a subject and grade.
 */
export function getFormulaSheet(
  subject: string,
  grade: number,
): SubjectFormulaSheet | null {
  const key = `${subject}_${grade}`;
  return formulaSheets[key] || null;
}

/**
 * Checks if a subject has an available formula sheet.
 */
export function hasFormulaSheet(subject: string, grade: number): boolean {
  return Boolean(getFormulaSheet(subject, grade));
}
