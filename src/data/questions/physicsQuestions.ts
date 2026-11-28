import { Question } from "../../types/question";

export const physicsQuestions: Question[] = [
  // ==========================================
  // GRADE 11 PHYSICS (30 QUESTIONS)
  // ==========================================
  {
    id: "phy-11-01",
    grade: 11,
    subject: "Physics",
    topic: "Vectors",
    difficulty: "Easy",
    question:
      "Two forces of magnitudes $6\\text{ N}$ and $8\\text{ N}$ act at right angles to each other. What is the magnitude of their resultant force?",
    options: [
      { id: "A", text: "$14\\text{ N}$" },
      { id: "B", text: "$10\\text{ N}$" },
      { id: "C", text: "$2\\text{ N}$" },
      { id: "D", text: "$48\\text{ N}$" },
    ],
    correctAnswer: "B",
    explanation:
      "For two orthogonal vectors $\\vec{A}$ and $\\vec{B}$, the resultant magnitude is $R = \\sqrt{A^2 + B^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-02",
    grade: 11,
    subject: "Physics",
    topic: "Kinematics",
    difficulty: "Medium",
    question:
      "A projectile is launched from ground level at an angle $\\theta = 30^\\circ$ with an initial velocity $u = 40\\text{ m/s}$. Taking $g = 10\\text{ m/s}^2$, what is the maximum height attained?",
    options: [
      { id: "A", text: "$20\\text{ m}$" },
      { id: "B", text: "$40\\text{ m}$" },
      { id: "C", text: "$60\\text{ m}$" },
      { id: "D", text: "$80\\text{ m}$" },
    ],
    correctAnswer: "A",
    explanation:
      "Maximum height of a projectile is given by $H = \\frac{u^2 \\sin^2\\theta}{2g} = \\frac{40^2 \\times (\\sin 30^\\circ)^2}{2 \\times 10} = \\frac{1600 \\times 0.25}{20} = 20\\text{ m}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-03",
    grade: 11,
    subject: "Physics",
    topic: "Work, Energy and Power",
    difficulty: "Easy",
    question:
      "If the linear momentum of an object is doubled while keeping its mass constant, its kinetic energy increases by:",
    options: [
      { id: "A", text: "$100\\%$" },
      { id: "B", text: "$200\\%$" },
      { id: "C", text: "$300\\%$" },
      { id: "D", text: "$400\\%$" },
    ],
    correctAnswer: "C",
    explanation:
      "Kinetic energy $K = \\frac{p^2}{2m}$. If $p$ is doubled ($p' = 2p$), $K' = \\frac{(2p)^2}{2m} = 4K$. Percentage increase is $\\frac{4K - K}{K} \\times 100\\% = 300\\%$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-04",
    grade: 11,
    subject: "Physics",
    topic: "Gravitation",
    difficulty: "Medium",
    question:
      "At what altitude above the surface of the Earth will the acceleration due to gravity become $\\frac{g}{4}$, where $R$ is the Earth's radius?",
    options: [
      { id: "A", text: "$h = R/2$" },
      { id: "B", text: "$h = R$" },
      { id: "C", text: "$h = 2R$" },
      { id: "D", text: "$h = 4R$" },
    ],
    correctAnswer: "B",
    explanation:
      "At altitude $h$, $g' = g \\left(\\frac{R}{R+h}\\right)^2$. Setting $g' = \\frac{g}{4}$ gives $\\frac{R}{R+h} = \\frac{1}{2} \\implies h = R$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-05",
    grade: 11,
    subject: "Physics",
    topic: "Elasticity",
    difficulty: "Hard",
    question:
      "A wire of Young's modulus $Y$ and cross-sectional area $A$ is stretched by a force $F$ producing elongation $\\Delta L$. The elastic potential energy stored per unit volume in the wire is:",
    options: [
      {
        id: "A",
        text: "$\\frac{1}{2} \\times \\text{Stress} \\times \\text{Strain}$",
      },
      { id: "B", text: "$\\text{Stress} \\times \\text{Strain}$" },
      { id: "C", text: "$\\frac{1}{2} Y \\times (\\text{Stress})^2$" },
      { id: "D", text: "$\\frac{Y}{2 \\times \\text{Strain}}$" },
    ],
    correctAnswer: "A",
    explanation:
      "The energy density (energy stored per unit volume) in a stretched elastic wire is $u = \\frac{1}{2} \\times \\text{Stress} \\times \\text{Strain} = \\frac{1}{2} Y (\\text{Strain})^2 = \\frac{\\text{Stress}^2}{2Y}$.",
    marks: 1,
    source: "Conceptual Practice",
  },
  {
    id: "phy-11-06",
    grade: 11,
    subject: "Physics",
    topic: "Heat and Temperature",
    difficulty: "Easy",
    question:
      "At what temperature do the Celsius and Fahrenheit temperature scales indicate the exact same numerical value?",
    options: [
      { id: "A", text: "$0^\\circ$" },
      { id: "B", text: "$-40^\\circ$" },
      { id: "C", text: "$100^\\circ$" },
      { id: "D", text: "$-273^\\circ$" },
    ],
    correctAnswer: "B",
    explanation:
      "Using $\\frac{C}{5} = \\frac{F - 32}{9}$ and setting $C = F = x$: $\\frac{x}{5} = \\frac{x - 32}{9} \\implies 9x = 5x - 160 \\implies x = -40$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-07",
    grade: 11,
    subject: "Physics",
    topic: "Thermodynamics",
    difficulty: "Medium",
    question:
      "During an adiabatic expansion of an ideal gas, the thermodynamic work done by the gas is done entirely at the expense of its:",
    options: [
      { id: "A", text: "External heat reservoir" },
      { id: "B", text: "Internal energy" },
      { id: "C", text: "Surrounding atmospheric pressure" },
      { id: "D", text: "Entropy gradient" },
    ],
    correctAnswer: "B",
    explanation:
      "By the first law of thermodynamics, $dQ = dU + dW$. In an adiabatic process, $dQ = 0$, so $dW = -dU$. Therefore, work is accomplished strictly by reducing internal energy.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-08",
    grade: 11,
    subject: "Physics",
    topic: "Optics",
    difficulty: "Medium",
    question:
      "A convex lens of focal length $20\\text{ cm}$ is placed in contact with a concave lens of focal length $30\\text{ cm}$. What is the effective power of the combination?",
    options: [
      { id: "A", text: "$+1.67\\text{ D}$" },
      { id: "B", text: "$-1.67\\text{ D}$" },
      { id: "C", text: "$+5.0\\text{ D}$" },
      { id: "D", text: "$-5.0\\text{ D}$" },
    ],
    correctAnswer: "A",
    explanation:
      "Power $P_1 = \\frac{1}{0.20} = +5\\text{ D}$, $P_2 = -\\frac{1}{0.30} = -3.33\\text{ D}$. Total power $P = P_1 + P_2 = 5 - 3.33 = +1.67\\text{ D}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-11",
    grade: 11,
    subject: "Physics",
    topic: "Physical Quantities",
    difficulty: "Medium",
    question:
      "If a physical quantity is given by $Z = \\frac{A^2 B^{1/2}}{C^3}$ and the percentage errors in $A$, $B$, and $C$ are $1\\%$, $4\\%$, and $2\\%$ respectively, what is the maximum percentage error in $Z$?",
    options: [
      { id: "A", text: "$6\\%$" },
      { id: "B", text: "$10\\%$" },
      { id: "C", text: "$2\\%$" },
      { id: "D", text: "$12\\%$" },
    ],
    correctAnswer: "B",
    explanation:
      "Maximum fractional error adds every term positively: $\\frac{\\Delta Z}{Z}\\% = 2(1\\%) + \\frac{1}{2}(4\\%) + 3(2\\%) = 2\\% + 2\\% + 6\\% = 10\\%$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-12",
    grade: 11,
    subject: "Physics",
    topic: "Physical Quantities",
    difficulty: "Easy",
    question:
      "Which of the following pairs of physical quantities share the exact same dimensional formula $[ML^2T^{-1}]$?",
    options: [
      { id: "A", text: "Work and Torque" },
      { id: "B", text: "Planck's constant and Angular momentum" },
      { id: "C", text: "Pressure and Young's modulus" },
      { id: "D", text: "Impulse and Linear momentum" },
    ],
    correctAnswer: "B",
    explanation:
      "Planck's constant $h = E/f \\implies [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$, and Angular momentum $L = mvr \\implies [M][LT^{-1}][L] = [ML^2T^{-1}]$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-13",
    grade: 11,
    subject: "Physics",
    topic: "Vectors",
    difficulty: "Medium",
    question:
      "For what value of $k$ are the vectors $\\vec{A} = 2\\hat{i} + 3\\hat{j} - \\hat{k}$ and $\\vec{B} = 4\\hat{i} - 2\\hat{j} + k\\hat{k}$ mutually perpendicular?",
    options: [
      { id: "A", text: "$2$" },
      { id: "B", text: "$-2$" },
      { id: "C", text: "$4$" },
      { id: "D", text: "$14$" },
    ],
    correctAnswer: "A",
    explanation:
      "Two non-zero vectors are perpendicular when $\\vec{A}\\cdot\\vec{B} = 0$: $(2)(4) + (3)(-2) + (-1)(k) = 8 - 6 - k = 0 \\implies k = 2$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-14",
    grade: 11,
    subject: "Physics",
    topic: "Kinematics",
    difficulty: "Medium",
    question:
      "A particle starts from rest with uniform acceleration and covers $15\\text{ m}$ in the $4^{\\text{th}}$ second of its motion. What is its acceleration?",
    options: [
      { id: "A", text: "$3.75\\text{ m/s}^2$" },
      { id: "B", text: "$4.29\\text{ m/s}^2$" },
      { id: "C", text: "$5.0\\text{ m/s}^2$" },
      { id: "D", text: "$2.5\\text{ m/s}^2$" },
    ],
    correctAnswer: "B",
    explanation:
      "Distance in the $n^{\\text{th}}$ second from rest ($u=0$) is $s_n = \\frac{a}{2}(2n - 1)$. Here $15 = \\frac{a}{2}(2\\times 4 - 1) = 3.5a \\implies a = \\frac{30}{7} \\approx 4.29\\text{ m/s}^2$.",
    marks: 1,
    source: "Conceptual Practice",
  },
  {
    id: "phy-11-15",
    grade: 11,
    subject: "Physics",
    topic: "Laws of Motion",
    difficulty: "Medium",
    question:
      "Two masses $6\\text{ kg}$ and $4\\text{ kg}$ hang over a smooth massless pulley (Atwood machine). Taking $g = 10\\text{ m/s}^2$, the tension in the string is:",
    options: [
      { id: "A", text: "$24\\text{ N}$" },
      { id: "B", text: "$48\\text{ N}$" },
      { id: "C", text: "$50\\text{ N}$" },
      { id: "D", text: "$100\\text{ N}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Tension in an Atwood machine is $T = \\frac{2 m_1 m_2 g}{m_1 + m_2} = \\frac{2 \\times 6 \\times 4 \\times 10}{6 + 4} = \\frac{480}{10} = 48\\text{ N}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-16",
    grade: 11,
    subject: "Physics",
    topic: "Circular Motion",
    difficulty: "Hard",
    question:
      "A bucket of water is whirled in a vertical circle of radius $1.0\\text{ m}$. What is the minimum speed required at the highest point so that water does not spill ($g = 9.8\\text{ m/s}^2$)?",
    options: [
      { id: "A", text: "$\\sqrt{9.8}\\text{ m/s}$" },
      { id: "B", text: "$\\sqrt{19.6}\\text{ m/s}$" },
      { id: "C", text: "$\\sqrt{49.0}\\text{ m/s}$" },
      { id: "D", text: "$9.8\\text{ m/s}$" },
    ],
    correctAnswer: "A",
    explanation:
      "At the top of a vertical circle, normal reaction $N = \\frac{mv^2}{r} - mg \\ge 0$, so minimum critical speed at the top is $v_{\\min} = \\sqrt{rg} = \\sqrt{1.0 \\times 9.8} = \\sqrt{9.8}\\text{ m/s}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-17",
    grade: 11,
    subject: "Physics",
    topic: "Work, Energy and Power",
    difficulty: "Medium",
    question:
      "A ball is dropped from a height of $16\\text{ m}$ onto a horizontal floor. If the coefficient of restitution is $e = 0.5$, to what height does it rebound after the first bounce?",
    options: [
      { id: "A", text: "$8\\text{ m}$" },
      { id: "B", text: "$4\\text{ m}$" },
      { id: "C", text: "$2\\text{ m}$" },
      { id: "D", text: "$1\\text{ m}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Height after $n$ bounces is $h_n = e^{2n} h_0$. For $n = 1$: $h_1 = (0.5)^2 \\times 16 = 0.25 \\times 16 = 4\\text{ m}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-18",
    grade: 11,
    subject: "Physics",
    topic: "Gravitation",
    difficulty: "Medium",
    question:
      "If the orbital speed of an artificial satellite revolving very close to Earth's surface is $v_o$, the escape velocity from Earth's surface is:",
    options: [
      { id: "A", text: "$v_o$" },
      { id: "B", text: "$\\sqrt{2}\\,v_o$" },
      { id: "C", text: "$2\\,v_o$" },
      { id: "D", text: "$v_o / \\sqrt{2}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Surface orbital speed is $v_o = \\sqrt{gR}$ and escape speed is $v_e = \\sqrt{2gR} = \\sqrt{2}\\,v_o$ ($\\approx 11.2\\text{ km/s}$ vs. $7.9\\text{ km/s}$).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-19",
    grade: 11,
    subject: "Physics",
    topic: "Elasticity",
    difficulty: "Medium",
    question:
      "Two wires of identical material have lengths in the ratio $1:2$ and diameters in the ratio $2:1$. When stretched by the same force, the ratio of their elongations $\\Delta L_1 : \\Delta L_2$ is:",
    options: [
      { id: "A", text: "$1 : 8$" },
      { id: "B", text: "$8 : 1$" },
      { id: "C", text: "$1 : 2$" },
      { id: "D", text: "$2 : 1$" },
    ],
    correctAnswer: "A",
    explanation:
      "$\\Delta L = \\frac{F L}{A Y} = \\frac{4 F L}{\\pi d^2 Y} \\propto \\frac{L}{d^2}$. Thus $\\frac{\\Delta L_1}{\\Delta L_2} = \\left(\\frac{L_1}{L_2}\\right)\\left(\\frac{d_2}{d_1}\\right)^2 = \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-20",
    grade: 11,
    subject: "Physics",
    topic: "Thermal Expansion",
    difficulty: "Medium",
    question:
      "A brass pendulum clock keeps exact time at $20^\\circ\\text{C}$. If the ambient temperature rises to $40^\\circ\\text{C}$ ($\\alpha = 2 \\times 10^{-5}\\text{ K}^{-1}$), the clock will:",
    options: [
      { id: "A", text: "Gain time because length increases" },
      { id: "B", text: "Lose time by $\\frac{\\Delta T}{T} = 2 \\times 10^{-4}$" },
      { id: "C", text: "Lose time by $\\frac{\\Delta T}{T} = 4 \\times 10^{-4}$" },
      { id: "D", text: "Show no change in timekeeping" },
    ],
    correctAnswer: "B",
    explanation:
      "Fractional period increase is $\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha \\Delta\\theta = \\frac{1}{2}(2\\times 10^{-5})(20) = 2\\times 10^{-4}$. Longer period makes the clock run slow (lose time).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-21",
    grade: 11,
    subject: "Physics",
    topic: "Calorimetry",
    difficulty: "Medium",
    question:
      "Why do steam burns at $100^\\circ\\text{C}$ cause far more severe tissue damage than boiling water at $100^\\circ\\text{C}$?",
    options: [
      { id: "A", text: "Steam has a higher specific heat capacity than water" },
      { id: "B", text: "Steam carries an additional $2.26 \\times 10^6\\text{ J/kg}$ of latent heat of vaporization" },
      { id: "C", text: "Steam has higher density than liquid water" },
      { id: "D", text: "Steam temperature exceeds $100^\\circ\\text{C}$ at $1\\text{ atm}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Upon condensing on skin at $100^\\circ\\text{C}$, each gram of steam releases $540\\text{ cal}$ ($2.26\\text{ kJ}$) of latent heat of vaporization before even cooling down from $100^\\circ\\text{C}$.",
    marks: 1,
    source: "Conceptual Practice",
  },
  {
    id: "phy-11-22",
    grade: 11,
    subject: "Physics",
    topic: "Hygrometry and Heat Transfer",
    difficulty: "Medium",
    question:
      "Two metallic slabs of identical thickness and cross-section with thermal conductivities $k_1$ and $k_2$ are joined in series. Their equivalent thermal conductivity is:",
    options: [
      { id: "A", text: "$\\frac{k_1 + k_2}{2}$" },
      { id: "B", text: "$\\sqrt{k_1 k_2}$" },
      { id: "C", text: "$\\frac{2 k_1 k_2}{k_1 + k_2}$" },
      { id: "D", text: "$k_1 + k_2$" },
    ],
    correctAnswer: "C",
    explanation:
      "In series, thermal resistances add: $\\frac{2L}{k_{\\text{eq}} A} = \\frac{L}{k_1 A} + \\frac{L}{k_2 A} \\implies k_{\\text{eq}} = \\frac{2 k_1 k_2}{k_1 + k_2}$ (harmonic mean).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-23",
    grade: 11,
    subject: "Physics",
    topic: "Hygrometry and Heat Transfer",
    difficulty: "Medium",
    question:
      "If the absolute Kelvin temperature of an ideal blackbody is doubled ($T \\to 2T$), its peak emitted wavelength $\\lambda_m$ and total radiated power $E$ become respectively:",
    options: [
      { id: "A", text: "$\\lambda_m / 2$ and $16E$" },
      { id: "B", text: "$2\\lambda_m$ and $16E$" },
      { id: "C", text: "$\\lambda_m / 2$ and $4E$" },
      { id: "D", text: "$\\lambda_m / 4$ and $8E$" },
    ],
    correctAnswer: "A",
    explanation:
      "By Wien's displacement law ($\\lambda_m T = b$), doubling $T$ halves $\\lambda_m$. By Stefan–Boltzmann law ($E = \\sigma T^4$), doubling $T$ multiplies power by $2^4 = 16$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-24",
    grade: 11,
    subject: "Physics",
    topic: "Kinetic Theory of Gases",
    difficulty: "Easy",
    question:
      "At the same temperature, hydrogen ($\\text{H}_2$, $M=2$) and oxygen ($\\text{O}_2$, $M=32$) gases are held in separate containers. The ratio of their root-mean-square molecular speeds $v_{\\text{rms}}(\\text{H}_2) : v_{\\text{rms}}(\\text{O}_2)$ is:",
    options: [
      { id: "A", text: "$1 : 4$" },
      { id: "B", text: "$4 : 1$" },
      { id: "C", text: "$16 : 1$" },
      { id: "D", text: "$1 : 1$" },
    ],
    correctAnswer: "B",
    explanation:
      "Since $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\propto \\frac{1}{\\sqrt{M}}$ at constant $T$, $\\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4:1$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-25",
    grade: 11,
    subject: "Physics",
    topic: "Optics",
    difficulty: "Medium",
    question:
      "A prism has a refracting angle $A = 60^\\circ$ and produces a minimum deviation of $\\delta_m = 30^\\circ$. What is the refractive index of the prism material?",
    options: [
      { id: "A", text: "$\\sqrt{2}$" },
      { id: "B", text: "$\\sqrt{3}$" },
      { id: "C", text: "$1.5$" },
      { id: "D", text: "$2/\\sqrt{3}$" },
    ],
    correctAnswer: "A",
    explanation:
      "$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.414$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-26",
    grade: 11,
    subject: "Physics",
    topic: "Optics",
    difficulty: "Hard",
    question:
      "An equiconvex glass lens ($\\mu_g = 1.5$) has focal length $20\\text{ cm}$ in air. When immersed completely in water ($\\mu_w = 4/3$), its new focal length becomes:",
    options: [
      { id: "A", text: "$20\\text{ cm}$" },
      { id: "B", text: "$40\\text{ cm}$" },
      { id: "C", text: "$60\\text{ cm}$" },
      { id: "D", text: "$80\\text{ cm}$" },
    ],
    correctAnswer: "D",
    explanation:
      "By Lens Maker's formula, $f \\propto \\frac{1}{\\mu_{\\text{rel}} - 1}$. $\\frac{f_w}{f_a} = \\frac{1.5 - 1}{(1.5 / (4/3)) - 1} = \\frac{0.5}{1.125 - 1} = \\frac{0.5}{0.125} = 4 \\implies f_w = 4 \\times 20 = 80\\text{ cm}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-27",
    grade: 11,
    subject: "Physics",
    topic: "Electrostatics",
    difficulty: "Medium",
    question:
      "An electric dipole of moment $p$ sits inside a uniform electric field $E$. At what angle $\\theta$ between $\\vec{p}$ and $\\vec{E}$ is the dipole in stable equilibrium?",
    options: [
      { id: "A", text: "$0^\\circ$ (minimum potential energy $U = -pE$)" },
      { id: "B", text: "$90^\\circ$ (maximum torque $\\tau = pE$)" },
      { id: "C", text: "$180^\\circ$ (maximum potential energy $U = +pE$)" },
      { id: "D", text: "$45^\\circ$" },
    ],
    correctAnswer: "A",
    explanation:
      "Torque $\\tau = pE\\sin\\theta$ vanishes at both $0^\\circ$ and $180^\\circ$, but potential energy $U = -pE\\cos\\theta$ is minimum ($-pE$) only at $\\theta = 0^\\circ$, giving stable equilibrium.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-28",
    grade: 11,
    subject: "Physics",
    topic: "Electrostatics",
    difficulty: "Hard",
    question:
      "A hollow metallic sphere of radius $10\\text{ cm}$ is charged to a surface potential of $100\\text{ V}$. What is the electric potential and electric field intensity at the center of the sphere?",
    options: [
      { id: "A", text: "$V = 0\\text{ V}, E = 0$" },
      { id: "B", text: "$V = 100\\text{ V}, E = 0$" },
      { id: "C", text: "$V = 100\\text{ V}, E = 1000\\text{ V/m}$" },
      { id: "D", text: "$V = 10\\text{ V}, E = 0$" },
    ],
    correctAnswer: "B",
    explanation:
      "Inside a hollow charged spherical conductor, Gauss's law gives $E = 0$ everywhere; since $E = -dV/dr = 0$, potential remains constant throughout the interior equal to surface potential $100\\text{ V}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-11-29",
    grade: 11,
    subject: "Physics",
    topic: "Nuclear and Particle Physics",
    difficulty: "Easy",
    question:
      "According to the Standard Model quark structure, a proton and a neutron consist respectively of:",
    options: [
      { id: "A", text: "Proton: $uud$, Neutron: $udd$" },
      { id: "B", text: "Proton: $udd$, Neutron: $uud$" },
      { id: "C", text: "Proton: $uuu$, Neutron: $ddd$" },
      { id: "D", text: "Proton: $ud$, Neutron: $dd$" },
    ],
    correctAnswer: "A",
    explanation:
      "Up quark has charge $+\\frac{2}{3}e$ and Down quark has $-\\frac{1}{3}e$. Thus $uud = \\frac{2}{3}+\\frac{2}{3}-\\frac{1}{3} = +1e$ (proton) and $udd = \\frac{2}{3}-\\frac{1}{3}-\\frac{1}{3} = 0$ (neutron).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-11-30",
    grade: 11,
    subject: "Physics",
    topic: "Astrophysics and Cosmology",
    difficulty: "Medium",
    question:
      "The Chandrasekhar limit—the maximum mass a stable white dwarf star supported by electron degeneracy pressure can have before collapsing into a neutron star or black hole—is approximately:",
    options: [
      { id: "A", text: "$0.5\\,M_\\odot$" },
      { id: "B", text: "$1.4\\,M_\\odot$" },
      { id: "C", text: "$3.2\\,M_\\odot$" },
      { id: "D", text: "$10\\,M_\\odot$" },
    ],
    correctAnswer: "B",
    explanation:
      "Subrahmanyan Chandrasekhar proved that any degenerate white dwarf exceeding $1.4$ solar masses ($1.4\\,M_\\odot$) undergoes gravitational collapse.",
    marks: 1,
    source: "NEB Model",
  },

  // ==========================================
  // GRADE 12 PHYSICS (30 QUESTIONS)
  // ==========================================
  {
    id: "phy-12-01",
    grade: 12,
    subject: "Physics",
    topic: "Rotational Dynamics",
    difficulty: "Medium",
    question:
      "A solid sphere and a hollow cylinder of equal mass $M$ and radius $R$ roll down an inclined plane without slipping. Which reaches the bottom first?",
    options: [
      { id: "A", text: "The hollow cylinder" },
      { id: "B", text: "The solid sphere" },
      { id: "C", text: "Both reach simultaneously" },
      { id: "D", text: "Depends on the angle of inclination" },
    ],
    correctAnswer: "B",
    explanation:
      "Acceleration along incline is $a = \\frac{g \\sin\\theta}{1 + I/(MR^2)}$. For solid sphere, $k^2/R^2 = 2/5 = 0.4$; for hollow cylinder, $k^2/R^2 = 1.0$. Smaller moment of inertia ratio produces higher linear acceleration.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-02",
    grade: 12,
    subject: "Physics",
    topic: "Periodic Motion",
    difficulty: "Easy",
    question:
      "In Simple Harmonic Motion (SHM), when the displacement of the particle is half of its amplitude ($y = A/2$), the ratio of its kinetic energy to potential energy is:",
    options: [
      { id: "A", text: "$1:1$" },
      { id: "B", text: "$3:1$" },
      { id: "C", text: "$1:3$" },
      { id: "D", text: "$2:1$" },
    ],
    correctAnswer: "B",
    explanation:
      "$U = \\frac{1}{2}m\\omega^2 (A/2)^2 = \\frac{1}{8}m\\omega^2 A^2$ and total $E = \\frac{1}{2}m\\omega^2 A^2$. Thus $K = E - U = \\frac{3}{8}m\\omega^2 A^2$, giving $K:U = 3:1$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-03",
    grade: 12,
    subject: "Physics",
    topic: "Current Electricity",
    difficulty: "Medium",
    question:
      "A potentiometer wire of length $10\\text{ m}$ has a resistance of $20\\text{ }\\Omega$. It is connected in series with a battery of EMF $2.5\\text{ V}$ and internal resistance $5\\text{ }\\Omega$. What is the potential gradient along the wire?",
    options: [
      { id: "A", text: "$0.2\\text{ V/m}$" },
      { id: "B", text: "$0.02\\text{ V/m}$" },
      { id: "C", text: "$0.1\\text{ V/m}$" },
      { id: "D", text: "$0.05\\text{ V/m}$" },
    ],
    correctAnswer: "A",
    explanation:
      "Current $I = \\frac{2.5}{20 + 5} = 0.1\\text{ A}$. Drop across wire $V = I R = 0.1 \\times 20 = 2.0\\text{ V}$. Potential gradient $k = \\frac{2.0\\text{ V}}{10\\text{ m}} = 0.2\\text{ V/m}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-04",
    grade: 12,
    subject: "Physics",
    topic: "Magnetic Field",
    difficulty: "Medium",
    question:
      "A charged particle enters a uniform magnetic field perpendicularly with velocity $v$. The kinetic energy of the charged particle in the magnetic field:",
    options: [
      { id: "A", text: "Increases linearly with distance" },
      { id: "B", text: "Remains strictly constant" },
      { id: "C", text: "Decreases exponentially" },
      { id: "D", text: "Oscillates sinusoidally" },
    ],
    correctAnswer: "B",
    explanation:
      "The magnetic Lorentz force $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ is always perpendicular to $\\vec{v}$, so $\\vec{F}\\cdot\\vec{v} = 0$ and zero mechanical work is done.",
    marks: 1,
    source: "Conceptual Practice",
  },
  {
    id: "phy-12-05",
    grade: 12,
    subject: "Physics",
    topic: "Electromagnetic Induction",
    difficulty: "Hard",
    question:
      "When the current in an inductor of self-inductance $L = 2\\text{ H}$ decreases from $5\\text{ A}$ to $1\\text{ A}$ in $0.1\\text{ s}$, the magnitude of the induced EMF is:",
    options: [
      { id: "A", text: "$40\\text{ V}$" },
      { id: "B", text: "$80\\text{ V}$" },
      { id: "C", text: "$20\\text{ V}$" },
      { id: "D", text: "$10\\text{ V}$" },
    ],
    correctAnswer: "B",
    explanation:
      "$|e| = L\\left|\\frac{di}{dt}\\right| = 2 \\times \\frac{|1 - 5|}{0.1} = 2 \\times 40 = 80\\text{ V}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-06",
    grade: 12,
    subject: "Physics",
    topic: "Modern Physics",
    difficulty: "Easy",
    question:
      "What is the de Broglie wavelength associated with an electron accelerated through a potential difference of $100\\text{ V}$?",
    options: [
      { id: "A", text: "$0.123\\text{ nm}$" },
      { id: "B", text: "$1.227\\text{ nm}$" },
      { id: "C", text: "$12.27\\text{ nm}$" },
      { id: "D", text: "$0.012\\text{ nm}$" },
    ],
    correctAnswer: "A",
    explanation:
      "For an electron accelerated across $V$, $\\lambda = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{1.227}{10}\\text{ nm} \\approx 0.123\\text{ nm}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-07",
    grade: 12,
    subject: "Physics",
    topic: "Nuclear Physics",
    difficulty: "Medium",
    question:
      "The half-life of a radioactive isotope is $15\\text{ days}$. What fraction of the original sample remains undecayed after $45\\text{ days}$?",
    options: [
      { id: "A", text: "$1/4$" },
      { id: "B", text: "$1/6$" },
      { id: "C", text: "$1/8$" },
      { id: "D", text: "$1/16$" },
    ],
    correctAnswer: "C",
    explanation:
      "Number of half-lives $n = \\frac{45}{15} = 3$. Remaining fraction $\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-08",
    grade: 12,
    subject: "Physics",
    topic: "Semiconductor Devices",
    difficulty: "Easy",
    question:
      "In an intrinsic semiconductor at room temperature, when an acceptor trivalent impurity (such as Boron or Indium) is doped into pure Silicon, it creates:",
    options: [
      {
        id: "A",
        text: "An n-type semiconductor where electrons are majority carriers",
      },
      {
        id: "B",
        text: "A p-type semiconductor where holes are majority carriers",
      },
      { id: "C", text: "An intrinsic dielectric with zero conductance" },
      { id: "D", text: "A superconductor" },
    ],
    correctAnswer: "B",
    explanation:
      "Trivalent impurity atoms have 3 valence electrons, creating a deficiency (hole) in covalent bonds and producing a p-type semiconductor with holes as majority carriers.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-12",
    grade: 12,
    subject: "Physics",
    topic: "Rotational Dynamics",
    difficulty: "Medium",
    question:
      "A ballet dancer spins on smooth ice with arms outstretched and suddenly pulls her arms inward toward her body. Which physical quantity remains conserved and what happens to her rotational kinetic energy?",
    options: [
      { id: "A", text: "Angular momentum is conserved; rotational KE increases" },
      { id: "B", text: "Rotational KE is conserved; angular momentum decreases" },
      { id: "C", text: "Moment of inertia is conserved; angular velocity decreases" },
      { id: "D", text: "Both angular momentum and rotational KE stay unchanged" },
    ],
    correctAnswer: "A",
    explanation:
      "With zero external torque, $L = I\\omega$ stays constant. Pulling arms inward lowers $I$, raising $\\omega$. Since $K_{\\text{rot}} = \\frac{L^2}{2I}$, lowering $I$ increases $K_{\\text{rot}}$ via internal muscular work.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-13",
    grade: 12,
    subject: "Physics",
    topic: "Fluid Statics",
    difficulty: "Medium",
    question:
      "Two soap bubbles of radii $r_1 = 2\\text{ cm}$ and $r_2 = 5\\text{ cm}$ are connected at opposite ends of a narrow open glass tube. When the stopcock between them is opened:",
    options: [
      { id: "A", text: "Air flows from the smaller bubble into the larger bubble" },
      { id: "B", text: "Air flows from the larger bubble into the smaller bubble" },
      { id: "C", text: "Both bubbles equilibrate to equal radius $3.5\\text{ cm}$" },
      { id: "D", text: "No air flows because surface tension is equal" },
    ],
    correctAnswer: "A",
    explanation:
      "Excess pressure inside a soap bubble is $\\Delta P = \\frac{4T}{r}$, which is inversely proportional to radius. The smaller bubble has higher internal pressure and pushes air into the larger bubble.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-14",
    grade: 12,
    subject: "Physics",
    topic: "Fluid Statics",
    difficulty: "Medium",
    question:
      "Eight identical spherical raindrops each falling through air at terminal velocity $v$ coalesce to form one single large spherical drop. What is the new terminal velocity?",
    options: [
      { id: "A", text: "$2v$" },
      { id: "B", text: "$4v$" },
      { id: "C", text: "$8v$" },
      { id: "D", text: "$16v$" },
    ],
    correctAnswer: "B",
    explanation:
      "By volume conservation, $\\frac{4}{3}\\pi R^3 = 8\\left(\\frac{4}{3}\\pi r^3\\right) \\implies R = 2r$. Since terminal velocity $v_t \\propto r^2$, new speed is $v' = 2^2 v = 4v$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-15",
    grade: 12,
    subject: "Physics",
    topic: "Thermodynamics",
    difficulty: "Medium",
    question:
      "A Carnot heat engine operates between a hot reservoir at $327^\\circ\\text{C}$ and a cold sink at $27^\\circ\\text{C}$. What is its maximum possible thermal efficiency?",
    options: [
      { id: "A", text: "$91.7\\%$" },
      { id: "B", text: "$50.0\\%$" },
      { id: "C", text: "$25.0\\%$" },
      { id: "D", text: "$75.0\\%$" },
    ],
    correctAnswer: "B",
    explanation:
      "Convert to Kelvin: $T_1 = 327 + 273 = 600\\text{ K}$, $T_2 = 27 + 273 = 300\\text{ K}$. Efficiency $\\eta = 1 - \\frac{T_2}{T_1} = 1 - \\frac{300}{600} = 0.50 = 50\\%$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-16",
    grade: 12,
    subject: "Physics",
    topic: "Waves and Acoustics",
    difficulty: "Medium",
    question:
      "The ratio of the fundamental frequency of an open organ pipe of length $L$ to that of a closed organ pipe of the same length $L$ (neglecting end correction) is:",
    options: [
      { id: "A", text: "$1 : 2$" },
      { id: "B", text: "$2 : 1$" },
      { id: "C", text: "$1 : 4$" },
      { id: "D", text: "$3 : 2$" },
    ],
    correctAnswer: "B",
    explanation:
      "Open pipe fundamental $f_{\\text{open}} = \\frac{v}{2L}$, whereas closed pipe fundamental $f_{\\text{closed}} = \\frac{v}{4L}$. Thus $f_{\\text{open}} : f_{\\text{closed}} = 2 : 1$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-17",
    grade: 12,
    subject: "Physics",
    topic: "Waves and Acoustics",
    difficulty: "Medium",
    question:
      "In a resonance air-column tube experiment with a $512\\text{ Hz}$ tuning fork, the first and second resonance lengths are observed at $16.0\\text{ cm}$ and $50.0\\text{ cm}$. What is the speed of sound in air?",
    options: [
      { id: "A", text: "$327.7\\text{ m/s}$" },
      { id: "B", text: "$348.2\\text{ m/s}$" },
      { id: "C", text: "$332.0\\text{ m/s}$" },
      { id: "D", text: "$360.4\\text{ m/s}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Using $v = 2 f (l_2 - l_1)$ eliminates end correction: $v = 2 \\times 512 \\times (0.50 - 0.16) = 1024 \\times 0.34 = 348.16 \\approx 348.2\\text{ m/s}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-18",
    grade: 12,
    subject: "Physics",
    topic: "Wave Optics",
    difficulty: "Medium",
    question:
      "In Young's Double Slit Experiment, if the slit separation $d$ is halved and the distance to the screen $D$ is doubled, the fringe width $\\beta$ becomes:",
    options: [
      { id: "A", text: "Unchanged ($\\beta$)" },
      { id: "B", text: "Doubled ($2\\beta$)" },
      { id: "C", text: "Quadrupled ($4\\beta$)" },
      { id: "D", text: "Quartered ($\\beta/4$)" },
    ],
    correctAnswer: "C",
    explanation:
      "Fringe width $\\beta = \\frac{\\lambda D}{d}$. With $D' = 2D$ and $d' = d/2$, $\\beta' = \\frac{\\lambda (2D)}{d/2} = 4\\beta$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-19",
    grade: 12,
    subject: "Physics",
    topic: "Wave Optics",
    difficulty: "Easy",
    question:
      "Light reflects off a glass plate of refractive index $\\mu = \\sqrt{3}$ and is found to be completely plane polarized. What is the angle of incidence (Brewster angle) and the angle between reflected and refracted rays?",
    options: [
      { id: "A", text: "$30^\\circ$ and $90^\\circ$" },
      { id: "B", text: "$60^\\circ$ and $90^\\circ$" },
      { id: "C", text: "$45^\\circ$ and $60^\\circ$" },
      { id: "D", text: "$60^\\circ$ and $120^\\circ$" },
    ],
    correctAnswer: "B",
    explanation:
      "By Brewster's law, $\\tan i_p = \\mu = \\sqrt{3} \\implies i_p = 60^\\circ$. At the polarizing angle, the reflected and refracted rays are always perpendicular ($90^\\circ$).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-20",
    grade: 12,
    subject: "Physics",
    topic: "Current Electricity",
    difficulty: "Hard",
    question:
      "A copper wire of resistance $10\\,\\Omega$ is uniformly drawn out until its length becomes $3$ times its original length (at constant volume). Its new resistance is:",
    options: [
      { id: "A", text: "$30\\,\\Omega$" },
      { id: "B", text: "$60\\,\\Omega$" },
      { id: "C", text: "$90\\,\\Omega$" },
      { id: "D", text: "$3.33\\,\\Omega$" },
    ],
    correctAnswer: "C",
    explanation:
      "Stretching at constant volume ($V = AL$) gives $R_{\\text{new}} = n^2 R_{\\text{old}} = 3^2 \\times 10\\,\\Omega = 90\\,\\Omega$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-21",
    grade: 12,
    subject: "Physics",
    topic: "Thermoelectricity",
    difficulty: "Medium",
    question:
      "In a thermocouple with cold junction at $20^\\circ\\text{C}$, the neutral temperature is found to be $270^\\circ\\text{C}$. At what hot-junction temperature does the thermo-EMF reverse polarity (inversion temperature)?",
    options: [
      { id: "A", text: "$290^\\circ\\text{C}$" },
      { id: "B", text: "$520^\\circ\\text{C}$" },
      { id: "C", text: "$540^\\circ\\text{C}$" },
      { id: "D", text: "$560^\\circ\\text{C}$" },
    ],
    correctAnswer: "B",
    explanation:
      "The neutral temperature is halfway between cold and inversion temperatures: $\\theta_n = \\frac{\\theta_c + \\theta_i}{2} \\implies \\theta_i = 2\\theta_n - \\theta_c = 2(270) - 20 = 520^\\circ\\text{C}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-22",
    grade: 12,
    subject: "Physics",
    topic: "Magnetic Field",
    difficulty: "Medium",
    question:
      "The Hall effect experiment is performed on a thin rectangular wafer carrying steady current in a transverse magnetic field. This experiment uniquely determines:",
    options: [
      { id: "A", text: "Only the magnetic permeability of the wafer" },
      { id: "B", text: "Both the sign and number density of charge carriers" },
      { id: "C", text: "Only the atomic mass of the semiconductor" },
      { id: "D", text: "The Curie temperature of the crystal" },
    ],
    correctAnswer: "B",
    explanation:
      "Transverse Hall voltage $V_H = \\frac{BI}{nqt}$ flips polarity depending on carrier charge sign ($+$ holes vs. $-$ electrons) and directly yields carrier density $n$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-23",
    grade: 12,
    subject: "Physics",
    topic: "Earth Magnetism and Materials",
    difficulty: "Medium",
    question:
      "At a particular location on Earth, the horizontal component of Earth's magnetic field equals its vertical component ($B_H = B_V$). What is the angle of dip $\\delta$ there?",
    options: [
      { id: "A", text: "$0^\\circ$" },
      { id: "B", text: "$30^\\circ$" },
      { id: "C", text: "$45^\\circ$" },
      { id: "D", text: "$90^\\circ$" },
    ],
    correctAnswer: "C",
    explanation:
      "$\\tan\\delta = \\frac{B_V}{B_H} = 1 \\implies \\delta = 45^\\circ$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-24",
    grade: 12,
    subject: "Physics",
    topic: "Earth Magnetism and Materials",
    difficulty: "Easy",
    question:
      "Which class of magnetic materials has small negative susceptibility ($\\chi < 0$) independent of temperature and is repelled by strong magnetic poles (e.g., Bismuth, Copper, Water)?",
    options: [
      { id: "A", text: "Paramagnetic" },
      { id: "B", text: "Ferromagnetic" },
      { id: "C", text: "Diamagnetic" },
      { id: "D", text: "Ferrimagnetic" },
    ],
    correctAnswer: "C",
    explanation:
      "Diamagnetic substances acquire weak induced magnetization opposing the applied field ($-1 \\le \\chi < 0$, $\\mu_r < 1$) and are weakly repelled from stronger to weaker field regions.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-25",
    grade: 12,
    subject: "Physics",
    topic: "Alternating Current",
    difficulty: "Medium",
    question:
      "An AC mains voltage is rated at $220\\text{ V}, 50\\text{ Hz}$. What is the peak voltage and how many times per second does the current become zero?",
    options: [
      { id: "A", text: "$220\\text{ V}$ peak, $50$ times/s" },
      { id: "B", text: "$311\\text{ V}$ peak, $100$ times/s" },
      { id: "C", text: "$155\\text{ V}$ peak, $100$ times/s" },
      { id: "D", text: "$311\\text{ V}$ peak, $50$ times/s" },
    ],
    correctAnswer: "B",
    explanation:
      "Mains ratings are RMS values: $V_0 = \\sqrt{2}\\,V_{\\text{rms}} = 1.414 \\times 220 \\approx 311\\text{ V}$. A $50\\text{ Hz}$ sine wave crosses zero twice every cycle ($100$ times/s).",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-26",
    grade: 12,
    subject: "Physics",
    topic: "Electromagnetic Waves",
    difficulty: "Medium",
    question:
      "A plane electromagnetic wave propagates in vacuum with electric field amplitude $E_0 = 60\\text{ V/m}$. What is the amplitude of the oscillating magnetic field $B_0$ ($c = 3 \\times 10^8\\text{ m/s}$)?",
    options: [
      { id: "A", text: "$2 \\times 10^{-7}\\text{ T}$" },
      { id: "B", text: "$1.8 \\times 10^{10}\\text{ T}$" },
      { id: "C", text: "$5 \\times 10^{6}\\text{ T}$" },
      { id: "D", text: "$2 \\times 10^{-8}\\text{ T}$" },
    ],
    correctAnswer: "A",
    explanation:
      "In an EM wave in vacuum, $\\frac{E_0}{B_0} = c \\implies B_0 = \\frac{60}{3 \\times 10^8} = 2 \\times 10^{-7}\\text{ T}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-27",
    grade: 12,
    subject: "Physics",
    topic: "Modern Physics",
    difficulty: "Medium",
    question:
      "An X-ray tube operates at an accelerating potential difference of $62\\text{ kV}$. Using $hc \\approx 12,400\\text{ eV}\\cdot\\text{\\AA}$, the shortest cutoff wavelength $\\lambda_{\\min}$ emitted is:",
    options: [
      { id: "A", text: "$0.1\\text{ \\AA}$" },
      { id: "B", text: "$0.2\\text{ \\AA}$" },
      { id: "C", text: "$0.5\\text{ \\AA}$" },
      { id: "D", text: "$2.0\\text{ \\AA}$" },
    ],
    correctAnswer: "B",
    explanation:
      "$\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{12,400}{62,000} = 0.2\\text{ \\AA}$.",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-28",
    grade: 12,
    subject: "Physics",
    topic: "Atomic Physics",
    difficulty: "Medium",
    question:
      "In the Bohr model of the hydrogen atom, the total energy of an electron in the $n = 2$ state compared to the ground state ($E_1 = -13.6\\text{ eV}$) is:",
    options: [
      { id: "A", text: "$-6.8\\text{ eV}$" },
      { id: "B", text: "$-3.4\\text{ eV}$" },
      { id: "C", text: "$-1.51\\text{ eV}$" },
      { id: "D", text: "$+3.4\\text{ eV}$" },
    ],
    correctAnswer: "B",
    explanation:
      "Bohr energy levels follow $E_n = -\\frac{13.6}{n^2}\\text{ eV}$. For $n = 2$: $E_2 = -\\frac{13.6}{4} = -3.4\\text{ eV}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-29",
    grade: 12,
    subject: "Physics",
    topic: "Semiconductor Devices",
    difficulty: "Medium",
    question:
      "In a common-emitter (CE) NPN transistor amplifier, if the collector current changes by $4.9\\text{ mA}$ when the emitter current changes by $5.0\\text{ mA}$, the current gain $\\beta$ is:",
    options: [
      { id: "A", text: "$0.98$" },
      { id: "B", text: "$49$" },
      { id: "C", text: "$98$" },
      { id: "D", text: "$100$" },
    ],
    correctAnswer: "B",
    explanation:
      "Base current change $\\Delta I_B = \\Delta I_E - \\Delta I_C = 5.0 - 4.9 = 0.1\\text{ mA}$. Thus $\\beta = \\frac{\\Delta I_C}{\\Delta I_B} = \\frac{4.9}{0.1} = 49$ (or $\\alpha = 0.98 \\implies \\beta = \\frac{\\alpha}{1-\\alpha} = 49$).",
    marks: 1,
    source: "Entrance Standard",
  },
  {
    id: "phy-12-30",
    grade: 12,
    subject: "Physics",
    topic: "Digital Logic and Communication",
    difficulty: "Easy",
    question:
      "According to De Morgan's theorem, the Boolean expression $\\overline{A + B}$ is identically equal to:",
    options: [
      { id: "A", text: "$\\overline{A} + \\overline{B}$" },
      { id: "B", text: "$\\overline{A} \\cdot \\overline{B}$" },
      { id: "C", text: "$A \\cdot B$" },
      { id: "D", text: "$A \\oplus B$" },
    ],
    correctAnswer: "B",
    explanation:
      "De Morgan's First Law ('break the bar, change the sign') states that the complement of an OR sum equals the AND product of individual complements: $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$.",
    marks: 1,
    source: "NEB Model",
  },
  {
    id: "phy-12-31",
    grade: 12,
    subject: "Physics",
    topic: "Digital Logic and Communication",
    difficulty: "Medium",
    question:
      "A TV transmitting tower has a height of $80\\text{ m}$. Taking Earth's radius $R = 6400\\text{ km}$, what is the approximate line-of-sight broadcast range on flat ground?",
    options: [
      { id: "A", text: "$16\\text{ km}$" },
      { id: "B", text: "$32\\text{ km}$" },
      { id: "C", text: "$64\\text{ km}$" },
      { id: "D", text: "$128\\text{ km}$" },
    ],
    correctAnswer: "B",
    explanation:
      "$d = \\sqrt{2 R h} = \\sqrt{2 \\times (6.4 \\times 10^6) \\times 80} = \\sqrt{1.024 \\times 10^9} = 3.2 \\times 10^4\\text{ m} = 32\\text{ km}$.",
    marks: 1,
    source: "NEB Model",
  },
];
