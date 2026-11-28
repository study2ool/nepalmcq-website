export interface MarkingSchemeStep {
  component: string;
  marks: number;
}

export interface SubjectiveQuestion {
  id: string;
  group: "B" | "C"; // B = Short Answer (5 Marks), C = Long Answer (8 Marks)
  marks: number;
  question: string;
  subparts?: string[];
  chapterName: string;
  unitName: string;
  examSource?: string; // e.g. 'NEB 2080 Board Model', 'NEB 2079 Past Paper'
  markingScheme: MarkingSchemeStep[];
  modelSolutionOutline: string[];
}

export interface SubjectSubjectiveBank {
  subject: string;
  grade: 11 | 12;
  questions: SubjectiveQuestion[];
}

export const subjectiveQuestionBanks: Record<string, SubjectSubjectiveBank> = {
  // ==========================================
  // PHYSICS GRADE 11
  // ==========================================
  Physics_11: {
    subject: "Physics",
    grade: 11,
    questions: [
      {
        id: "p11_sub_1",
        group: "C",
        marks: 8,
        unitName: "Mechanics",
        chapterName: "Kinematics",
        examSource: "NEB 2080 Model Question",
        question:
          "Derive the trajectory equation of a projectile projected with velocity $u$ at an angle $\\theta$ with horizontal, and calculate the maximum height and horizontal range.",
        subparts: [
          "(a) Show that the path of a projectile is parabolic. [3 Marks]",
          "(b) Derive expressions for time of flight $T$ and maximum height $H$. [2 Marks]",
          "(c) A ball is thrown with $20\\text{ m/s}$ at $30^\\circ$ to the horizontal. Calculate its range and time of flight ($g = 9.8\\text{ m/s}^2$). [3 Marks]",
        ],
        markingScheme: [
          {
            component:
              "Resolving velocity into horizontal & vertical components",
            marks: 1,
          },
          {
            component:
              "Deriving $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$",
            marks: 2,
          },
          {
            component:
              "Derivations for $T = \\frac{2u\\sin\\theta}{g}$ and $H = \\frac{u^2\\sin^2\\theta}{2g}$",
            marks: 2,
          },
          {
            component:
              "Numerical range $R = \\frac{u^2\\sin 2\\theta}{g} = 35.35\\text{ m}$",
            marks: 1.5,
          },
          {
            component: "Numerical flight time $T = 2.04\\text{ s}$",
            marks: 1.5,
          },
        ],
        modelSolutionOutline: [
          "Initial components: $u_x = u\\cos\\theta$, $u_y = u\\sin\\theta$.",
          "Horizontal displacement: $x = u_x t \\implies t = \\frac{x}{u\\cos\\theta}$.",
          "Vertical displacement: $y = u_y t - \\frac{1}{2}gt^2 = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}$. Since this is quadratic in $x$, path is a parabola.",
          "Flight time occurs when $y = 0 \\implies T = \\frac{2u\\sin\\theta}{g}$.",
          "Maximum height occurs when $v_y = 0 \\implies H = \\frac{u^2\\sin^2\\theta}{2g}$.",
          "Numerical substitution: $u = 20, \\theta = 30^\\circ, g = 9.8$. $R = \\frac{400\\sin 60^\\circ}{9.8} \\approx 35.35\\text{ m}, T = \\frac{40\\sin 30^\\circ}{9.8} \\approx 2.04\\text{ s}$.",
        ],
      },
      {
        id: "p11_sub_2",
        group: "B",
        marks: 5,
        unitName: "Mechanics",
        chapterName: "Work, Energy and Power",
        examSource: "NEB 2079 Board Examination",
        question:
          "State the work-energy theorem. Prove it for a variable force acting on a body in one dimension.",
        subparts: [
          "(a) Statement of Work-Energy theorem. [1 Mark]",
          "(b) Analytical proof for variable force $W = \\Delta KE$. [4 Marks]",
        ],
        markingScheme: [
          { component: "Correct statement of work-energy theorem", marks: 1 },
          { component: "Expressing work as $dW = F dx = m a dx$", marks: 1 },
          {
            component: "Using $a = \\frac{vdv}{dx}$ to write $dW = mv dv$",
            marks: 1.5,
          },
          {
            component:
              "Integrating from $u$ to $v$ to obtain $\\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$",
            marks: 1.5,
          },
        ],
        modelSolutionOutline: [
          "Statement: The work done by the net force acting on a particle equals the change in its kinetic energy: $W = \\Delta KE = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.",
          "Proof: $dW = F dx$. By Newton’s second law, $F = ma = m \\frac{dv}{dt}$.",
          "Chain rule: $\\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$.",
          "Substitute: $dW = m \\left(v\\frac{dv}{dx}\\right) dx = m v dv$.",
          "Integrate both sides: $W = \\int_u^v m v dv = \\left[\\frac{1}{2}mv^2\\right]_u^v = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$. Hence proved.",
        ],
      },
      {
        id: "p11_sub_3",
        group: "B",
        marks: 5,
        unitName: "Heat & Thermodynamics",
        chapterName: "First Law of Thermodynamics",
        examSource: "NEB 2080 Board Model",
        question:
          "State Mayer's relation $C_p - C_v = R$ for an ideal gas and derive it using the first law of thermodynamics.",
        markingScheme: [
          {
            component:
              "Defining molar heat capacities at constant pressure and constant volume",
            marks: 1,
          },
          {
            component:
              "Applying First Law at constant volume: $dQ_v = dU = n C_v dT$",
            marks: 1.5,
          },
          {
            component:
              "Applying First Law at constant pressure: $dQ_p = dU + P dV = n C_p dT$",
            marks: 1.5,
          },
          {
            component:
              "Using ideal gas relation $P dV = n R dT$ to yield $C_p - C_v = R$",
            marks: 1,
          },
        ],
        modelSolutionOutline: [
          "At constant volume, $dV = 0 \\implies dW = 0$. By First Law: $dQ_v = dU + 0 \\implies dU = n C_v dT$.",
          "At constant pressure, $dQ_p = n C_p dT = dU + P dV$.",
          "From ideal gas equation $PV = nRT$, differentiating at constant pressure gives $P dV = n R dT$.",
          "Substitute $dU$ and $P dV$: $n C_p dT = n C_v dT + n R dT \\implies C_p = C_v + R \\implies C_p - C_v = R$.",
        ],
      },
      {
        id: "p11_sub_4",
        group: "C",
        marks: 8,
        unitName: "Wave & Optics",
        chapterName: "Lenses",
        examSource: "NEB 2078 Board Examination",
        question:
          "Derive the Lens Maker's formula $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ for a thin convex lens placed in air.",
        subparts: [
          "(a) Ray diagram showing refraction at both spherical surfaces. [2 Marks]",
          "(b) Derivation combining single surface refraction equations. [4 Marks]",
          "(c) Numerical: A double convex lens has radii of curvature $20\\text{ cm}$ and $30\\text{ cm}$. Find its focal length if $\\mu = 1.5$. [2 Marks]",
        ],
        markingScheme: [
          { component: "Neat labelled optical ray diagram", marks: 2 },
          {
            component:
              "Refraction at first surface: $\\frac{\\mu}{v_1} - \\frac{1}{u} = \\frac{\\mu - 1}{R_1}$",
            marks: 1.5,
          },
          {
            component:
              "Refraction at second surface: $\\frac{1}{v} - \\frac{\\mu}{v_1} = \\frac{1 - \\mu}{R_2}$",
            marks: 1.5,
          },
          {
            component:
              "Adding equations and setting $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$",
            marks: 1,
          },
          { component: "Numerical focal length $f = 24\\text{ cm}$", marks: 2 },
        ],
        modelSolutionOutline: [
          "Draw thin convex lens with centers of curvature $C_1, C_2$ and radii $R_1, R_2$.",
          "First surface: $\\frac{\\mu}{v_1} - \\frac{1}{u} = \\frac{\\mu - 1}{R_1}$ (Eq. 1).",
          "Second surface: The virtual image at $v_1$ acts as virtual object: $\\frac{1}{v} - \\frac{\\mu}{v_1} = \\frac{1 - \\mu}{R_2} = -\\frac{\\mu - 1}{R_2}$ (Eq. 2).",
          "Sum Eq. 1 & 2: $\\frac{1}{v} - \\frac{1}{u} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
          "Since $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, we obtain $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
          "Numerical: $R_1 = +20\\text{ cm}, R_2 = -30\\text{ cm}, \\mu = 1.5$. $\\frac{1}{f} = (1.5 - 1)\\left(\\frac{1}{20} - \\left(-\\frac{1}{30}\\right)\\right) = 0.5 \\times \\frac{5}{60} = \\frac{1}{24} \\implies f = 24\\text{ cm}$.",
        ],
      },
      {
        id: "p11_sub_5",
        group: "B",
        marks: 5,
        unitName: "Mechanics",
        chapterName: "Circular Motion & Banking",
        examSource: "NEB 2080 Board Model",
        question:
          "Why is the outer edge of a curved road raised above the inner edge? Derive an expression for the optimum banking angle $\\theta$ and maximum safe speed on a rough banked curve.",
        subparts: [
          "(a) Free-body diagram of a vehicle on a banked curve. [1.5 Marks]",
          "(b) Derivation of $\\tan\\theta = \\frac{v^2}{rg}$ without friction. [2 Marks]",
          "(c) Safe speed expression with static friction $\\mu_s$. [1.5 Marks]",
        ],
        markingScheme: [
          { component: "Clear FBD resolving $N\\cos\\theta$, $N\\sin\\theta$, $mg$, and $f$", marks: 1.5 },
          { component: "Equating $N\\sin\\theta = \\frac{mv^2}{r}$ and $N\\cos\\theta = mg$", marks: 2 },
          { component: "Deriving $v_{\\max} = \\sqrt{rg\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}$", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "Banking tilts normal reaction $N$ inward so its horizontal component $N\\sin\\theta$ supplies centripetal force without relying solely on tire friction.",
          "Ideal frictionless curve: $N\\sin\\theta = \\frac{mv^2}{r}$ and $N\\cos\\theta = mg \\implies \\tan\\theta = \\frac{v^2}{rg}$.",
          "Including limiting friction $f = \\mu_s N$ acting downward along the bank: $N\\sin\\theta + f\\cos\\theta = \\frac{mv_{\\max}^2}{r}$ and $N\\cos\\theta - f\\sin\\theta = mg$.",
          "Dividing numerator and denominator by $N\\cos\\theta$ yields $v_{\\max} = \\sqrt{rg\\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$.",
        ],
      },
      {
        id: "p11_sub_6",
        group: "C",
        marks: 8,
        unitName: "Mechanics",
        chapterName: "Gravitation",
        examSource: "NEB 2079 Board Examination",
        question:
          "Define escape velocity and orbital velocity. Derive expressions for both near Earth's surface and calculate Earth's escape speed ($R = 6.4 \\times 10^6\\text{ m}, g = 9.8\\text{ m/s}^2$).",
        subparts: [
          "(a) Definition and derivation of orbital velocity $v_o = \\sqrt{\\frac{GM}{R+h}}$. [3 Marks]",
          "(b) Derivation of escape velocity $v_e = \\sqrt{2gR}$ via energy conservation. [3 Marks]",
          "(c) Numerical calculation of $v_e$ and ratio $v_e / v_o$. [2 Marks]",
        ],
        markingScheme: [
          { component: "Equating $\\frac{mv_o^2}{r} = \\frac{GMm}{r^2}$", marks: 2 },
          { component: "Gravitational potential energy work integral $W = \\frac{GMm}{R}$", marks: 2 },
          { component: "Equating $\\frac{1}{2}mv_e^2 = \\frac{GMm}{R}$ and $GM = gR^2$", marks: 2 },
          { component: "Numerical result $v_e \\approx 11.2\\text{ km/s}$ and $v_e = \\sqrt{2}v_o$", marks: 2 },
        ],
        modelSolutionOutline: [
          "Orbital velocity: Centripetal force equals gravity $\\frac{mv_o^2}{r} = \\frac{GMm}{r^2} \\implies v_o = \\sqrt{\\frac{GM}{R+h}}$. Close to surface ($h \\ll R$), $v_o = \\sqrt{gR} \\approx 7.9\\text{ km/s}$.",
          "Escape velocity: Minimum speed to reach $r \\to \\infty$ with zero final KE: $E_i = \\frac{1}{2}mv_e^2 - \\frac{GMm}{R} = 0$.",
          "Thus $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = \\sqrt{2}\\,v_o$.",
          "Numerical: $v_e = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} \\approx 1.12 \\times 10^4\\text{ m/s} = 11.2\\text{ km/s}$.",
        ],
      },
      {
        id: "p11_sub_7",
        group: "B",
        marks: 5,
        unitName: "Mechanics",
        chapterName: "Elasticity",
        examSource: "NEB 2079 Board Model",
        question:
          "Define Young's modulus of elasticity. Derive an expression for the elastic potential energy stored per unit volume in a stretched metallic wire.",
        markingScheme: [
          { component: "Definition of stress, strain, and Young's modulus $Y$", marks: 1.5 },
          { component: "Elemental work done $dW = F\\,dx = \\frac{YA}{L}x\\,dx$", marks: 2 },
          { component: "Integrating and dividing by volume $AL$ to get $u = \\frac{1}{2}\\text{Stress}\\times\\text{Strain}$", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "Young's modulus $Y = \\frac{FL}{A\\Delta L}$. At intermediate extension $x$, restoring force is $F = \\frac{YA}{L}x$.",
          "Total work done in stretching from $0$ to $l$: $W = \\int_0^l \\frac{YA}{L}x\\,dx = \\frac{1}{2}\\frac{YA}{L}l^2 = \\frac{1}{2}Fl$.",
          "Energy density $u = \\frac{W}{AL} = \\frac{1}{2}\\left(\\frac{F}{A}\\right)\\left(\\frac{l}{L}\\right) = \\frac{1}{2}\\times\\text{Stress}\\times\\text{Strain}$.",
        ],
      },
      {
        id: "p11_sub_8",
        group: "B",
        marks: 5,
        unitName: "Heat & Thermodynamics",
        chapterName: "Conduction & Radiation",
        examSource: "NEB 2080 Model Question",
        question:
          "State Fourier's law of thermal conduction and derive an expression for the equivalent thermal conductivity of two slabs of identical thickness joined in series.",
        markingScheme: [
          { component: "Statement of steady-state heat current $H = \\frac{kA\\Delta T}{L}$", marks: 1.5 },
          { component: "Equating heat current $H_1 = H_2 = H$ and finding junction $T$", marks: 2 },
          { component: "Deriving $k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "At steady state, same heat current $H$ crosses both slabs: $H = \\frac{k_1 A (T_1 - T)}{L} = \\frac{k_2 A (T - T_2)}{L}$.",
          "Sum temperature drops: $T_1 - T_2 = (T_1 - T) + (T - T_2) = \\frac{HL}{A}\\left(\\frac{1}{k_1} + \\frac{1}{k_2}\\right)$.",
          "Equating to composite slab $T_1 - T_2 = \\frac{H(2L)}{k_{\\text{eq}} A}$ gives $\\frac{2}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$.",
        ],
      },
      {
        id: "p11_sub_9",
        group: "C",
        marks: 8,
        unitName: "Wave & Optics",
        chapterName: "Refraction through Prisms",
        examSource: "NEB 2079 Board Examination",
        question:
          "Trace the path of a monochromatic ray through a triangular glass prism and derive the prism formula $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$ at minimum deviation.",
        subparts: [
          "(a) Neat ray diagram and proof of $\\delta = i + e - A$. [3 Marks]",
          "(b) Derivation of $\\mu$ at minimum deviation ($i = e, r_1 = r_2$). [3 Marks]",
          "(c) Small-angle prism deviation $\\delta = (\\mu - 1)A$ and dispersive power $\\omega$. [2 Marks]",
        ],
        markingScheme: [
          { component: "Neat prism ray diagram with angles $i, e, r_1, r_2, A, \\delta$", marks: 2 },
          { component: "Proving $A = r_1 + r_2$ and $\\delta = i + e - A$", marks: 2 },
          { component: "Setting $i = e$ at $\\delta_m$ to obtain $\\mu$ formula", marks: 2 },
          { component: "Small-angle approximation and $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$", marks: 2 },
        ],
        modelSolutionOutline: [
          "From cyclic quadrilateral inside prism: $r_1 + r_2 = A$. Exterior angle deviation $\\delta = (i - r_1) + (e - r_2) = i + e - A$.",
          "At minimum deviation $\\delta_m$, ray passes symmetrically: $i = e$ and $r_1 = r_2 = A/2$.",
          "Thus $i = \\frac{A + \\delta_m}{2}$, and by Snell's law $\\mu = \\frac{\\sin i}{\\sin r_1} = \\frac{\\sin[(A + \\delta_m)/2]}{\\sin(A/2)}$.",
          "For small angle $A$, $\\sin\\theta \\approx \\theta \\implies \\mu \\approx \\frac{A + \\delta}{A} \\implies \\delta = (\\mu - 1)A$. Dispersive power $\\omega = \\frac{\\delta_v - \\delta_r}{\\delta_y} = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$.",
        ],
      },
      {
        id: "p11_sub_10",
        group: "C",
        marks: 8,
        unitName: "Electricity & Magnetism",
        chapterName: "Electrostatics & Capacitors",
        examSource: "NEB 2080 Model Question",
        question:
          "State Gauss's law in electrostatics. Use it to derive the electric field due to a uniformly charged infinite plane sheet, and derive the capacitance of a parallel-plate capacitor partially filled with a dielectric slab of thickness $t$.",
        subparts: [
          "(a) Gauss's law statement and field due to infinite sheet $E = \\frac{\\sigma}{2\\varepsilon_0}$. [4 Marks]",
          "(b) Capacitance with partial dielectric slab $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$. [4 Marks]",
        ],
        markingScheme: [
          { component: "Statement $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$", marks: 1.5 },
          { component: "Gaussian pillbox flux $2EA = \\frac{\\sigma A}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}$", marks: 2.5 },
          { component: "Potential $V = E_0(d - t) + \\frac{E_0}{K}t$", marks: 2 },
          { component: "Deriving $C = Q/V = \\frac{\\varepsilon_0 A}{d - t(1 - 1/K)}$", marks: 2 },
        ],
        modelSolutionOutline: [
          "Gauss's Law: Total electric flux through any closed surface equals $1/\\varepsilon_0$ times net enclosed charge.",
          "Gaussian cylinder piercing an infinite sheet of surface charge $\\sigma$: curved flux $= 0$, two flat endcaps give $\\Phi = 2EA = \\frac{\\sigma A}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}$.",
          "Capacitor with air gap $(d - t)$ and dielectric $(t, K)$: total potential difference $V = \\frac{\\sigma}{\\varepsilon_0}(d - t) + \\frac{\\sigma}{K\\varepsilon_0}t = \\frac{Q}{A\\varepsilon_0}(d - t + t/K)$.",
          "Hence capacitance $C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d - t + t/K}$.",
        ],
      },
      {
        id: "p11_sub_11",
        group: "B",
        marks: 5,
        unitName: "Modern Physics",
        chapterName: "Astrophysics & Nuclear Basics",
        examSource: "NEB 2080 Curriculum Model",
        question:
          "State Hubble's law of cosmic expansion and explain how it provides evidence for the Big Bang. Calculate the approximate age of the Universe if $H_0 = 70\\text{ km s}^{-1}\\text{Mpc}^{-1}$.",
        markingScheme: [
          { component: "Statement of Hubble's law $v = H_0 d$ and galactic redshift link", marks: 2 },
          { component: "Physical significance for Big Bang & expanding spacetime", marks: 1.5 },
          { component: "Unit conversion of $H_0$ to $\\text{s}^{-1}$ and calculating $t_0 = 1/H_0 \\approx 14\\text{ Gyr}$", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "Hubble's Law: Recession speed of distant galaxies is directly proportional to their proper distance: $v = H_0 d$, inferred from cosmological redshift $z = \\Delta\\lambda/\\lambda$.",
          "Rewinding expansion backward implies matter and space originated from an ultra-hot, dense initial state (Big Bang), corroborated by the $2.7\\text{ K}$ Cosmic Microwave Background.",
          "$1\\text{ Mpc} = 3.086 \\times 10^{22}\\text{ m} \\implies H_0 = \\frac{70\\times 10^3}{3.086\\times 10^{22}} \\approx 2.27 \\times 10^{-18}\\text{ s}^{-1}$.",
          "Hubble age $t_0 = \\frac{1}{H_0} \\approx 4.4 \\times 10^{17}\\text{ s} \\approx 14\\text{ billion years}$.",
        ],
      },
    ],
  },

  // ==========================================
  // PHYSICS GRADE 12
  // ==========================================
  Physics_12: {
    subject: "Physics",
    grade: 12,
    questions: [
      {
        id: "p12_sub_1",
        group: "C",
        marks: 8,
        unitName: "Wave & Optics",
        chapterName: "Interference",
        examSource: "NEB 2080 Board Model",
        question:
          "Describe Young's double slit experiment. Derive an expression for fringe width $\\beta = \\frac{\\lambda D}{d}$ and prove that dark and bright fringes have equal widths.",
        subparts: [
          "(a) Experimental schematic with coherent source conditions. [2 Marks]",
          "(b) Path difference derivation $\\Delta x = \\frac{y d}{D}$. [3 Marks]",
          "(c) Condition for constructive & destructive fringes and fringe width. [3 Marks]",
        ],
        markingScheme: [
          {
            component:
              "Experimental diagram showing two slits $S_1, S_2$ and screen",
            marks: 2,
          },
          {
            component:
              "Geometrical path difference proof $\\Delta x = S_2 P - S_1 P \\approx \\frac{y d}{D}$",
            marks: 2,
          },
          {
            component:
              "Bright fringe position $y_n = n \\frac{\\lambda D}{d}$ and dark fringe $y_n' = (2n-1)\\frac{\\lambda D}{2d}$",
            marks: 2,
          },
          {
            component:
              "Fringe width $\\beta = y_{n+1} - y_n = \\frac{\\lambda D}{d}$",
            marks: 2,
          },
        ],
        modelSolutionOutline: [
          "Draw coherent monochromatic source illuminating parallel slits $S_1, S_2$ separated by distance $d$, with screen placed at distance $D$.",
          "Path difference: $S_2 P^2 - S_1 P^2 = [D^2 + (y + d/2)^2] - [D^2 + (y - d/2)^2] = 2yd$.",
          "Approximating $(S_2 P + S_1 P) \\approx 2D$, we get $\\Delta x = S_2 P - S_1 P = \\frac{yd}{D}$.",
          "Constructive interference (bright fringe): $\\Delta x = n\\lambda \\implies y_n = n\\frac{\\lambda D}{d}$.",
          "Destructive interference (dark fringe): $\\Delta x = (2n - 1)\\frac{\\lambda}{2} \\implies y_n' = (2n - 1)\\frac{\\lambda D}{2d}$.",
          "Bright fringe width: $\\beta = y_{n+1} - y_n = \\frac{\\lambda D}{d}$. Dark fringe width: $\\beta' = y_{n+1}' - y_n' = \\frac{\\lambda D}{d}$. Both are identical and equidistant.",
        ],
      },
      {
        id: "p12_sub_2",
        group: "B",
        marks: 5,
        unitName: "Electricity & Magnetism",
        chapterName: "Electromagnetic Induction",
        examSource: "NEB 2079 Board Examination",
        question:
          "State Faraday's laws of electromagnetic induction and Lenz's law. Show that Lenz's law is a consequence of conservation of energy.",
        markingScheme: [
          {
            component:
              "Statement of Faraday's first and second laws ($\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$)",
            marks: 2,
          },
          { component: "Statement of Lenz's law", marks: 1 },
          {
            component:
              "Explanation of mechanical work converted into electrical energy without violation",
            marks: 2,
          },
        ],
        modelSolutionOutline: [
          "Faraday's Law 1: Whenever magnetic flux linked with a closed circuit changes, an EMF is induced in the circuit.",
          "Faraday's Law 2: The magnitude of induced EMF is directly proportional to the time rate of change of magnetic flux: $\\mathcal{E} = -\\frac{d\\Phi}{dt}$.",
          "Lenz's Law: The polarity of the induced EMF always opposes the change in magnetic flux that produces it.",
          "Energy Conservation: When a magnet's north pole approaches a coil, induced current produces a north pole repelling the magnet. Mechanical work against this magnetic repulsion provides the electrical energy. If it attracted instead, energy would be created from nothing, violating the First Law of Thermodynamics.",
        ],
      },
      {
        id: "p12_sub_3",
        group: "C",
        marks: 8,
        unitName: "Modern Physics",
        chapterName: "Electrons and Photons",
        examSource: "NEB 2080 Model Question",
        question:
          "State Einstein's photoelectric equation. Explain the laws of photoelectric emission on its basis. A metal has work function $2.2\\text{ eV}$. Find its threshold wavelength and maximum kinetic energy when illuminated by light of $\\lambda = 4000\\text{ \\AA}$.",
        subparts: [
          "(a) Einstein equation formulation and physical meaning of terms. [2 Marks]",
          "(b) Explanation of threshold frequency, instantaneous emission, and saturation current. [3 Marks]",
          "(c) Numerical calculations: threshold wavelength $\\lambda_0$ and $KE_{\\max}$. [3 Marks]",
        ],
        markingScheme: [
          {
            component:
              "Statement $hf = \\Phi + KE_{\\max}$ with $KE_{\\max} = h(f - f_0)$",
            marks: 2,
          },
          {
            component:
              "Proof of threshold frequency $f_0 = \\Phi/h$ (no emission if $f < f_0$)",
            marks: 1.5,
          },
          {
            component:
              "Explanation of one-photon one-electron collision and intensity relation",
            marks: 1.5,
          },
          {
            component:
              "Numerical $\\lambda_0 = \\frac{hc}{\\Phi} = 5645\\text{ \\AA}$",
            marks: 1.5,
          },
          {
            component:
              "Numerical $KE_{\\max} = E - \\Phi = 3.10 - 2.2 = 0.90\\text{ eV}$",
            marks: 1.5,
          },
        ],
        modelSolutionOutline: [
          "Equation: $hf = \\Phi + \\frac{1}{2}mv_{\\max}^2$, where $hf$ is incident photon energy, $\\Phi = hf_0$ is work function, and $KE_{\\max}$ is maximum kinetic energy of emitted photoelectron.",
          "Laws explained: (1) If $f < f_0$, energy is insufficient to liberate electron, explaining existence of threshold frequency. (2) $KE_{\\max} = h(f - f_0)$ depends solely on frequency, not intensity. (3) Intensity is photon arrival rate, so photo-current $\\propto$ intensity. (4) Elastic collision ensures instantaneous emission without time lag.",
          "Numerical: $\\Phi = 2.2\\text{ eV} = 2.2 \\times 1.6 \\times 10^{-19}\\text{ J} = 3.52 \\times 10^{-19}\\text{ J}$.",
          "$\\lambda_0 = \\frac{hc}{\\Phi} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{3.52 \\times 10^{-19}} = 5.65 \\times 10^{-7}\\text{ m} = 5650\\text{ \\AA}$.",
          "Incident photon energy: $E = \\frac{12400}{4000} = 3.10\\text{ eV}$. $KE_{\\max} = E - \\Phi = 3.10 - 2.2 = 0.90\\text{ eV} = 1.44 \\times 10^{-19}\\text{ J}$.",
        ],
      },
      {
        id: "p12_sub_4",
        group: "C",
        marks: 8,
        unitName: "Rotational Dynamics & Mechanics",
        chapterName: "Rotational Dynamics",
        examSource: "NEB 2080 Board Model",
        question:
          "Define moment of inertia and radius of gyration. State and prove the parallel axis theorem, and derive the linear acceleration of a solid sphere rolling smoothly down an inclined plane of angle $\\theta$.",
        subparts: [
          "(a) Definitions of $I = \\sum m_i r_i^2$ and $k = \\sqrt{I/M}$. [2 Marks]",
          "(b) Proof of $I = I_{\\text{cm}} + Md^2$. [3 Marks]",
          "(c) Rolling acceleration $a = \\frac{g\\sin\\theta}{1 + k^2/R^2} = \\frac{5}{7}g\\sin\\theta$. [3 Marks]",
        ],
        markingScheme: [
          { component: "Definitions of moment of inertia and radius of gyration", marks: 2 },
          { component: "Proof of parallel axis theorem using $\\sum m_i x_i = 0$", marks: 3 },
          { component: "Rolling equations $mg\\sin\\theta - f = ma$, $fR = I\\alpha$, $a = R\\alpha$", marks: 3 },
        ],
        modelSolutionOutline: [
          "Parallel axis proof: For particle $m_i$ at $(x_i + d)$ from parallel axis, $I = \\sum m_i (r_i^2 + d^2 + 2d x_i) = I_{\\text{cm}} + Md^2$ since center-of-mass $\\sum m_i x_i = 0$.",
          "Rolling down incline: Translation $mg\\sin\\theta - f = ma$; Rotation $fR = I\\frac{a}{R} \\implies f = \\frac{Ia}{R^2}$.",
          "Substituting $f$: $a = \\frac{g\\sin\\theta}{1 + I/(MR^2)}$. For solid sphere $I = \\frac{2}{5}MR^2 \\implies a = \\frac{5}{7}g\\sin\\theta$.",
        ],
      },
      {
        id: "p12_sub_5",
        group: "C",
        marks: 8,
        unitName: "Rotational Dynamics & Mechanics",
        chapterName: "Fluid Statics & Dynamics",
        examSource: "NEB 2079 Board Examination",
        question:
          "State Bernoulli's theorem for steady streamline flow of an ideal incompressible fluid and prove it using the work-energy principle. Derive Torricelli's theorem for efflux speed.",
        subparts: [
          "(a) Statement and labeled stream-tube diagram. [2 Marks]",
          "(b) Proof of $P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$. [4 Marks]",
          "(c) Torricelli efflux velocity $v = \\sqrt{2gh}$ from tank orifice. [2 Marks]",
        ],
        markingScheme: [
          { component: "Stream-tube diagram and ideal fluid assumptions", marks: 2 },
          { component: "Work done by pressure $(P_1 - P_2)\\Delta V = \\Delta K + \\Delta U$", marks: 4 },
          { component: "Applying Bernoulli between free surface and orifice to get $\\sqrt{2gh}$", marks: 2 },
        ],
        modelSolutionOutline: [
          "In time $\\Delta t$, fluid mass $\\Delta m = \\rho A_1 v_1 \\Delta t = \\rho A_2 v_2 \\Delta t$ advances through tube from height $h_1$ to $h_2$.",
          "Net pressure work $\\Delta W = (P_1 - P_2)\\frac{\\Delta m}{\\rho} = \\frac{1}{2}\\Delta m(v_2^2 - v_1^2) + \\Delta m g(h_2 - h_1)$.",
          "Dividing by volume $\\Delta m / \\rho$ yields $P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho gh_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho gh_2$.",
          "At open tank top ($P_{\\text{atm}}, v_1 \\approx 0, h$) and small orifice ($P_{\\text{atm}}, v_2, 0$): $\\frac{1}{2}\\rho v_2^2 = \\rho gh \\implies v_2 = \\sqrt{2gh}$.",
        ],
      },
      {
        id: "p12_sub_6",
        group: "B",
        marks: 5,
        unitName: "Rotational Dynamics & Mechanics",
        chapterName: "Periodic Motion (SHM)",
        examSource: "NEB 2080 Model Question",
        question:
          "Show that the motion of a simple pendulum for small angular displacements is Simple Harmonic Motion (SHM), and derive its time period $T = 2\\pi\\sqrt{\\frac{L}{g}}$.",
        markingScheme: [
          { component: "Force diagram resolving $mg\\sin\\theta$ restoring torque", marks: 1.5 },
          { component: "Small-angle approximation $\\sin\\theta \\approx x/L$ yielding $a = -\\omega^2 x$", marks: 2 },
          { component: "Deriving $T = 2\\pi\\sqrt{L/g}$ and defining seconds pendulum", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "Tangential restoring force $F = -mg\\sin\\theta$. For small $\\theta$ (rad), $\\sin\\theta \\approx \\theta = \\frac{x}{L}$.",
          "Acceleration $a = \\frac{F}{m} = -\\frac{g}{L}x = -\\omega^2 x$, proving SHM with $\\omega = \\sqrt{g/L}$.",
          "Time period $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{L}{g}}$ (independent of bob mass).",
        ],
      },
      {
        id: "p12_sub_7",
        group: "C",
        marks: 8,
        unitName: "Heat & Thermodynamics",
        chapterName: "Second Law & Carnot Engine",
        examSource: "NEB 2078 Board Examination",
        question:
          "Describe the four reversible stages of a Carnot heat engine using a $P$-$V$ diagram and derive its thermal efficiency $\\eta = 1 - \\frac{T_2}{T_1}$.",
        subparts: [
          "(a) Labeled $P$-$V$ cycle (2 isotherms, 2 adiabats). [2 Marks]",
          "(b) Heat & work expressions for all 4 strokes. [4 Marks]",
          "(c) Efficiency proof $\\eta = 1 - T_2/T_1$. [2 Marks]",
        ],
        markingScheme: [
          { component: "Accurate closed $P$-$V$ loop with steeper adiabats", marks: 2 },
          { component: "Computing $Q_1 = nRT_1\\ln(V_2/V_1)$ and $Q_2 = nRT_2\\ln(V_3/V_4)$", marks: 3 },
          { component: "Proving $\\frac{V_2}{V_1} = \\frac{V_3}{V_4}$ via adiabatic relations and getting $\\eta = 1 - \\frac{T_2}{T_1}$", marks: 3 },
        ],
        modelSolutionOutline: [
          "Step 1 (A→B): Isothermal expansion at $T_1$, absorbs $Q_1 = nRT_1\\ln(V_2/V_1)$.",
          "Step 2 (B→C): Adiabatic expansion from $T_1$ to $T_2$ ($T_1 V_2^{\\gamma-1} = T_2 V_3^{\\gamma-1}$).",
          "Step 3 (C→D): Isothermal compression at $T_2$, rejects $Q_2 = nRT_2\\ln(V_3/V_4)$.",
          "Step 4 (D→A): Adiabatic compression back to $T_1$ ($T_1 V_1^{\\gamma-1} = T_2 V_4^{\\gamma-1}$). Dividing gives $V_2/V_1 = V_3/V_4$.",
          "Efficiency $\\eta = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{T_2}{T_1}$.",
        ],
      },
      {
        id: "p12_sub_8",
        group: "C",
        marks: 8,
        unitName: "Wave & Optics",
        chapterName: "Acoustic Phenomena & Pipes",
        examSource: "NEB 2080 Board Model",
        question:
          "Compare stationary wave modes in closed and open organ pipes, explaining end correction. Derive the Doppler shifted frequency when source and observer move along the line joining them.",
        subparts: [
          "(a) Harmonics in closed (odd only) vs. open (all harmonics) pipes. [4 Marks]",
          "(b) Resonance tube end correction elimination $v = 2f(l_2 - l_1)$. [1.5 Marks]",
          "(c) Doppler formula derivation $f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$. [2.5 Marks]",
        ],
        markingScheme: [
          { component: "Wave mode sketches showing nodes/antinodes for first 3 modes", marks: 3 },
          { component: "Proof that closed pipe misses even harmonics; open has all", marks: 1.5 },
          { component: "Doppler apparent wavelength $\\lambda' = (v - v_s)/f$ and observer rate", marks: 3.5 },
        ],
        modelSolutionOutline: [
          "Closed pipe ($L + e = (2n-1)\\lambda/4$): $f_n = (2n-1)\\frac{v}{4(L+e)} \\implies 1:3:5$ (odd harmonics only).",
          "Open pipe ($L + 2e = n\\lambda/2$): $f_n = n\\frac{v}{2(L+2e)} \\implies 1:2:3$ (all harmonics, richer timbre).",
          "Approaching source compresses wavelength to $\\lambda' = \\frac{v - v_s}{f}$; approaching observer meets waves at speed $(v + v_o)$, giving $f' = \\frac{v + v_o}{\\lambda'} = f\\left(\\frac{v + v_o}{v - v_s}\\right)$.",
        ],
      },
      {
        id: "p12_sub_9",
        group: "C",
        marks: 8,
        unitName: "Electricity & Magnetism",
        chapterName: "DC Circuits & Potentiometer",
        examSource: "NEB 2079 Board Examination",
        question:
          "State Kirchhoff's two laws for electrical networks. Explain the working principle of a potentiometer and derive how it measures the internal resistance $r$ of a primary cell without drawing current at balance.",
        subparts: [
          "(a) Kirchhoff KCL (charge) & KVL (energy) statements. [2 Marks]",
          "(b) Potentiometer principle $V = k l$ with circuit diagram. [3 Marks]",
          "(c) Derivation of $r = R\\left(\\frac{l_1}{l_2} - 1\\right)$. [3 Marks]",
        ],
        markingScheme: [
          { component: "Correct statements of KCL and KVL with conservation laws", marks: 2 },
          { component: "Labeled potentiometer circuit with driver cell, jockey, shunt key", marks: 2 },
          { component: "Open-key balance $E = k l_1$ and closed-key balance $V = k l_2$", marks: 2 },
          { component: "Using $r = R(E/V - 1)$ to yield $r = R(l_1/l_2 - 1)$", marks: 2 },
        ],
        modelSolutionOutline: [
          "KCL: $\\sum I = 0$ at any node (conservation of charge). KVL: $\\sum (\\mathcal{E} - IR) = 0$ around any closed loop (conservation of energy).",
          "Uniform wire carrying steady driver current $I_0$ gives uniform potential gradient $k = I_0 \\rho / A$, so $V \\propto l$.",
          "With shunt key open (zero test-cell current): $E = k l_1$. With known resistor $R$ connected across cell: $V = I R = k l_2$.",
          "Since $E = I(R+r)$, internal resistance $r = R\\left(\\frac{E}{V} - 1\\right) = R\\left(\\frac{l_1}{l_2} - 1\\right)$.",
        ],
      },
      {
        id: "p12_sub_10",
        group: "C",
        marks: 8,
        unitName: "Electricity & Magnetism",
        chapterName: "Magnetic Field & Hall Effect",
        examSource: "NEB 2080 Model Question",
        question:
          "State Biot–Savart law and derive the magnetic flux density at the center and along the axis of a circular current-carrying coil. Also derive the Hall voltage $V_H = \\frac{BI}{nqt}$ across a thin conductor.",
        subparts: [
          "(a) Biot–Savart vector/scalar law and center field $B = \\frac{\\mu_0 NI}{2R}$. [3 Marks]",
          "(b) Axial field $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$. [2.5 Marks]",
          "(c) Transverse Hall voltage derivation and significance. [2.5 Marks]",
        ],
        markingScheme: [
          { component: "Biot–Savart law $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$", marks: 1.5 },
          { component: "Resolving $dB\\sin\\phi$ along coil axis and integrating $2\\pi R$", marks: 4 },
          { component: "Equating $qE_H = q v_d B$ with $I = nqAv_d$ to get $V_H = \\frac{BI}{nqt}$", marks: 2.5 },
        ],
        modelSolutionOutline: [
          "On the axis at distance $x$ from center, perpendicular $dB\\cos\\phi$ components cancel by symmetry while axial components $dB\\sin\\phi$ sum over $2\\pi R$ to give $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$ (at $x=0$, $B = \\frac{\\mu_0 NI}{2R}$).",
          "In a ribbon of width $w$ and thickness $t$, magnetic Lorentz force pushes carriers laterally until Hall field $E_H = V_H/w = v_d B$.",
          "Substituting $v_d = \\frac{I}{nq(wt)}$ yields $V_H = \\frac{B I}{n q t}$, identifying both carrier sign and density $n$.",
        ],
      },
      {
        id: "p12_sub_11",
        group: "C",
        marks: 8,
        unitName: "Electricity & Magnetism",
        chapterName: "Alternating Currents",
        examSource: "NEB 2079 Board Examination",
        question:
          "Using a phasor diagram, derive the impedance $Z$, phase angle $\\phi$, resonant frequency $f_r$, and average power dissipated in a series $LCR$ AC circuit.",
        subparts: [
          "(a) Phasor diagram showing $V_R$, $V_L$, and $V_C$. [2 Marks]",
          "(b) Derivation of $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and $\\tan\\phi$. [3 Marks]",
          "(c) Series resonance $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$ and power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$. [3 Marks]",
        ],
        markingScheme: [
          { component: "Correct phasor showing $V_L$ leading $I$ by $90^\\circ$ and $V_C$ lagging by $90^\\circ$", marks: 2 },
          { component: "Deriving $Z$ and $\\tan\\phi = \\frac{X_L - X_C}{R}$", marks: 3 },
          { component: "Resonance condition $X_L = X_C$ and real power proof", marks: 3 },
        ],
        modelSolutionOutline: [
          "With common current $I$, $V_R = IR$ is in phase, $V_L = I X_L$ leads by $90^\\circ$, and $V_C = I X_C$ lags by $90^\\circ$.",
          "Resultant $V = \\sqrt{V_R^2 + (V_L - V_C)^2} = I\\sqrt{R^2 + (X_L - X_C)^2} \\implies Z = \\sqrt{R^2 + (X_L - X_C)^2}$.",
          "At resonance $X_L = X_C \\implies 2\\pi f_r L = \\frac{1}{2\\pi f_r C} \\implies f_r = \\frac{1}{2\\pi\\sqrt{LC}}$, $Z_{\\min} = R$.",
          "Instantaneous power averaged over cycle gives $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$, where power factor $\\cos\\phi = R/Z$.",
        ],
      },
      {
        id: "p12_sub_12",
        group: "C",
        marks: 8,
        unitName: "Modern Physics & Nuclear",
        chapterName: "Atomic Structure & Radioactivity",
        examSource: "NEB 2078 Board Examination",
        question:
          "State Bohr's postulates for the hydrogen atom and derive expressions for orbital radius $r_n$ and total energy $E_n$. Also derive the exponential law of radioactive decay $N = N_0 e^{-\\lambda t}$.",
        subparts: [
          "(a) Bohr postulates and derivation of $r_n$ and $E_n = -13.6/n^2\\text{ eV}$. [4.5 Marks]",
          "(b) Derivation of $N(t) = N_0 e^{-\\lambda t}$ and $T_{1/2} = \\frac{\\ln 2}{\\lambda}$. [3.5 Marks]",
        ],
        markingScheme: [
          { component: "Quantization $mvr = \\frac{nh}{2\\pi}$ and centripetal Coulomb balance", marks: 2.5 },
          { component: "Computing $r_n \\propto n^2$ and $E_n = K + U \\propto -1/n^2$", marks: 2 },
          { component: "Integrating $\\frac{dN}{N} = -\\lambda\\,dt$ from $N_0$ to $N$", marks: 2 },
          { component: "Deriving $T_{1/2} = 0.693/\\lambda$", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "Equating $\\frac{mv^2}{r} = \\frac{e^2}{4\\pi\\varepsilon_0 r^2}$ with $mvr = \\frac{nh}{2\\pi}$ gives $r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m e^2} = 0.529 n^2\\text{ \\AA}$.",
          "Total energy $E_n = \\frac{1}{2}mv^2 - \\frac{e^2}{4\\pi\\varepsilon_0 r} = -\\frac{m e^4}{8\\varepsilon_0^2 h^2 n^2} = -\\frac{13.6}{n^2}\\text{ eV}$.",
          "Decay rate $-\\frac{dN}{dt} = \\lambda N \\implies \\int_{N_0}^N \\frac{dN}{N} = -\\lambda \\int_0^t dt \\implies N = N_0 e^{-\\lambda t}$.",
          "Setting $N = N_0/2$ gives $e^{\\lambda T_{1/2}} = 2 \\implies T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}$.",
        ],
      },
      {
        id: "p12_sub_13",
        group: "B",
        marks: 5,
        unitName: "Semiconductors & Communications",
        chapterName: "Semiconductors & Rectifiers",
        examSource: "NEB 2080 Board Model",
        question:
          "Explain the working of a full-wave bridge rectifier using 4 P-N junction diodes with neat input and output waveforms, and explain how a shunt capacitor filters ripple.",
        markingScheme: [
          { component: "Labeled 4-diode bridge circuit diagram with transformer and load $R_L$", marks: 2 },
          { component: "Tracing forward-biased diode pairs during positive and negative half-cycles", marks: 2 },
          { component: "Input/output rectified waveforms and capacitor smoothing action", marks: 1 },
        ],
        modelSolutionOutline: [
          "During positive half-cycle, opposite diodes $D_1$ and $D_3$ conduct while $D_2, D_4$ remain reverse-biased, driving current top-to-bottom through load $R_L$.",
          "During negative half-cycle, $D_2$ and $D_4$ conduct while $D_1, D_3$ block—sending current in the EXACT SAME direction through $R_L$.",
          "Output ripple frequency doubles to $2f$ ($100\\text{ Hz}$ for $50\\text{ Hz}$ mains), peak efficiency is $81.2\\%$, and a parallel capacitor charges at peaks and discharges slowly to smooth DC.",
        ],
      },
      {
        id: "p12_sub_14",
        group: "B",
        marks: 5,
        unitName: "Semiconductors & Communications",
        chapterName: "Logic Gates & Communications",
        examSource: "NEB 2079 Board Examination",
        question:
          "Why are NAND and NOR called universal logic gates? Show with logic diagrams and truth tables how to construct NOT, AND, and OR gates using ONLY NAND gates.",
        markingScheme: [
          { component: "Explanation of universal gate completeness", marks: 1 },
          { component: "NAND → NOT (tied inputs) diagram & truth table", marks: 1 },
          { component: "NAND → AND (2 NANDs) diagram & truth table", marks: 1.5 },
          { component: "NAND → OR (3 NANDs via De Morgan) diagram & truth table", marks: 1.5 },
        ],
        modelSolutionOutline: [
          "A universal gate can realize every fundamental Boolean operation (NOT, AND, OR) without needing any other gate IC.",
          "NOT using 1 NAND: Tie both inputs together ($Y = \\overline{A\\cdot A} = \\overline{A}$).",
          "AND using 2 NANDs: Invert a NAND output with a second NAND-NOT ($Y = \\overline{\\overline{A\\cdot B}} = A\\cdot B$).",
          "OR using 3 NANDs: Invert inputs $A \\to \\overline{A}$ and $B \\to \\overline{B}$ with 2 NANDs, then feed into a 3rd NAND: $Y = \\overline{\\overline{A}\\cdot\\overline{B}} = A + B$ (De Morgan's law).",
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
    questions: [
      {
        id: "m12_sub_1",
        group: "C",
        marks: 8,
        unitName: "Calculus",
        chapterName: "Definite Integrals",
        examSource: "NEB 2080 Model Question",
        question:
          "Evaluate the definite integral $\\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx$ using the reflection property of definite integrals, and find the area enclosed between the parabola $y^2 = 4ax$ and line $y = mx$.",
        subparts: [
          "(a) Prove property $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ and evaluate the trigonometric integral. [4 Marks]",
          "(b) Calculate the bounded area between $y^2 = 4ax$ and $y = mx$. [4 Marks]",
        ],
        markingScheme: [
          {
            component:
              "Proof of definite integral property $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$",
            marks: 1.5,
          },
          {
            component:
              "Adding $I + I$ to obtain $2I = \\int_0^{\\pi/2} 1 dx \\implies I = \\frac{\\pi}{4}$",
            marks: 2.5,
          },
          {
            component:
              "Finding points of intersection $(0,0)$ and $\\left(\\frac{4a}{m^2}, \\frac{4a}{m}\\right)$",
            marks: 1,
          },
          {
            component:
              "Integrating $\\int_0^{4a/m^2} [2\\sqrt{a}\\sqrt{x} - mx] dx = \\frac{8a^2}{3m^3}$",
            marks: 3,
          },
        ],
        modelSolutionOutline: [
          "Let $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx$ (Eq. 1).",
          "Apply $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$: $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin(\\pi/2 - x)}}{\\sqrt{\\sin(\\pi/2 - x)} + \\sqrt{\\cos(\\pi/2 - x)}} dx = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}} dx$ (Eq. 2).",
          "Add Eq. 1 & 2: $2I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x} + \\sqrt{\\cos x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx = \\int_0^{\\pi/2} 1 dx = [x]_0^{\\pi/2} = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.",
          "Area intersection: $y = mx \\implies (mx)^2 = 4ax \\implies x(m^2 x - 4a) = 0 \\implies x_1 = 0, x_2 = \\frac{4a}{m^2}$.",
          "Area $A = \\int_0^{4a/m^2} (\\sqrt{4ax} - mx) dx = \\left[ 2\\sqrt{a} \\frac{x^{3/2}}{3/2} - \\frac{m x^2}{2} \\right]_0^{4a/m^2} = \\frac{4}{3}\\sqrt{a}\\left(\\frac{4a}{m^2}\\right)^{3/2} - \\frac{m}{2}\\left(\\frac{4a}{m^2}\\right)^2 = \\frac{8a^2}{3m^3}\\text{ sq units}$.",
        ],
      },
      {
        id: "m12_sub_2",
        group: "B",
        marks: 5,
        unitName: "Vectors",
        chapterName: "Vectors in 3D",
        examSource: "NEB 2079 Board Examination",
        question:
          "Prove by vector method that the perpendicular bisectors of the sides of a triangle are concurrent.",
        markingScheme: [
          {
            component:
              "Setting origin at circumcenter $O$ with position vectors $\\vec{a}, \\vec{b}, \\vec{c}$",
            marks: 1.5,
          },
          {
            component:
              "Writing condition $|\\vec{a}| = |\\vec{b}| = |\\vec{c}| = R$",
            marks: 1.5,
          },
          {
            component:
              "Demonstrating third bisector orthogonality $(\\vec{c} - \\vec{b})\\cdot \\frac{\\vec{b}+\\vec{c}}{2} = 0$",
            marks: 2,
          },
        ],
        modelSolutionOutline: [
          "Let $O$ be intersection of perpendicular bisectors of sides $AB$ and $AC$. Set $O$ as origin.",
          "Let position vectors of vertices $A, B, C$ be $\\vec{a}, \\vec{b}, \\vec{c}$.",
          "Since $O$ lies on perpendicular bisector of $AB$, $OA = OB \\implies |\\vec{a}|^2 = |\\vec{b}|^2$.",
          "Since $O$ lies on perpendicular bisector of $AC$, $OA = OC \\implies |\\vec{a}|^2 = |\\vec{c}|^2$.",
          "Therefore, $|\\vec{b}|^2 = |\\vec{c}|^2 \\implies |\\vec{b}|^2 - |\\vec{c}|^2 = 0 \\implies (\\vec{b} - \\vec{c})\\cdot(\\vec{b} + \\vec{c}) = 0$.",
          "This implies $(\\vec{b} - \\vec{c})\\cdot \\left(\\frac{\\vec{b} + \\vec{c}}{2} - \\vec{0}\\right) = 0$, meaning the line from $O$ to midpoint of $BC$ is perpendicular to $BC$. Thus all three perpendicular bisectors are concurrent at $O$ (circumcentre).",
        ],
      },
    ],
  },

  // ==========================================
  // ACCOUNTING GRADE 12
  // ==========================================
  Accounting_12: {
    subject: "Accounting",
    grade: 12,
    questions: [
      {
        id: "acc12_sub_1",
        group: "C",
        marks: 8,
        unitName: "Financial Statement Analysis",
        chapterName: "Cash Flow Statement",
        examSource: "NEB 2080 Model Question",
        question:
          "Prepare a Cash Flow Statement according to Nepal Accounting Standards (NAS 07 / Indirect Method) from the comparative balance sheet and income statement of Himalayan Traders Ltd.",
        markingScheme: [
          {
            component:
              "Cash Flow from Operating Activities (CFO) including working capital changes",
            marks: 4,
          },
          {
            component:
              "Cash Flow from Investing Activities (CFI) fixed asset purchases/sales",
            marks: 2,
          },
          {
            component:
              "Cash Flow from Financing Activities (CFF) share issue/dividend",
            marks: 1,
          },
          {
            component:
              "Reconciliation of Net Increase with Opening & Closing Cash balance",
            marks: 1,
          },
        ],
        modelSolutionOutline: [
          "Part A: Cash Flows from Operating Activities: Start with Net Profit Before Tax $\\to$ Add non-cash expenses (Depreciation) $\\to$ Adjust Working Capital (Add decrease in Current Assets, Add increase in Current Liabilities; Deduct increase in CA, Deduct decrease in CL) $\\to$ Less Tax Paid.",
          "Part B: Cash Flows from Investing Activities: Outflow for Purchase of Plant & Machinery $\\to$ Inflow from Sale of Old Equipment / Investment.",
          "Part C: Cash Flows from Financing Activities: Inflow from Issue of Equity Shares / Debentures $\\to$ Outflow for Repayment of Loans and Dividend Paid.",
          "Net Cash Flow = (A + B + C). Add Opening Cash and Bank Balance to verify exact match with Closing Balance on Balance Sheet.",
        ],
      },
    ],
  },
};

/**
 * Retrieve subjective question bank for a given subject and grade.
 */
export function getSubjectiveBank(
  subject: string,
  grade: number,
): SubjectSubjectiveBank | null {
  const key = `${subject}_${grade}`;
  return subjectiveQuestionBanks[key] || null;
}

/**
 * Check if subjective questions exist for a subject and grade.
 */
export function hasSubjectiveQuestions(
  subject: string,
  grade: number,
): boolean {
  return Boolean(getSubjectiveBank(subject, grade));
}
