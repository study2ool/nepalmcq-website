import React from "react";

export type PhysicsDiagramVariant = "concept" | "graph";

interface PhysicsDiagramProps {
  topicId: string;
  variant?: PhysicsDiagramVariant;
  className?: string;
}

export function getPhysicsVisualLabels(topicId: string): {
  primaryLabel: string;
  conceptLabel: string;
  graphLabel: string;
} {
  const labels: Record<string, { concept: string; graph: string }> = {
    "units-dimensions-errors": {
      concept: "Vernier & Screw Gauge",
      graph: "Error Propagation & Units",
    },
    "kinematics-projectile": {
      concept: "Projectile Trajectory",
      graph: "v–t & R vs θ Curves",
    },
    "laws-of-motion-friction": {
      concept: "Inclined Plane FBD",
      graph: "Friction vs Applied Force",
    },
    "work-energy-power": {
      concept: "Work & Energy Loop",
      graph: "SHM/Spring PE–KE Curve",
    },
    "rotational-gravitation": {
      concept: "Rolling & Orbit Torque",
      graph: "g(r) Inside & Outside Earth",
    },
    "elasticity-fluid-mechanics": {
      concept: "Venturi & Capillary",
      graph: "Stress–Strain Curve",
    },
    "heat-calorimetry-kinetic-theory": {
      concept: "Calorimetry & Gas Box",
      graph: "Heating Curve & Maxwell",
    },
    "hygrometry-heat-transfer": {
      concept: "Composite Slab Conduction",
      graph: "Wien Blackbody & Cooling",
    },
    "thermodynamic-laws-carnot": {
      concept: "Carnot Heat Engine",
      graph: "P–V Cycle (Iso/Adiabatic)",
    },
    "shm-wave-motion-sound": {
      concept: "Standing Wave Modes",
      graph: "SHM Phase & Resonance",
    },
    "waves-strings-pipes-acoustics": {
      concept: "Sonometer & Resonance Tube",
      graph: "String Harmonics & dB",
    },
    "geometrical-ray-optics": {
      concept: "Convex Lens & Prism",
      graph: "δ vs i Prism Curve",
    },
    "wave-optics-interference": {
      concept: "Young's Double Slit",
      graph: "Fringe Intensity & Brewster",
    },
    "electrostatics-capacitance": {
      concept: "Gauss Sphere & Capacitor",
      graph: "E(r) & V(r) Profiles",
    },
    "current-dc-circuits": {
      concept: "Wheatstone & Meter Bridge",
      graph: "Terminal V vs I Curve",
    },
    "magnetism-electromagnetic-induction": {
      concept: "Lorentz Force & Lenz",
      graph: "B–H Hysteresis Loop",
    },
    "geomagnetism-magnetic-materials": {
      concept: "Earth Dip & Hall Probe",
      graph: "Curie χ(T) & Dia/Para/Ferro",
    },
    "alternating-current-lcr": {
      concept: "Series LCR & Phasor",
      graph: "Resonance I vs f Curve",
    },
    "electromagnetic-waves-maxwell": {
      concept: "Transverse E × B Wave",
      graph: "EM Spectrum & Maxwell Laws",
    },
    "quantum-photoelectric-xray": {
      concept: "Photoelectric & X-Ray Tube",
      graph: "KEmax vs f & X-Ray Peaks",
    },
    "atomic-nuclear-physics": {
      concept: "Bohr Orbits & Decay",
      graph: "Binding Energy & N(t)",
    },
    "particle-astrophysics-recent-trends": {
      concept: "Quarks & Seismic P/S Core",
      graph: "Hubble Expansion v = H₀d",
    },
    "semiconductors-diodes-transistors": {
      concept: "p–n Junction & CE Amp",
      graph: "Diode V–I Characteristic",
    },
    "digital-logic-communications": {
      concept: "NAND/NOR Universal Gates",
      graph: "AM Carrier & Truth Table",
    },
  };

  const entry = labels[topicId];
  return {
    primaryLabel: "3D Branch Atlas",
    conceptLabel: entry?.concept || "Schematic Diagram",
    graphLabel: entry?.graph || "Characteristic Graph",
  };
}

const Frame: React.FC<{
  title: string;
  subtitle: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, className = "", children }) => (
  <svg
    viewBox="0 0 640 360"
    role="img"
    aria-label={title}
    className={`w-full h-full select-none ${className}`}
  >
    <defs>
      <linearGradient id="physBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#eef2ff" />
      </linearGradient>
      <pattern
        id="physGrid"
        width="24"
        height="24"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M 24 0 L 0 0 0 24"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
      </pattern>
      <marker
        id="arrowIndigo"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#4f46e5" />
      </marker>
      <marker
        id="arrowRose"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#e11d48" />
      </marker>
      <marker
        id="arrowEmerald"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#059669" />
      </marker>
      <marker
        id="arrowSky"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#0284c7" />
      </marker>
      <marker
        id="arrowSlate"
        markerWidth="7"
        markerHeight="7"
        refX="5"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L6,3 L0,6 Z" fill="#334155" />
      </marker>
    </defs>

    <rect width="640" height="360" rx="14" fill="url(#physBg)" />
    <rect width="640" height="360" rx="14" fill="url(#physGrid)" />

    <g>{children}</g>

    <rect
      x="0"
      y="314"
      width="640"
      height="46"
      fill="#ffffff"
      fillOpacity="0.88"
    />
    <line x1="0" y1="314" x2="640" y2="314" stroke="#e2e8f0" strokeWidth="1" />
    <text
      x="20"
      y="334"
      fontSize="13.5"
      fontWeight="700"
      fill="#0f172a"
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      {title}
    </text>
    <text
      x="20"
      y="350"
      fontSize="11"
      fontWeight="500"
      fill="#475569"
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      {subtitle}
    </text>
  </svg>
);

const LabelPill: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  bg?: string;
}> = ({ x, y, text, color = "#1e293b", bg = "#ffffff" }) => {
  const width = Math.max(46, text.length * 6.5 + 14);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={-12}
        width={width}
        height={20}
        rx={6}
        fill={bg}
        stroke="#cbd5e1"
        strokeWidth="1"
      />
      <text
        x={width / 2}
        y={2}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill={color}
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({
  topicId,
  variant = "concept",
  className = "",
}) => {
  switch (topicId) {
    case "kinematics-projectile":
      if (variant === "graph") {
        return (
          <Frame
            title="Velocity–Time Area & Range vs. Launch Angle"
            subtitle="Area under v–t curve = displacement Δx; Range R peaks at θ = 45° and matches for θ & (90° − θ)"
            className={className}
          >
            {/* Left plot: v-t */}
            <g transform="translate(40, 42)">
              <line x1="25" y1="220" x2="250" y2="220" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <line x1="25" y1="220" x2="25" y2="20" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <polygon points="25,180 25,220 215,220 215,65" fill="#4f46e5" fillOpacity="0.16" />
              <line x1="25" y1="180" x2="215" y2="65" stroke="#4f46e5" strokeWidth="3" />
              <line x1="25" y1="180" x2="215" y2="180" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
              <text x="12" y="25" fontSize="11" fontWeight="700" fill="#0f172a">v</text>
              <text x="242" y="236" fontSize="11" fontWeight="700" fill="#0f172a">t</text>
              <text x="8" y="184" fontSize="10" fill="#475569">u</text>
              <text x="95" y="110" fontSize="11" fontWeight="700" fill="#4f46e5">slope = a</text>
              <text x="72" y="203" fontSize="11" fontWeight="700" fill="#0f172a">Area = s = ½(u+v)t</text>
            </g>
            {/* Right plot: R vs theta */}
            <g transform="translate(335, 42)">
              <line x1="25" y1="220" x2="265" y2="220" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <line x1="25" y1="220" x2="25" y2="20" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <path d="M 25 220 Q 135 28 245 220" fill="none" stroke="#e11d48" strokeWidth="3" />
              <line x1="135" y1="124" x2="135" y2="220" stroke="#059669" strokeDasharray="4 4" strokeWidth="1.5" />
              <circle cx="135" cy="124" r="5" fill="#059669" />
              <text x="12" y="25" fontSize="11" fontWeight="700" fill="#0f172a">R</text>
              <text x="256" y="236" fontSize="11" fontWeight="700" fill="#0f172a">θ</text>
              <text x="124" y="236" fontSize="10.5" fontWeight="700" fill="#059669">45°</text>
              <text x="234" y="236" fontSize="10.5" fill="#475569">90°</text>
              <LabelPill x={88} y={96} text="Rmax = u²/g" color="#059669" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Oblique Projectile Motion & Velocity Components"
          subtitle="ux = u cosθ stays constant; vy = 0 at Hmax where speed = u cosθ and acceleration a = g downwards"
          className={className}
        >
          <line x1="55" y1="265" x2="585" y2="265" stroke="#334155" strokeWidth="2.5" />
          <line x1="75" y1="265" x2="75" y2="45" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
          <path d="M 75 265 Q 315 25 555 265" fill="none" stroke="#4f46e5" strokeWidth="3.5" strokeDasharray="6 4" />
          {/* Launch vector */}
          <line x1="75" y1="265" x2="155" y2="165" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <line x1="75" y1="265" x2="155" y2="265" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrowEmerald)" />
          <path d="M 110 265 A 35 35 0 0 0 98 237" fill="none" stroke="#334155" strokeWidth="1.5" />
          <text x="115" y="254" fontSize="12" fontWeight="700" fill="#0f172a">θ</text>
          {/* Peak */}
          <line x1="315" y1="145" x2="315" y2="265" stroke="#0284c7" strokeDasharray="5 4" strokeWidth="2" />
          <line x1="315" y1="145" x2="395" y2="145" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrowEmerald)" />
          <line x1="315" y1="145" x2="315" y2="195" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
          <circle cx="315" cy="145" r="7" fill="#4f46e5" />
          <LabelPill x={135} y={150} text="u (launch)" color="#e11d48" />
          <LabelPill x={255} y={108} text="Top: vy = 0, vx = u cosθ" color="#4f46e5" />
          <LabelPill x={324} y={182} text="g ↓" color="#e11d48" />
          <LabelPill x={215} y={222} text="Hmax = u²sin²θ / 2g" color="#0284c7" />
          <LabelPill x={245} y={292} text="Range R = u² sin(2θ) / g" color="#059669" />
        </Frame>
      );

    case "laws-of-motion-friction":
      if (variant === "graph") {
        return (
          <Frame
            title="Static vs. Kinetic Friction Against Applied Force"
            subtitle="Static friction matches F up to flim = μs N; sliding drops slightly to constant fk = μk N"
            className={className}
          >
            <line x1="90" y1="265" x2="560" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="265" x2="90" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 90 265 L 285 92 L 308 135 L 530 135" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <line x1="285" y1="92" x2="285" y2="265" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
            <circle cx="285" cy="92" r="5" fill="#e11d48" />
            <text x="45" y="45" fontSize="12" fontWeight="700" fill="#0f172a">Friction (f)</text>
            <text x="510" y="286" fontSize="12" fontWeight="700" fill="#0f172a">Applied F</text>
            <LabelPill x={130} y={155} text="Static: f = F (45°)" color="#4f46e5" />
            <LabelPill x={235} y={66} text="flim = μs N (Peak)" color="#e11d48" />
            <LabelPill x={355} y={120} text="Kinetic: fk = μk N (constant)" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Free Body Diagram (FBD) on an Inclined Plane"
          subtitle="Weight mg resolves into mg sinθ down the incline & mg cosθ perpendicular; N = mg cosθ, f ≤ μs N"
          className={className}
        >
          <polygon points="90,275 510,275 510,85" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          <text x="158" y="266" fontSize="13" fontWeight="700" fill="#0f172a">θ</text>
          <g transform="translate(325, 169) rotate(-24.4)">
            <rect x="-42" y="-36" width="84" height="36" rx="5" fill="#4f46e5" fillOpacity="0.88" stroke="#312e81" strokeWidth="2" />
            <text x="0" y="-14" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">m</text>
            <line x1="0" y1="-36" x2="0" y2="-102" stroke="#059669" strokeWidth="3" markerEnd="url(#arrowEmerald)" />
            <line x1="42" y1="-18" x2="112" y2="-18" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrowSky)" />
            <line x1="-42" y1="-18" x2="-115" y2="-18" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
          </g>
          {/* Vertical mg */}
          <line x1="318" y1="154" x2="318" y2="255" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <line x1="318" y1="154" x2="352" y2="230" stroke="#475569" strokeDasharray="4 3" strokeWidth="2" />
          <LabelPill x={275} y={62} text="N = mg cosθ" color="#059669" />
          <LabelPill x={410} y={102} text="f = μN" color="#0284c7" />
          <LabelPill x={135} y={192} text="mg sinθ" color="#e11d48" />
          <LabelPill x={295} y={248} text="mg ↓" color="#dc2626" />
        </Frame>
      );

    case "work-energy-power":
      if (variant === "graph") {
        return (
          <Frame
            title="Elastic Spring Potential vs. Kinetic Energy"
            subtitle="Total mechanical energy E = K + U = ½kA² remains constant; U = ½kx² is parabolic"
            className={className}
          >
            <line x1="100" y1="260" x2="540" y2="260" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <line x1="320" y1="275" x2="320" y2="45" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <line x1="140" y1="80" x2="500" y2="80" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M 140 80 Q 320 440 500 80" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <path d="M 140 260 Q 320 -100 500 260" fill="none" stroke="#e11d48" strokeWidth="3" />
            <text x="132" y="278" fontSize="11" fontWeight="700" fill="#0f172a">−A</text>
            <text x="494" y="278" fontSize="11" fontWeight="700" fill="#0f172a">+A</text>
            <LabelPill x={355} y={66} text="Total E = ½kA²" color="#059669" />
            <LabelPill x={385} y={145} text="U = ½kx²" color="#4f46e5" />
            <LabelPill x={265} y={118} text="K = ½k(A²−x²)" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Work–Energy Theorem & Vertical Loop-the-Loop"
          subtitle="Wnet = ΔK; minimum launch speed at bottom of vertical loop of radius R is v = √(5gR)"
          className={className}
        >
          <circle cx="240" cy="175" r="95" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
          <line x1="70" y1="270" x2="430" y2="270" stroke="#334155" strokeWidth="2.5" />
          <circle cx="240" cy="270" r="9" fill="#e11d48" />
          <circle cx="240" cy="80" r="9" fill="#059669" />
          <circle cx="335" cy="175" r="9" fill="#0284c7" />
          <line x1="240" y1="175" x2="335" y2="175" stroke="#475569" strokeDasharray="4 3" strokeWidth="1.8" />
          <text x="282" y="168" fontSize="12" fontWeight="700" fill="#0f172a">R</text>
          <LabelPill x={385} y={84} text="Top: vmin = √(gR), T = 0" color="#059669" />
          <LabelPill x={385} y={175} text="Mid: v = √(3gR), T = 3mg" color="#0284c7" />
          <LabelPill x={385} y={260} text="Bottom: vmin = √(5gR), T = 6mg" color="#e11d48" />
          <LabelPill x={42} y={115} text="ΔK + ΔU = 0" color="#4f46e5" />
        </Frame>
      );

    case "rotational-gravitation":
      if (variant === "graph") {
        return (
          <Frame
            title="Gravitational Acceleration g(r) vs. Distance r"
            subtitle="Inside solid Earth (r < R): g ∝ r linearly; Outside Earth (r ≥ R): g ∝ 1/r² inverse square"
            className={className}
          >
            <line x1="85" y1="265" x2="565" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="265" x2="85" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="265" x2="230" y2="85" stroke="#4f46e5" strokeWidth="3.5" />
            <path d="M 230 85 Q 305 215 535 248" fill="none" stroke="#e11d48" strokeWidth="3.5" />
            <line x1="230" y1="85" x2="230" y2="265" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.8" />
            <circle cx="230" cy="85" r="5.5" fill="#059669" />
            <text x="224" y="282" fontSize="11.5" fontWeight="700" fill="#0f172a">R</text>
            <text x="58" y="48" fontSize="12" fontWeight="700" fill="#0f172a">g(r)</text>
            <text x="550" y="282" fontSize="12" fontWeight="700" fill="#0f172a">r</text>
            <LabelPill x={102} y={135} text="g' = g(r/R)" color="#4f46e5" />
            <LabelPill x={200} y={62} text="Surface Max: g = GM/R²" color="#059669" />
            <LabelPill x={340} y={160} text="Outside: g' = g(R/r)²" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Rolling Incline Acceleration & Planetary Orbits"
          subtitle="Rolling without slipping: a = g sinθ / (1 + I/mR²); Kepler's 3rd Law: T² ∝ r³"
          className={className}
        >
          {/* Left: Rolling sphere on incline */}
          <polygon points="40,260 285,260 40,120" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
          <circle cx="145" cy="145" r="32" fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="3" />
          <line x1="145" y1="145" x2="195" y2="174" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrowEmerald)" />
          <path d="M 145 123 A 22 22 0 1 1 124 148" fill="none" stroke="#e11d48" strokeWidth="2" markerEnd="url(#arrowRose)" />
          <LabelPill x={52} y={76} text="v = ωR (no slip)" color="#4f46e5" />
          <LabelPill x={135} y={282} text="Solid Sphere Fastest (I=⅖mR²)" color="#059669" />

          {/* Right: Elliptical Orbit */}
          <ellipse cx="470" cy="160" rx="125" ry="75" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx="415" cy="160" r="16" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
          <circle cx="578" cy="122" r="7" fill="#0284c7" />
          <text x="415" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Sun</text>
          <LabelPill x={430} y={66} text="L = mvr = const (Kepler II)" color="#e11d48" />
          <LabelPill x={425} y={258} text="vesc = √2 · vorbital" color="#0284c7" />
        </Frame>
      );

    case "elasticity-fluid-mechanics":
      if (variant === "graph") {
        return (
          <Frame
            title="Ductile Wire Stress–Strain Curve"
            subtitle="Slope of linear Hookean region equals Young's Modulus Y = Stress / Strain"
            className={className}
          >
            <line x1="85" y1="265" x2="560" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="265" x2="85" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 85 265 L 185 115 L 220 98 Q 255 110 275 118 Q 360 65 430 78 Q 475 95 500 125" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <polygon points="85,265 185,265 185,115" fill="#059669" fillOpacity="0.14" />
            <circle cx="185" cy="115" r="4.5" fill="#059669" />
            <circle cx="415" cy="76" r="4.5" fill="#e11d48" />
            <circle cx="500" cy="125" r="5" fill="#dc2626" />
            <text x="36" y="45" fontSize="11.5" fontWeight="700" fill="#0f172a">Stress σ</text>
            <text x="515" y="284" fontSize="11.5" fontWeight="700" fill="#0f172a">Strain ε</text>
            <LabelPill x={100} y={196} text="Slope = Y" color="#059669" />
            <LabelPill x={150} y={76} text="Elastic Limit" color="#4f46e5" />
            <LabelPill x={355} y={50} text="UTS Peak" color="#e11d48" />
            <LabelPill x={465} y={148} text="Fracture" color="#dc2626" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Venturi Flow Continuity & Capillary Rise"
          subtitle="Narrow throat speeds up fluid (A₁v₁ = A₂v₂) & lowers pressure (Bernoulli); h = 2T cosθ / rρg"
          className={className}
        >
          {/* Venturi Pipe */}
          <path d="M 45 95 L 145 95 L 195 130 L 265 130 L 315 95 L 385 95" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 45 205 L 145 205 L 195 170 L 265 170 L 315 205 L 385 205" fill="none" stroke="#334155" strokeWidth="3" />
          <line x1="65" y1="150" x2="135" y2="150" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrowSky)" />
          <line x1="190" y1="150" x2="270" y2="150" stroke="#e11d48" strokeWidth="3.5" markerEnd="url(#arrowRose)" />
          <LabelPill x={48} y={68} text="Wide: v₁ low, P₁ high" color="#0284c7" />
          <LabelPill x={175} y={68} text="Throat: v₂ high, P₂ low" color="#e11d48" />
          <LabelPill x={125} y={240} text="P + ½ρv² + ρgh = const" color="#4f46e5" />

          {/* Capillary tube */}
          <rect x="445" y="195" width="145" height="75" fill="#bae6fd" fillOpacity="0.65" stroke="#0284c7" strokeWidth="2" />
          <rect x="507" y="75" width="22" height="150" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <rect x="509" y="112" width="18" height="113" fill="#38bdf8" fillOpacity="0.7" />
          <path d="M 509 112 Q 518 122 527 112" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <LabelPill x={445} y={62} text="h = 2T cosθ / rρg" color="#0284c7" />
        </Frame>
      );

    case "heat-calorimetry-kinetic-theory":
      if (variant === "graph") {
        return (
          <Frame
            title="Water Heating Curve (Sensible Heat vs. Latent Plateaus)"
            subtitle="Sloped segments follow Q = mcΔT (smaller c = steeper slope); flat plateaus absorb Q = mL"
            className={className}
          >
            <line x1="80" y1="265" x2="570" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="80" y1="265" x2="80" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <polyline points="80,250 140,210 225,210 345,110 495,110 550,62" fill="none" stroke="#e11d48" strokeWidth="3.5" />
            <text x="28" y="52" fontSize="11.5" fontWeight="700" fill="#0f172a">Temp T</text>
            <text x="512" y="284" fontSize="11.5" fontWeight="700" fill="#0f172a">Heat Q</text>
            <LabelPill x={135} y={188} text="Melting: mLf (0°C)" color="#0284c7" />
            <LabelPill x={225} y={152} text="Water: mcΔT" color="#059669" />
            <LabelPill x={355} y={88} text="Boiling: mLv (100°C)" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Kinetic Theory Gas Box & Thermal Conduction"
          subtitle="P = ⅓ρ vrms² links pressure to microscopic KE; Heat rate dQ/dt = kAΔT / L"
          className={className}
        >
          <rect x="45" y="75" width="215" height="175" rx="10" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
          <circle cx="95" cy="125" r="8" fill="#e11d48" />
          <line x1="95" y1="125" x2="145" y2="105" stroke="#e11d48" strokeWidth="2" markerEnd="url(#arrowRose)" />
          <circle cx="190" cy="180" r="8" fill="#0284c7" />
          <line x1="190" y1="180" x2="245" y2="165" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrowSky)" />
          <circle cx="135" cy="205" r="8" fill="#059669" />
          <line x1="135" y1="205" x2="105" y2="170" stroke="#059669" strokeWidth="2" markerEnd="url(#arrowEmerald)" />
          <LabelPill x={56} y={56} text="vrms = √(3RT/M)" color="#4f46e5" />
          <LabelPill x={68} y={276} text="KEavg = 3/2 kBT" color="#e11d48" />

          {/* Thermal conduction rod */}
          <rect x="330" y="130" width="60" height="80" rx="6" fill="#f97316" fillOpacity="0.85" />
          <rect x="390" y="145" width="145" height="50" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <rect x="535" y="130" width="60" height="80" rx="6" fill="#38bdf8" fillOpacity="0.85" />
          <line x1="408" y1="170" x2="516" y2="170" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <text x="360" y="175" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">T₁</text>
          <text x="565" y="175" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">T₂</text>
          <LabelPill x={380} y={108} text="H = kA(T₁ − T₂)/L" color="#0f172a" />
        </Frame>
      );

    case "thermodynamic-laws-carnot":
      if (variant === "graph") {
        return (
          <Frame
            title="Carnot Cycle P–V Indicator Diagram"
            subtitle="1→2 Isothermal expansion (TH), 2→3 Adiabatic cooling, 3→4 Isothermal compression (TC), 4→1 Adiabatic"
            className={className}
          >
            <line x1="90" y1="265" x2="555" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="265" x2="90" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 165 78 Q 250 115 350 128 Q 415 190 475 210 Q 345 195 255 170 Q 200 120 165 78 Z" fill="#4f46e5" fillOpacity="0.16" stroke="#4f46e5" strokeWidth="3" />
            <circle cx="165" cy="78" r="5" fill="#e11d48" />
            <circle cx="350" cy="128" r="5" fill="#e11d48" />
            <circle cx="475" cy="210" r="5" fill="#0284c7" />
            <circle cx="255" cy="170" r="5" fill="#0284c7" />
            <text x="54" y="48" fontSize="12" fontWeight="700" fill="#0f172a">P</text>
            <text x="540" y="284" fontSize="12" fontWeight="700" fill="#0f172a">V</text>
            <LabelPill x={220} y={66} text="Isothermal TH (QH in)" color="#e11d48" />
            <LabelPill x={395} y={145} text="Adiabatic (Q=0)" color="#4f46e5" />
            <LabelPill x={260} y={222} text="Isothermal TC (QC out)" color="#0284c7" />
            <LabelPill x={235} y={150} text="Area = Wnet" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Carnot Heat Engine & First Law Energy Flow"
          subtitle="ΔQ = ΔU + ΔW; Maximum efficiency η = 1 − TC / TH depends strictly on Kelvin temperatures"
          className={className}
        >
          <rect x="210" y="42" width="220" height="54" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
          <text x="320" y="74" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#991b1b">Hot Reservoir (TH in K)</text>

          <circle cx="320" cy="168" r="44" fill="#eef2ff" stroke="#4f46e5" strokeWidth="3" />
          <text x="320" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312e81">Carnot</text>
          <text x="320" y="182" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f46e5">Engine</text>

          <rect x="210" y="242" width="220" height="54" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <text x="320" y="274" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#075985">Cold Sink (TC in K)</text>

          <line x1="320" y1="96" x2="320" y2="120" stroke="#dc2626" strokeWidth="3.5" markerEnd="url(#arrowRose)" />
          <line x1="320" y1="212" x2="320" y2="238" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrowSky)" />
          <line x1="364" y1="168" x2="480" y2="168" stroke="#059669" strokeWidth="3.5" markerEnd="url(#arrowEmerald)" />

          <LabelPill x={342} y={110} text="QH" color="#dc2626" />
          <LabelPill x={342} y={228} text="QC" color="#0284c7" />
          <LabelPill x={492} y={168} text="W = QH − QC" color="#059669" />
          <LabelPill x={42} y={168} text="ηmax = 1 − TC/TH" color="#4f46e5" />
        </Frame>
      );

    case "shm-wave-motion-sound":
      if (variant === "graph") {
        return (
          <Frame
            title="SHM Displacement, Velocity & Acceleration Phase"
            subtitle="Velocity leads displacement by π/2; acceleration a = −ω²x is π radians (180°) out of phase"
            className={className}
          >
            <line x1="65" y1="175" x2="585" y2="175" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="275" x2="85" y2="45" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <path d="M 85 175 C 145 75, 205 75, 265 175 C 325 275, 385 275, 445 175 C 485 108, 525 88, 560 118" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <path d="M 85 95 C 145 95, 205 255, 265 255 C 325 255, 385 95, 445 95 C 490 95, 530 175, 560 220" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M 85 175 C 145 275, 205 275, 265 175 C 325 75, 385 75, 445 175" fill="none" stroke="#e11d48" strokeWidth="2.5" />
            <LabelPill x={115} y={64} text="x = A sin(ωt)" color="#4f46e5" />
            <LabelPill x={285} y={64} text="v = Aω cos(ωt)" color="#059669" />
            <LabelPill x={445} y={64} text="a = −ω²x" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Standing Waves in Open vs. Closed Organ Pipes"
          subtitle="Closed pipe allows odd harmonics only (f = nv/4L, n=1,3,5); Open pipe allows all harmonics (nv/2L)"
          className={className}
        >
          {/* Open pipe */}
          <line x1="65" y1="85" x2="295" y2="85" stroke="#334155" strokeWidth="3" />
          <line x1="65" y1="155" x2="295" y2="155" stroke="#334155" strokeWidth="3" />
          <path d="M 65 92 Q 180 148 295 92" fill="none" stroke="#4f46e5" strokeWidth="3" />
          <path d="M 65 148 Q 180 92 295 148" fill="none" stroke="#4f46e5" strokeWidth="3" strokeDasharray="5 3" />
          <circle cx="180" cy="120" r="5" fill="#e11d48" />
          <LabelPill x={80} y={58} text="Open Pipe: f₁ = v / 2L (A–N–A)" color="#4f46e5" />

          {/* Closed pipe */}
          <line x1="350" y1="85" x2="575" y2="85" stroke="#334155" strokeWidth="3" />
          <line x1="350" y1="155" x2="575" y2="155" stroke="#334155" strokeWidth="3" />
          <line x1="350" y1="85" x2="350" y2="155" stroke="#334155" strokeWidth="4" />
          <path d="M 350 120 Q 465 90 575 90" fill="none" stroke="#059669" strokeWidth="3" />
          <path d="M 350 120 Q 465 150 575 150" fill="none" stroke="#059669" strokeWidth="3" strokeDasharray="5 3" />
          <circle cx="350" cy="120" r="5" fill="#e11d48" />
          <LabelPill x={356} y={58} text="Closed Pipe: f₁ = v / 4L (Odd only)" color="#059669" />

          {/* Node-antinode reminder */}
          <LabelPill x={150} y={225} text="Node-to-Node = λ/2  |  Node-to-Antinode = λ/4" color="#0f172a" />
          <LabelPill x={185} y={266} text="Doppler: f' = f (v ± vo)/(v ∓ vs)" color="#e11d48" />
        </Frame>
      );

    case "geometrical-ray-optics":
      if (variant === "graph") {
        return (
          <Frame
            title="Prism Deviation Angle (δ) vs. Angle of Incidence (i)"
            subtitle="Minimum deviation δm occurs strictly symmetrically when i = e and r₁ = r₂ = A/2"
            className={className}
          >
            <line x1="90" y1="265" x2="555" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="265" x2="90" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 155 70 C 210 215, 295 215, 495 85" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <line x1="90" y1="184" x2="262" y2="184" stroke="#e11d48" strokeDasharray="5 4" strokeWidth="2" />
            <circle cx="262" cy="184" r="5.5" fill="#e11d48" />
            <text x="48" y="52" fontSize="12" fontWeight="700" fill="#0f172a">δ</text>
            <text x="530" y="284" fontSize="12" fontWeight="700" fill="#0f172a">i</text>
            <LabelPill x={245} y={142} text="δmin (i = e, r₁ = r₂)" color="#e11d48" />
            <LabelPill x={320} y={218} text="μ = sin[(A+δm)/2] / sin(A/2)" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Convex Lens Refraction & Optical Prism"
          subtitle="Lens formula 1/f = 1/v − 1/u; Lens Maker's 1/f = (μ − 1)(1/R₁ − 1/R₂)"
          className={className}
        >
          <line x1="40" y1="170" x2="380" y2="170" stroke="#475569" strokeWidth="1.8" strokeDasharray="5 4" />
          <ellipse cx="215" cy="170" rx="14" ry="88" fill="#bae6fd" fillOpacity="0.6" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="95" y1="170" x2="95" y2="108" stroke="#059669" strokeWidth="3.5" markerEnd="url(#arrowEmerald)" />
          <line x1="95" y1="108" x2="215" y2="108" stroke="#e11d48" strokeWidth="2.2" />
          <line x1="215" y1="108" x2="345" y2="232" stroke="#e11d48" strokeWidth="2.2" />
          <line x1="95" y1="108" x2="345" y2="232" stroke="#4f46e5" strokeWidth="2.2" />
          <line x1="345" y1="170" x2="345" y2="232" stroke="#e11d48" strokeWidth="3.5" markerEnd="url(#arrowRose)" />
          <circle cx="278" cy="170" r="4" fill="#0f172a" />
          <text x="276" y="160" fontSize="11" fontWeight="700" fill="#0f172a">F</text>
          <LabelPill x={65} y={76} text="Object (u)" color="#059669" />
          <LabelPill x={275} y={266} text="Real Inverted Image (v)" color="#e11d48" />

          {/* Prism */}
          <polygon points="435,235 585,235 510,85" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="405" y1="175" x2="467" y2="160" stroke="#dc2626" strokeWidth="2.5" />
          <line x1="467" y1="160" x2="546" y2="160" stroke="#f59e0b" strokeWidth="2.5" />
          <line x1="546" y1="160" x2="610" y2="195" stroke="#4f46e5" strokeWidth="2.5" />
          <LabelPill x={470} y={62} text="A + δ = i + e" color="#4f46e5" />
        </Frame>
      );

    case "wave-optics-interference":
      if (variant === "graph") {
        return (
          <Frame
            title="Double-Slit Interference vs. Single-Slit Diffraction"
            subtitle="YDSE gives equal-intensity bright fringes (I = 4I₀ cos² φ/2); Diffraction central peak is 2× wider"
            className={className}
          >
            <line x1="70" y1="255" x2="575" y2="255" stroke="#334155" strokeWidth="2" />
            <line x1="320" y1="265" x2="320" y2="45" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            {/* Interference uniform peaks */}
            <path d="M 90 255 Q 130 60 170 255 Q 210 60 250 255 Q 290 60 320 60 Q 350 60 390 255 Q 430 60 470 255 Q 510 60 550 255" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
            {/* Diffraction envelope */}
            <path d="M 90 245 Q 160 205 215 255 Q 320 20 425 255 Q 480 205 550 245" fill="none" stroke="#e11d48" strokeWidth="3" strokeDasharray="5 3" />
            <LabelPill x={70} y={56} text="YDSE: Uniform β = λD/d" color="#4f46e5" />
            <LabelPill x={390} y={56} text="Diffraction: Central 2λD/a" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Young's Double-Slit Experiment (YDSE) & Path Difference"
          subtitle="Constructive bright fringe when Δx = d sinθ = nλ; Destructive dark fringe when Δx = (n − ½)λ"
          className={className}
        >
          <line x1="145" y1="45" x2="145" y2="120" stroke="#334155" strokeWidth="5" />
          <line x1="145" y1="138" x2="145" y2="188" stroke="#334155" strokeWidth="5" />
          <line x1="145" y1="206" x2="145" y2="275" stroke="#334155" strokeWidth="5" />
          <line x1="485" y1="45" x2="485" y2="275" stroke="#0f172a" strokeWidth="4" />

          <line x1="60" y1="163" x2="145" y2="129" stroke="#f59e0b" strokeWidth="2" />
          <line x1="60" y1="163" x2="145" y2="197" stroke="#f59e0b" strokeWidth="2" />
          <line x1="145" y1="129" x2="485" y2="95" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="145" y1="197" x2="485" y2="95" stroke="#e11d48" strokeWidth="2.5" />
          <line x1="145" y1="163" x2="485" y2="163" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
          <circle cx="485" cy="95" r="5" fill="#059669" />
          <text x="122" y="132" fontSize="11" fontWeight="700" fill="#0f172a">S₁</text>
          <text x="122" y="202" fontSize="11" fontWeight="700" fill="#0f172a">S₂</text>
          <LabelPill x={165} y={248} text="Slit separation d   |   Screen distance D" color="#334155" />
          <LabelPill x={290} y={62} text="β = λD / d" color="#4f46e5" />
          <LabelPill x={498} y={96} text="P (Δx = yd/D)" color="#059669" />
        </Frame>
      );

    case "electrostatics-capacitance":
      if (variant === "graph") {
        return (
          <Frame
            title="Conducting Shell E(r) & Potential V(r) Profiles"
            subtitle="Inside hollow/conducting sphere (r < R): E = 0 strictly while V = kQ/R stays constant"
            className={className}
          >
            <line x1="85" y1="265" x2="565" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="265" x2="85" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            {/* V(r) */}
            <line x1="85" y1="95" x2="235" y2="95" stroke="#059669" strokeWidth="3.5" />
            <path d="M 235 95 Q 320 190 540 228" fill="none" stroke="#059669" strokeWidth="3.5" />
            {/* E(r) */}
            <line x1="85" y1="263" x2="235" y2="263" stroke="#e11d48" strokeWidth="4" />
            <line x1="235" y1="263" x2="235" y2="128" stroke="#e11d48" strokeDasharray="3 3" strokeWidth="2" />
            <path d="M 235 128 Q 305 225 540 253" fill="none" stroke="#e11d48" strokeWidth="3" />
            <circle cx="235" cy="95" r="5" fill="#059669" />
            <text x="230" y="284" fontSize="11.5" fontWeight="700" fill="#0f172a">R</text>
            <LabelPill x={105} y={72} text="V = kQ/R (const inside)" color="#059669" />
            <LabelPill x={105} y={240} text="E = 0 inside" color="#e11d48" />
            <LabelPill x={345} y={145} text="Outside: V ∝ 1/r, E ∝ 1/r²" color="#4f46e5" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Gauss's Law Flux & Parallel-Plate Capacitor with Dielectric"
          subtitle="Φ = ∮E·dA = qin/ε₀; inserting dielectric κ multiplies capacitance C = κε₀A/d"
          className={className}
        >
          <circle cx="155" cy="165" r="78" fill="#eef2ff" fillOpacity="0.6" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="155" cy="165" r="14" fill="#e11d48" />
          <text x="155" y="170" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">+q</text>
          <line x1="175" y1="165" x2="255" y2="165" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#arrowIndigo)" />
          <line x1="155" y1="145" x2="155" y2="62" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#arrowIndigo)" />
          <LabelPill x={70} y={54} text="Φ = qin / ε₀" color="#4f46e5" />

          {/* Capacitor */}
          <rect x="375" y="80" width="16" height="165" fill="#e11d48" rx="3" />
          <rect x="395" y="88" width="90" height="149" fill="#fde68a" fillOpacity="0.7" stroke="#d97706" strokeWidth="2" />
          <rect x="489" y="80" width="16" height="165" fill="#0284c7" rx="3" />
          <text x="440" y="168" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400e">κ</text>
          <LabelPill x={365} y={58} text="C = κε₀A / d" color="#059669" />
          <LabelPill x={360} y={272} text="U = ½CV² = Q²/2C" color="#0284c7" />
        </Frame>
      );

    case "current-dc-circuits":
      if (variant === "graph") {
        return (
          <Frame
            title="Cell Terminal Voltage V vs. Current I"
            subtitle="V = E − Ir gives a straight line with y-intercept = EMF E and negative slope = −r (internal resistance)"
            className={className}
          >
            <line x1="95" y1="260" x2="555" y2="260" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="95" y1="260" x2="95" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="95" y1="80" x2="480" y2="260" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="95" cy="80" r="5" fill="#059669" />
            <circle cx="480" cy="260" r="5" fill="#e11d48" />
            <text x="58" y="84" fontSize="12" fontWeight="700" fill="#059669">E</text>
            <text x="455" y="282" fontSize="11.5" fontWeight="700" fill="#e11d48">Imax = E/r</text>
            <LabelPill x={245} y={132} text="V = E − Ir (slope = −r)" color="#4f46e5" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Balanced Wheatstone Bridge & Kirchhoff's Laws"
          subtitle="Zero galvanometer current (Ig = 0) at balance condition P / Q = R / S"
          className={className}
        >
          <polygon points="150,165 320,65 490,165 320,265" fill="none" stroke="#334155" strokeWidth="3" />
          <line x1="320" y1="65" x2="320" y2="265" stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx="320" cy="165" r="22" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.5" />
          <text x="320" y="170" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4f46e5">G</text>
          <LabelPill x={185} y={96} text="P" color="#059669" />
          <LabelPill x={410} y={96} text="Q" color="#059669" />
          <LabelPill x={185} y={236} text="R" color="#0284c7" />
          <LabelPill x={410} y={236} text="S" color="#0284c7" />
          <LabelPill x={354} y={166} text="Ig = 0 ⇒ P/Q = R/S" color="#e11d48" />
          <LabelPill x={35} y={55} text="KCL: ΣI = 0  |  KVL: ΣV = 0" color="#0f172a" />
        </Frame>
      );

    case "magnetism-electromagnetic-induction":
      if (variant === "graph") {
        return (
          <Frame
            title="Ferromagnetic B–H Hysteresis Loop"
            subtitle="Soft iron has narrow loop (low hysteresis loss, cores); hard steel has wide loop (high retentivity & coercivity)"
            className={className}
          >
            <line x1="75" y1="165" x2="565" y2="165" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <line x1="320" y1="280" x2="320" y2="38" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <path d="M 165 245 C 215 240, 270 115, 320 88 C 385 60, 445 62, 485 72 C 445 102, 410 198, 320 232 C 255 256, 200 255, 165 245 Z" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="320" cy="88" r="5" fill="#059669" />
            <circle cx="242" cy="165" r="5" fill="#e11d48" />
            <LabelPill x={335} y={84} text="Retentivity" color="#059669" />
            <LabelPill x={105} y={145} text="Coercivity" color="#e11d48" />
            <LabelPill x={365} y={248} text="Loop Area = Loss / cycle" color="#4f46e5" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Lorentz Cyclotron Orbit & Faraday–Lenz Induction"
          subtitle="Circular radius r = mv / qB; induced EMF ε = −N dΦB/dt opposes the flux change causing it"
          className={className}
        >
          <circle cx="170" cy="165" r="78" fill="#e0e7ff" fillOpacity="0.45" stroke="#4f46e5" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="248" cy="165" r="8" fill="#e11d48" />
          <line x1="248" y1="165" x2="248" y2="105" stroke="#059669" strokeWidth="3" markerEnd="url(#arrowEmerald)" />
          <line x1="248" y1="165" x2="188" y2="165" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <text x="145" y="160" fontSize="14" fontWeight="700" fill="#4f46e5">⊗ B into page</text>
          <LabelPill x={65} y={58} text="r = mv / qB  |  T = 2πm / qB" color="#4f46e5" />
          <LabelPill x={256} y={108} text="v" color="#059669" />
          <LabelPill x={198} y={188} text="F = q(v×B)" color="#e11d48" />

          {/* Lenz coil */}
          <ellipse cx="475" cy="165" rx="30" ry="62" fill="none" stroke="#d97706" strokeWidth="4" />
          <rect x="528" y="145" width="76" height="40" rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <text x="546" y="170" fontSize="13" fontWeight="700" fill="#ffffff">N   S</text>
          <line x1="524" y1="165" x2="495" y2="165" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
          <LabelPill x={400} y={76} text="Induced N repels approaching N" color="#d97706" />
        </Frame>
      );

    case "alternating-current-lcr":
      if (variant === "graph") {
        return (
          <Frame
            title="Series LCR Resonance Current I vs. Frequency f"
            subtitle="At resonant frequency fr = 1/(2π√LC): XL = XC, impedance Z = R is minimum & current I = V/R peaks"
            className={className}
          >
            <line x1="85" y1="265" x2="560" y2="265" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="265" x2="85" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 105 255 Q 255 245 315 72 Q 375 245 535 255" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="3.5" />
            <path d="M 105 258 Q 245 250 315 145 Q 385 250 535 258" fill="none" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="2.5" />
            <line x1="315" y1="72" x2="315" y2="265" stroke="#e11d48" strokeDasharray="4 4" strokeWidth="2" />
            <circle cx="315" cy="72" r="5" fill="#e11d48" />
            <text x="308" y="284" fontSize="12" fontWeight="700" fill="#e11d48">fr</text>
            <LabelPill x={342} y={72} text="Low R → High Q-factor" color="#4f46e5" />
            <LabelPill x={365} y={145} text="High R (broad)" color="#475569" />
            <LabelPill x={105} y={120} text="Zmin = R, cosφ = 1" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Series LCR Circuit & Voltage Phasor Diagram"
          subtitle="VL leads I by 90°, VC lags I by 90°, VR is in phase: V = √[VR² + (VL − VC)²]"
          className={className}
        >
          {/* Phasor */}
          <g transform="translate(175, 175)">
            <line x1="0" y1="0" x2="125" y2="0" stroke="#059669" strokeWidth="3.5" markerEnd="url(#arrowEmerald)" />
            <line x1="0" y1="0" x2="0" y2="-110" stroke="#4f46e5" strokeWidth="3.5" markerEnd="url(#arrowIndigo)" />
            <line x1="0" y1="0" x2="0" y2="78" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrowSky)" />
            <line x1="0" y1="0" x2="125" y2="-56" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
            <line x1="125" y1="0" x2="125" y2="-56" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.5" />
            <line x1="0" y1="-56" x2="125" y2="-56" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.5" />
            <text x="58" y="-12" fontSize="11.5" fontWeight="700" fill="#e11d48">φ</text>
            <LabelPill x={12} y={-105} text="VL (+90°)" color="#4f46e5" />
            <LabelPill x={12} y={72} text="VC (−90°)" color="#0284c7" />
            <LabelPill x={102} y={18} text="VR, I (0°)" color="#059669" />
            <LabelPill x={66} y={-76} text="Vnet" color="#e11d48" />
          </g>
          {/* Formula box */}
          <rect x="375" y="75" width="225" height="175" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <text x="395" y="108" fontSize="12.5" fontWeight="700" fill="#0f172a">Impedance &amp; Power:</text>
          <text x="395" y="136" fontSize="12" fontWeight="600" fill="#4f46e5">Z = √[R² + (XL − XC)²]</text>
          <text x="395" y="164" fontSize="12" fontWeight="600" fill="#059669">Pavg = Vrms Irms cosφ</text>
          <text x="395" y="192" fontSize="12" fontWeight="600" fill="#e11d48">cosφ = R / Z (Power Factor)</text>
          <text x="395" y="220" fontSize="12" fontWeight="600" fill="#0284c7">Vrms = V₀ / √2 ≈ 0.707 V₀</text>
        </Frame>
      );

    case "quantum-photoelectric-xray":
      if (variant === "graph") {
        return (
          <Frame
            title="Einstein's Photoelectric KEmax vs. Frequency & X-Ray Spectrum"
            subtitle="KEmax = hf − φ₀: straight lines for all metals share universal slope = Planck's constant h"
            className={className}
          >
            <line x1="90" y1="220" x2="550" y2="220" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="285" x2="90" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="275" x2="345" y2="65" stroke="#4f46e5" strokeWidth="3.5" />
            <line x1="90" y1="275" x2="156" y2="220" stroke="#4f46e5" strokeDasharray="4 4" strokeWidth="2" />
            <line x1="215" y1="255" x2="465" y2="65" stroke="#059669" strokeWidth="3.5" />
            <circle cx="156" cy="220" r="5" fill="#e11d48" />
            <circle cx="261" cy="220" r="5" fill="#059669" />
            <text x="148" y="238" fontSize="11" fontWeight="700" fill="#e11d48">f₀₁</text>
            <text x="253" y="238" fontSize="11" fontWeight="700" fill="#059669">f₀₂</text>
            <LabelPill x={198} y={96} text="Parallel lines: slope = h" color="#4f46e5" />
            <LabelPill x={355} y={180} text="Cut-off X-ray λmin = hc / eV" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Photoelectric Cell & Stopping Potential (eVs)"
          subtitle="Instantaneous emission occurs only when f ≥ f₀; intensity controls photocurrent, frequency controls KEmax"
          className={className}
        >
          <rect x="95" y="75" width="235" height="175" rx="22" fill="#e0f2fe" fillOpacity="0.55" stroke="#0284c7" strokeWidth="3" />
          <path d="M 135 110 Q 120 162 135 215" fill="none" stroke="#4f46e5" strokeWidth="6" />
          <line x1="285" y1="115" x2="285" y2="210" stroke="#334155" strokeWidth="5" />
          {/* Photons */}
          <line x1="245" y1="88" x2="145" y2="148" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
          <line x1="265" y1="108" x2="145" y2="178" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
          {/* Electrons */}
          <line x1="145" y1="158" x2="270" y2="158" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" markerEnd="url(#arrowEmerald)" />
          <LabelPill x={165} y={54} text="Incident Photons E = hf" color="#b45309" />
          <LabelPill x={365} y={92} text="KEmax = eVs = hf − φ₀" color="#4f46e5" />
          <LabelPill x={365} y={142} text="de Broglie: λ = h / mv" color="#059669" />
          <LabelPill x={365} y={192} text="X-ray λmin (Å) = 12400 / V" color="#e11d48" />
        </Frame>
      );

    case "atomic-nuclear-physics":
      if (variant === "graph") {
        return (
          <Frame
            title="Nuclear Binding Energy per Nucleon & Exponential Decay"
            subtitle="Peak stability near Fe-56 (~8.8 MeV/nucleon); fusion (light) & fission (heavy) release ΔBE"
            className={className}
          >
            {/* BE/A curve */}
            <g transform="translate(20, 20)">
              <line x1="55" y1="230" x2="310" y2="230" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <line x1="55" y1="230" x2="55" y2="35" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <path d="M 65 215 Q 90 65 135 55 Q 200 62 295 88" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
              <circle cx="135" cy="55" r="5" fill="#059669" />
              <LabelPill x={95} y={38} text="Fe-56 (8.8 MeV)" color="#059669" />
              <text x="200" y="250" fontSize="10.5" fontWeight="700" fill="#0f172a">Mass Number A</text>
            </g>
            {/* Decay N(t) */}
            <g transform="translate(330, 20)">
              <line x1="40" y1="230" x2="280" y2="230" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <line x1="40" y1="230" x2="40" y2="35" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
              <path d="M 40 50 Q 105 185 265 220" fill="none" stroke="#e11d48" strokeWidth="3.5" />
              <circle cx="95" cy="140" r="4.5" fill="#0284c7" />
              <circle cx="150" cy="185" r="4.5" fill="#0284c7" />
              <LabelPill x={90} y={76} text="N = N₀ e^(−λt)" color="#e11d48" />
              <LabelPill x={105} y={136} text="T½ = 0.693 / λ" color="#0284c7" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Bohr Hydrogen Energy Levels & Spectral Series"
          subtitle="En = −13.6 / n² eV; Balmer visible lines jump to n=2, Lyman UV jumps to n=1"
          className={className}
        >
          <line x1="85" y1="255" x2="365" y2="255" stroke="#0f172a" strokeWidth="3" />
          <line x1="85" y1="168" x2="365" y2="168" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="85" y1="115" x2="365" y2="115" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="85" y1="80" x2="365" y2="80" stroke="#059669" strokeWidth="2.5" />
          <line x1="85" y1="54" x2="365" y2="54" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="2" />

          <line x1="165" y1="168" x2="165" y2="252" stroke="#7c3aed" strokeWidth="2.5" markerEnd="url(#arrowIndigo)" />
          <line x1="245" y1="115" x2="245" y2="165" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
          <line x1="295" y1="80" x2="295" y2="165" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrowEmerald)" />

          <text x="42" y="259" fontSize="11" fontWeight="700" fill="#0f172a">n=1</text>
          <text x="42" y="172" fontSize="11" fontWeight="700" fill="#4f46e5">n=2</text>
          <text x="42" y="119" fontSize="11" fontWeight="700" fill="#0284c7">n=3</text>
          <text x="42" y="84" fontSize="11" fontWeight="700" fill="#059669">n=4</text>
          <text x="38" y="58" fontSize="11" fontWeight="700" fill="#475569">n=∞</text>

          <LabelPill x={390} y={62} text="0 eV (Ionized)" color="#475569" />
          <LabelPill x={390} y={115} text="−1.51 eV (n=3)" color="#0284c7" />
          <LabelPill x={390} y={168} text="−3.4 eV (Balmer)" color="#4f46e5" />
          <LabelPill x={390} y={255} text="−13.6 eV (Lyman)" color="#0f172a" />
        </Frame>
      );

    case "semiconductors-diodes-transistors":
      if (variant === "graph") {
        return (
          <Frame
            title="p–n Junction Diode V–I Characteristic Curve"
            subtitle="Forward knee voltage (~0.7 V Si, ~0.3 V Ge); Reverse Zener breakdown stabilizes DC voltage"
            className={className}
          >
            <line x1="65" y1="185" x2="575" y2="185" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <line x1="315" y1="290" x2="315" y2="38" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
            <path d="M 315 185 L 385 182 Q 410 176 435 55" fill="none" stroke="#059669" strokeWidth="3.5" />
            <path d="M 315 185 L 175 192 L 160 282" fill="none" stroke="#e11d48" strokeWidth="3.5" />
            <circle cx="388" cy="182" r="5" fill="#059669" />
            <circle cx="175" cy="192" r="5" fill="#e11d48" />
            <LabelPill x={365} y={154} text="Knee (~0.7 V Si)" color="#059669" />
            <LabelPill x={85} y={222} text="Zener Breakdown (−Vz)" color="#e11d48" />
            <LabelPill x={445} y={76} text="Forward Bias (+I mA)" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="p–n Junction Depletion Layer & CE Transistor Current Gain"
          subtitle="Depletion barrier opposes diffusion; CE transistor satisfies IE = IB + IC and β = IC/IB"
          className={className}
        >
          <rect x="65" y="75" width="110" height="125" fill="#dbeafe" stroke="#0284c7" strokeWidth="2.5" />
          <rect x="175" y="75" width="55" height="125" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="230" y="75" width="110" height="125" fill="#fee2e2" stroke="#e11d48" strokeWidth="2.5" />
          <text x="120" y="142" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0369a1">p (h⁺)</text>
          <text x="202" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Barrier</text>
          <text x="285" y="142" textAnchor="middle" fontSize="16" fontWeight="700" fill="#be123c">n (e⁻)</text>
          <LabelPill x={115} y={232} text="Depletion narrows in Forward Bias" color="#4f46e5" />

          {/* NPN symbol */}
          <circle cx="485" cy="150" r="55" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
          <line x1="468" y1="120" x2="468" y2="180" stroke="#0f172a" strokeWidth="4" />
          <line x1="415" y1="150" x2="468" y2="150" stroke="#4f46e5" strokeWidth="3" />
          <line x1="468" y1="135" x2="515" y2="105" stroke="#059669" strokeWidth="3" />
          <line x1="468" y1="165" x2="515" y2="195" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <LabelPill x={410} y={232} text="IE = IB + IC  |  β = α/(1−α)" color="#059669" />
        </Frame>
      );

    case "units-dimensions-errors":
      if (variant === "graph") {
        return (
          <Frame
            title="Dimensional Homogeneity & Error Propagation"
            subtitle="For Z = A^p B^q / C^r, fractional errors ALWAYS add: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)"
            className={className}
          >
            <rect x="45" y="45" width="260" height="220" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <text x="65" y="78" fontSize="13" fontWeight="700" fill="#4f46e5">Shared Dimensional Twins:</text>
            <text x="65" y="108" fontSize="11.5" fontWeight="600" fill="#0f172a">[ML²T⁻²] : Work, Energy, Torque</text>
            <text x="65" y="136" fontSize="11.5" fontWeight="600" fill="#0f172a">[ML⁻¹T⁻²] : Stress, P, Y, B, η</text>
            <text x="65" y="164" fontSize="11.5" fontWeight="600" fill="#0f172a">[ML²T⁻¹] : Planck h, Angular L</text>
            <text x="65" y="192" fontSize="11.5" fontWeight="600" fill="#0f172a">[T] : RC, L/R, √(LC)</text>
            <text x="65" y="220" fontSize="11.5" fontWeight="600" fill="#0f172a">[T⁻¹] : Freq f, ω, Decay λ, H₀</text>

            <rect x="335" y="45" width="260" height="220" rx="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="355" y="78" fontSize="13" fontWeight="700" fill="#312e81">Uncertainty Budget (Z = A²B / √C)</text>
            <rect x="355" y="102" width="175" height="24" rx="5" fill="#e11d48" />
            <text x="365" y="118" fontSize="11" fontWeight="700" fill="#ffffff">2 × (ΔA/A) — Power 2 dominates!</text>
            <rect x="355" y="142" width="95" height="24" rx="5" fill="#0284c7" />
            <text x="365" y="158" fontSize="11" fontWeight="700" fill="#ffffff">1 × (ΔB/B)</text>
            <rect x="355" y="182" width="60" height="24" rx="5" fill="#059669" />
            <text x="365" y="198" fontSize="11" fontWeight="700" fill="#ffffff">½ (ΔC/C)</text>
            <LabelPill x={355} y={244} text="Errors NEVER subtract: Δ(A−B)=ΔA+ΔB" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Vernier Calipers & Micrometer Screw Gauge Scales"
          subtitle="Reading = MSR + (Coinciding Division × LC) − (± Zero Error)"
          className={className}
        >
          {/* Main scale & Vernier */}
          <rect x="55" y="70" width="530" height="54" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
          <line x1="85" y1="124" x2="85" y2="96" stroke="#0f172a" strokeWidth="2" />
          <line x1="135" y1="124" x2="135" y2="96" stroke="#0f172a" strokeWidth="2" />
          <line x1="185" y1="124" x2="185" y2="96" stroke="#0f172a" strokeWidth="2" />
          <line x1="235" y1="124" x2="235" y2="96" stroke="#0f172a" strokeWidth="2" />
          <line x1="285" y1="124" x2="285" y2="96" stroke="#0f172a" strokeWidth="2" />
          <line x1="335" y1="124" x2="335" y2="96" stroke="#0f172a" strokeWidth="2" />
          <text x="80" y="90" fontSize="11" fontWeight="700" fill="#0f172a">0</text>
          <text x="180" y="90" fontSize="11" fontWeight="700" fill="#0f172a">1 cm</text>
          <text x="280" y="90" fontSize="11" fontWeight="700" fill="#0f172a">2 cm</text>

          <rect x="155" y="130" width="230" height="44" rx="6" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="175" y1="130" x2="175" y2="152" stroke="#4f46e5" strokeWidth="2" />
          <line x1="235" y1="130" x2="235" y2="152" stroke="#e11d48" strokeWidth="3" />
          <line x1="295" y1="130" x2="295" y2="152" stroke="#4f46e5" strokeWidth="2" />
          <text x="182" y="166" fontSize="11" fontWeight="700" fill="#312e81">Vernier Scale (N VSD = (N−1) MSD)</text>
          <LabelPill x={185} y={208} text="LC_vernier = 1 MSD / N  (typical 0.1 mm)" color="#4f46e5" />
          <LabelPill x={150} y={256} text="LC_screw = Pitch / Circular Divs (typical 0.01 mm)" color="#059669" />
        </Frame>
      );

    case "hygrometry-heat-transfer":
      if (variant === "graph") {
        return (
          <Frame
            title="Blackbody Wien's Shift & Newton's Cooling Curve"
            subtitle="Hotter body increases total intensity ∝ T⁴ while peak wavelength shifts shorter (λ_m T = const)"
            className={className}
          >
            <line x1="80" y1="260" x2="555" y2="260" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="80" y1="260" x2="80" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 95 256 C 145 252, 165 60, 200 62 C 250 65, 315 225, 515 252" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="3.5" />
            <path d="M 105 258 C 175 254, 225 148, 270 148 C 325 148, 390 238, 515 256" fill="none" stroke="#e11d48" strokeWidth="3" strokeDasharray="5 3" />
            <line x1="196" y1="62" x2="196" y2="260" stroke="#4f46e5" strokeDasharray="3 3" strokeWidth="1.5" />
            <line x1="270" y1="148" x2="270" y2="260" stroke="#e11d48" strokeDasharray="3 3" strokeWidth="1.5" />
            <text x="495" y="280" fontSize="11.5" fontWeight="700" fill="#0f172a">λ</text>
            <text x="42" y="48" fontSize="11.5" fontWeight="700" fill="#0f172a">E_λ</text>
            <LabelPill x={225} y={62} text="T₂ (Hotter: shorter λ_m, Area ∝ T⁴)" color="#4f46e5" />
            <LabelPill x={315} y={146} text="T₁ (Cooler: longer λ_m)" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Series Composite Slab Conduction & Interface Temperature"
          subtitle="Equal steady heat current H = ΔT / R_th flows through both slabs; k_eq = 2k₁k₂/(k₁+k₂) for equal L"
          className={className}
        >
          <rect x="85" y="95" width="70" height="130" rx="6" fill="#ef4444" fillOpacity="0.88" />
          <rect x="155" y="105" width="160" height="110" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
          <rect x="315" y="105" width="160" height="110" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
          <rect x="475" y="95" width="70" height="130" rx="6" fill="#0ea5e9" fillOpacity="0.88" />
          <text x="120" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">T₁ (Hot)</text>
          <text x="235" y="165" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#9a3412">k₁, L₁</text>
          <text x="395" y="165" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#075985">k₂, L₂</text>
          <text x="510" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">T₂ (Cold)</text>
          <line x1="175" y1="132" x2="455" y2="132" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <LabelPill x={270} y={70} text="Junction T_j (H₁ = H₂)" color="#4f46e5" />
          <LabelPill x={175} y={260} text="R_th = L/(kA)  |  RH = SVP(dp)/SVP(T)" color="#059669" />
        </Frame>
      );

    case "waves-strings-pipes-acoustics":
      if (variant === "graph") {
        return (
          <Frame
            title="String Harmonics (p = 1, 2, 3) & Decibel Intensity Scale"
            subtitle="Every +10 dB multiplies sound intensity 10×; string frequency scales as f_p = (p/2L)√(T/μ)"
            className={className}
          >
            <line x1="80" y1="95" x2="360" y2="95" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M 80 95 Q 220 45 360 95" fill="none" stroke="#4f46e5" strokeWidth="3" />
            <path d="M 80 95 Q 220 145 360 95" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="4 3" />
            <LabelPill x={380} y={96} text="1st Harmonic (p=1): f₁" color="#4f46e5" />

            <line x1="80" y1="205" x2="360" y2="205" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M 80 205 Q 150 160 220 205 Q 290 250 360 205" fill="none" stroke="#059669" strokeWidth="3" />
            <path d="M 80 205 Q 150 250 220 205 Q 290 160 360 205" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="220" cy="205" r="5" fill="#e11d48" />
            <LabelPill x={380} y={206} text="2nd Harmonic (1st overtone): 2f₁" color="#059669" />

            <LabelPill x={125} y={272} text="β = 10 log₁₀(I / I₀)  |  +3 dB = 2× Intensity" color="#e11d48" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Sonometer String & Resonance Air Column Apparatus"
          subtitle="Resonance tube eliminates end correction e via v = 2f(l₂ − l₁); e ≈ 0.6 r = (l₂ − 3l₁)/2"
          className={className}
        >
          {/* Sonometer */}
          <rect x="45" y="155" width="245" height="36" rx="5" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <polygon points="85,155 95,135 105,155" fill="#334155" />
          <polygon points="225,155 235,135 245,155" fill="#334155" />
          <line x1="45" y1="135" x2="295" y2="135" stroke="#4f46e5" strokeWidth="2.5" />
          <path d="M 95 135 Q 165 110 235 135" fill="none" stroke="#e11d48" strokeWidth="2.5" />
          <rect x="285" y="175" width="24" height="34" rx="3" fill="#64748b" />
          <text x="297" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">T</text>
          <LabelPill x={52} y={76} text="Sonometer: f = (1/2L)√(T/μ)" color="#4f46e5" />

          {/* Resonance Tube */}
          <rect x="385" y="75" width="38" height="190" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
          <rect x="387" y="195" width="34" height="68" fill="#7dd3fc" />
          <path d="M 387 195 Q 421 155 421 75" fill="none" stroke="#059669" strokeWidth="2.5" />
          <path d="M 421 195 Q 387 155 387 75" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
          <LabelPill x={440} y={96} text="l₁ + e = λ/4" color="#059669" />
          <LabelPill x={440} y={146} text="l₂ + e = 3λ/4" color="#0284c7" />
          <LabelPill x={440} y={205} text="v = 2f(l₂ − l₁)" color="#e11d48" />
        </Frame>
      );

    case "geomagnetism-magnetic-materials":
      if (variant === "graph") {
        return (
          <Frame
            title="Curie's Law χ(T) & Magnetic Material Classification"
            subtitle="Paramagnetic χ = C/T drops with temperature; Diamagnets have −1 < χ < 0; Ferromagnets lose domains above Tc"
            className={className}
          >
            <line x1="85" y1="220" x2="555" y2="220" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="85" y1="275" x2="85" y2="42" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <path d="M 110 62 Q 165 180 510 210" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <line x1="85" y1="242" x2="510" y2="242" stroke="#e11d48" strokeWidth="3" />
            <text x="525" y="236" fontSize="12" fontWeight="700" fill="#0f172a">T (K)</text>
            <text x="52" y="48" fontSize="12" fontWeight="700" fill="#0f172a">χ</text>
            <LabelPill x={180} y={92} text="Para: χ = C / T (Curie)" color="#4f46e5" />
            <LabelPill x={180} y={266} text="Dia: χ < 0 (const, Bi/Cu/H₂O)" color="#e11d48" />
            <LabelPill x={355} y={155} text="Ferro above Tc → Para" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Earth's Magnetic Elements (BH, BV, Dip δ) & Hall Probe"
          subtitle="BH = B cosδ, BV = B sinδ, tanδ = BV/BH; Hall Voltage VH = BI/(nqt) reveals carrier sign"
          className={className}
        >
          {/* Geomagnetic triangle */}
          <g transform="translate(65, 70)">
            <line x1="20" y1="30" x2="225" y2="30" stroke="#059669" strokeWidth="3.5" markerEnd="url(#arrowEmerald)" />
            <line x1="20" y1="30" x2="20" y2="170" stroke="#0284c7" strokeWidth="3.5" markerEnd="url(#arrowSky)" />
            <line x1="20" y1="30" x2="225" y2="170" stroke="#4f46e5" strokeWidth="3.5" markerEnd="url(#arrowIndigo)" />
            <path d="M 85 30 A 65 65 0 0 1 73 66" fill="none" stroke="#e11d48" strokeWidth="2.5" />
            <text x="94" y="58" fontSize="13" fontWeight="700" fill="#e11d48">δ (Dip)</text>
            <LabelPill x={115} y={16} text="BH = B cosδ" color="#059669" />
            <LabelPill x={25} y={120} text="BV = B sinδ" color="#0284c7" />
            <LabelPill x={115} y={155} text="Total Earth B" color="#4f46e5" />
          </g>

          {/* Hall slab */}
          <rect x="375" y="105" width="200" height="72" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <line x1="345" y1="141" x2="425" y2="141" stroke="#e11d48" strokeWidth="3" markerEnd="url(#arrowRose)" />
          <text x="475" y="145" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400e">⊗ B ⊥ I</text>
          <text x="475" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">+ + + + +</text>
          <text x="475" y="196" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">− − − − −</text>
          <LabelPill x={385} y={238} text="VH = BI / (nqt)  |  cot²δ = cot²δ₁ + cot²δ₂" color="#4f46e5" />
        </Frame>
      );

    case "electromagnetic-waves-maxwell":
      if (variant === "graph") {
        return (
          <Frame
            title="Electromagnetic Spectrum & Energy Split"
            subtitle="c = fλ = 1/√(μ₀ε₀); shorter wavelength λ means higher frequency f and higher photon energy hf"
            className={className}
          >
            <rect x="45" y="75" width="550" height="62" rx="10" fill="#ffffff" stroke="#334155" strokeWidth="2" />
            <rect x="47" y="77" width="85" height="58" rx="8" fill="#c7d2fe" />
            <rect x="132" y="77" width="80" height="58" fill="#bae6fd" />
            <rect x="212" y="77" width="80" height="58" fill="#fde68a" />
            <rect x="292" y="77" width="50" height="58" fill="#bbf7d0" />
            <rect x="342" y="77" width="80" height="58" fill="#ddd6fe" />
            <rect x="422" y="77" width="85" height="58" fill="#fbcfe8" />
            <rect x="507" y="77" width="86" height="58" rx="8" fill="#fecaca" />

            <text x="89" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e1b4b">Radio</text>
            <text x="172" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">Micro</text>
            <text x="252" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">Infrared</text>
            <text x="317" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#14532d">Vis</text>
            <text x="382" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4c1d95">UV</text>
            <text x="464" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#831843">X-Ray</text>
            <text x="550" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7f1d1d">Gamma</text>

            <line x1="65" y1="168" x2="575" y2="168" stroke="#4f46e5" strokeWidth="3" markerEnd="url(#arrowIndigo)" />
            <LabelPill x={225} y={196} text="Frequency f & Photon Energy E = hf INCREASES →" color="#4f46e5" />
            <LabelPill x={145} y={248} text="u_total = ½ε₀E² + B²/(2μ₀)  [50% E + 50% B]" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Transverse Electromagnetic Wave (E ⊥ B ⊥ c)"
          subtitle="E and B oscillate orthogonally in space yet IN PHASE in time; c = E₀ / B₀ = 1/√(μ₀ε₀)"
          className={className}
        >
          <line x1="60" y1="165" x2="575" y2="165" stroke="#334155" strokeWidth="2" markerEnd="url(#arrowSlate)" />
          <line x1="60" y1="265" x2="60" y2="48" stroke="#e11d48" strokeWidth="2" markerEnd="url(#arrowRose)" />
          {/* E wave (vertical) */}
          <path d="M 60 165 C 115 55, 175 55, 230 165 C 285 275, 345 275, 400 165 C 455 55, 515 55, 560 165" fill="#e11d48" fillOpacity="0.12" stroke="#e11d48" strokeWidth="3.5" />
          {/* B wave (slanted perspective) */}
          <path d="M 60 165 C 125 205, 185 205, 230 165 C 275 125, 335 125, 400 165 C 465 205, 525 205, 560 165" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="6 3" />
          <LabelPill x={92} y={56} text="E-field (along y)" color="#e11d48" />
          <LabelPill x={275} y={96} text="B-field (along z)" color="#0284c7" />
          <LabelPill x={430} y={245} text="Propagation c = E × B" color="#059669" />
          <LabelPill x={70} y={245} text="Id = ε₀ dΦE/dt" color="#4f46e5" />
        </Frame>
      );

    case "particle-astrophysics-recent-trends":
      if (variant === "graph") {
        return (
          <Frame
            title="Hubble's Expanding Universe Law (v = H₀ d)"
            subtitle="Recession speed increases linearly with cosmic distance d; slope = H₀, inverse 1/H₀ ≈ 13.8 Gyr"
            className={className}
          >
            <line x1="90" y1="260" x2="555" y2="260" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="260" x2="90" y2="45" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arrowSlate)" />
            <line x1="90" y1="260" x2="515" y2="75" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="195" cy="214" r="5" fill="#e11d48" />
            <circle cx="315" cy="162" r="5" fill="#e11d48" />
            <circle cx="445" cy="106" r="5" fill="#e11d48" />
            <text x="510" y="280" fontSize="11.5" fontWeight="700" fill="#0f172a">Distance d (Mpc)</text>
            <text x="38" y="50" fontSize="11.5" fontWeight="700" fill="#0f172a">v (km/s)</text>
            <LabelPill x={235} y={118} text="Slope = H₀ ≈ 70 km/s/Mpc" color="#4f46e5" />
            <LabelPill x={285} y={208} text="Chandrasekhar Limit = 1.4 M_sun" color="#059669" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Quark Structure (p=uud, n=udd) & Earth Seismic Waves"
          subtitle="S-waves cannot pass Earth's liquid outer core (creating shadow zone), while P-waves refract across"
          className={className}
        >
          {/* Proton & Neutron */}
          <circle cx="155" cy="145" r="70" fill="#eef2ff" stroke="#4f46e5" strokeWidth="3" />
          <circle cx="132" cy="122" r="18" fill="#e11d48" />
          <circle cx="178" cy="122" r="18" fill="#e11d48" />
          <circle cx="155" cy="168" r="18" fill="#0284c7" />
          <text x="132" y="127" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">u</text>
          <text x="178" y="127" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">u</text>
          <text x="155" y="173" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">d</text>
          <LabelPill x={75} y={54} text="Proton = uud (+1e)" color="#4f46e5" />
          <LabelPill x={60} y={248} text="Neutron = udd (0)  |  e⁻ = Lepton" color="#0284c7" />

          {/* Earth Core P vs S */}
          <circle cx="465" cy="155" r="90" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
          <circle cx="465" cy="155" r="46" fill="#ef4444" fillOpacity="0.85" stroke="#991b1b" strokeWidth="2" />
          <path d="M 465 65 Q 430 155 465 245" fill="none" stroke="#059669" strokeWidth="3" />
          <path d="M 465 65 Q 395 110 382 175" fill="none" stroke="#4f46e5" strokeWidth="3" strokeDasharray="4 3" />
          <LabelPill x={385} y={48} text="P-wave crosses liquid core" color="#059669" />
          <LabelPill x={380} y={266} text="S-wave blocked by liquid core!" color="#e11d48" />
        </Frame>
      );

    case "digital-logic-communications":
    default:
      if (variant === "graph") {
        return (
          <Frame
            title="Amplitude Modulation (AM) Envelope & Modulation Index"
            subtitle="μ = Am / Ac ≤ 1 prevents overmodulation distortion; AM bandwidth = 2fm with two sidebands"
            className={className}
          >
            <line x1="55" y1="170" x2="585" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M 65 110 Q 150 55 235 110 Q 320 155 405 110 Q 490 55 575 110" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 3" />
            <path d="M 65 230 Q 150 285 235 230 Q 320 185 405 230 Q 490 285 575 230" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 3" />
            <path d="M 65 170 L 85 100 L 105 245 L 125 85 L 145 265 L 165 78 L 185 262 L 205 92 L 225 240 L 245 120 L 265 215 L 285 138 L 305 198 L 325 142 L 345 198 L 365 132 L 385 215 L 405 115 L 425 238 L 445 92 L 465 262 L 485 78 L 505 265 L 525 85 L 545 245 L 565 105" fill="none" stroke="#4f46e5" strokeWidth="2" />
            <LabelPill x={75} y={54} text="Envelope (Vmax, Vmin)" color="#e11d48" />
            <LabelPill x={340} y={54} text="μ = (Vmax − Vmin)/(Vmax + Vmin)" color="#4f46e5" />
          </Frame>
        );
      }
      return (
        <Frame
          title="Universal NAND Gate & Optical Fiber Total Internal Reflection"
          subtitle="NAND = AND + NOT: Y = (A·B)' outputs 0 only when both inputs are 1; Fiber guides light via TIR (θ > θc)"
          className={className}
        >
          {/* NAND Gate */}
          <line x1="65" y1="115" x2="135" y2="115" stroke="#334155" strokeWidth="3" />
          <line x1="65" y1="165" x2="135" y2="165" stroke="#334155" strokeWidth="3" />
          <path d="M 135 90 L 185 90 A 50 50 0 0 1 185 190 L 135 190 Z" fill="#eef2ff" stroke="#4f46e5" strokeWidth="3" />
          <circle cx="244" cy="140" r="8" fill="#ffffff" stroke="#e11d48" strokeWidth="3" />
          <line x1="252" y1="140" x2="310" y2="140" stroke="#334155" strokeWidth="3" />
          <text x="165" y="146" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312e81">NAND</text>
          <LabelPill x={90} y={228} text="Y = (A·B)' = A' + B' (De Morgan)" color="#4f46e5" />

          {/* Optical Fiber */}
          <rect x="355" y="88" width="240" height="22" fill="#cbd5e1" />
          <rect x="355" y="110" width="240" height="60" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="355" y="170" width="240" height="22" fill="#cbd5e1" />
          <polyline points="355,140 415,112 475,168 535,112 595,145" fill="none" stroke="#e11d48" strokeWidth="3" />
          <LabelPill x={375} y={70} text="Cladding n₂ < Core n₁ (TIR)" color="#0284c7" />
          <LabelPill x={390} y={228} text="NA = √(n₁² − n₂²)" color="#e11d48" />
        </Frame>
      );
  }
};
