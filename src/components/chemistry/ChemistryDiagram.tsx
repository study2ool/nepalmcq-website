import React from "react";

export type ChemistryDiagramVariant = "concept" | "graph";

interface ChemistryDiagramProps {
  topicId: string;
  variant?: ChemistryDiagramVariant;
  className?: string;
}

export function getChemistryVisualLabels(topicId: string): {
  primaryLabel: string;
  conceptLabel: string;
  graphLabel: string;
} {
  const labels: Record<string, { concept: string; graph: string }> = {
    "stoichiometry-mole-redox": {
      concept: "Mole Hub & Redox Split",
      graph: "Equivalents & Limiting Bar",
    },
    "atomic-structure-quantum": {
      concept: "Bohr Shells & Orbitals",
      graph: "H-Spectrum Lyman/Balmer",
    },
    "chemical-bonding-vsepr-mot": {
      concept: "VSEPR Shapes & Angles",
      graph: "MOT O₂ vs N₂ Energy Levels",
    },
    "states-of-matter-solid-state": {
      concept: "SC / BCC / FCC Unit Cells",
      graph: "Real Gas Z vs P & Bragg",
    },
    "chemical-thermodynamics-hess": {
      concept: "Hess & Born-Haber Cycle",
      graph: "ΔG = ΔH − TΔS Regimes",
    },
    "chemical-ionic-equilibrium": {
      concept: "Buffer & Common Ion Shift",
      graph: "Titration pH & Indicator Curve",
    },
    "volumetric-solutions-colligative": {
      concept: "Titration & Osmosis Setup",
      graph: "Raoult ΔTb / ΔTf Diagram",
    },
    "electrochemistry-kinetics": {
      concept: "Daniell Cell & Salt Bridge",
      graph: "Arrhenius Ea & 1st-Order Plot",
    },
    "periodic-table-periodicity": {
      concept: "s/p/d/f Block & Diagonals",
      graph: "IE₁ Period 2 Anomalies",
    },
    "hydrogen-s-block-alkali": {
      concept: "H₂O₂ Book & Solvay Flow",
      graph: "Group 2 Solubility Trends",
    },
    "p-block-halogens-nonmetals": {
      concept: "Contact & Ostwald Flow",
      graph: "Halogen Bond & Acid Trends",
    },
    "metallurgy-extraction-metals": {
      concept: "Blast Furnace & Flotation",
      graph: "Ellingham ΔG° vs T Plot",
    },
    "transition-coordination-chemistry": {
      concept: "Octahedral CFT & Ligands",
      graph: "t₂g / e_g Splitting Energy",
    },
    "qualitative-environmental-chemistry": {
      concept: "Cation Groups I–V Flow",
      graph: "Ozone Depletion & BOD Curve",
    },
    "goc-iupac-isomerism": {
      concept: "Resonance & Stereoisomers",
      graph: "Carbocation vs Carbanion",
    },
    "hydrocarbons-alkane-alkene-alkyne": {
      concept: "Markovnikov vs Peroxide",
      graph: "Ethane Conformational Energy",
    },
    "aromatic-benzene-electrophilic": {
      concept: "Benzene EAS & Directors",
      graph: "Arenium σ-Complex Profile",
    },
    "haloalkanes-haloarenes": {
      concept: "SN2 Inversion vs SN1",
      graph: "SN2 vs SN1 Energy Profile",
    },
    "alcohols-phenols-ethers": {
      concept: "Lucas & Victor Meyer Flow",
      graph: "Acid Strength pKa Ladder",
    },
    "aldehydes-ketones-carboxylic": {
      concept: "Aldol vs Cannizzaro Split",
      graph: "Carbonyl Reactivity Ladder",
    },
    "amines-nitro-diazonium": {
      concept: "Diazonium Synthetic Hub",
      graph: "Aqueous Basicity Comparison",
    },
    "biomolecules-polymers-applied": {
      concept: "DNA Base Pairs & Polymers",
      graph: "Mutarotation & C-14 Decay",
    },
    "volumetric-analysis-titrations": {
      concept: "Double-Indicator & Iodometry",
      graph: "Acid-Base pH Indicator Curves",
    },
    "chemical-kinetics-catalysis": {
      concept: "Catalyst Ea & RDS Mechanism",
      graph: "0th, 1st & 2nd Order Plots",
    },
    "surface-chemistry-colloids": {
      concept: "Adsorption & Electrical Layer",
      graph: "Freundlich & Hardy-Schulze",
    },
    "nuclear-chemistry-radioactivity": {
      concept: "α/β Decay & Soddy-Fajans",
      graph: "n/p Belt & Binding Energy",
    },
    "oxygen-ozone-water-chemistry": {
      concept: "O₃ Ozonizer & Calgon Flow",
      graph: "Oxide Acidity Period Trend",
    },
    "boron-carbon-silicon-pblock": {
      concept: "B₂H₆ Banana Bonds & Silicates",
      graph: "BX₃ Lewis Acidity Order",
    },
    "heavy-metals-hg-ag-compounds": {
      concept: "Calomel, Hypo & Steel Flow",
      graph: "Vitriol Hydrates & Redox",
    },
    "carboxylic-acids-derivatives": {
      concept: "Acyl Substitution Ladder",
      graph: "Carboxylic pKa Strength Order",
    },
    "polymers-plastics-rubbers": {
      concept: "Ziegler-Natta & Vulcanization",
      graph: "Monomer-to-Polymer Matrix",
    },
    "industrial-drugs-cement-paper": {
      concept: "Cement Kiln & Kraft Pulping",
      graph: "Drug Spectrum & NPK Ratio",
    },
  };

  const entry = labels[topicId];
  return {
    primaryLabel: "Topic Visual & Formula",
    conceptLabel: entry?.concept || "Reaction Schematic",
    graphLabel: entry?.graph || "Energy & Trend Plot",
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
    className={`w-full h-full select-none ${className}`}
    role="img"
    aria-label={title}
  >
    <defs>
      <linearGradient id="chemBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#ecfeff" />
      </linearGradient>
      <marker
        id="chemArrowIndigo"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L0,6 L7,3 z" fill="#4f46e5" />
      </marker>
      <marker
        id="chemArrowTeal"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L0,6 L7,3 z" fill="#0d9488" />
      </marker>
      <marker
        id="chemArrowRose"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L0,6 L7,3 z" fill="#e11d48" />
      </marker>
    </defs>

    <rect width="640" height="360" fill="url(#chemBgGrad)" rx="12" />
    <g stroke="#e2e8f0" strokeWidth="1" opacity="0.6">
      <line x1="0" y1="90" x2="640" y2="90" />
      <line x1="0" y1="180" x2="640" y2="180" />
      <line x1="0" y1="270" x2="640" y2="270" />
      <line x1="160" y1="0" x2="160" y2="360" />
      <line x1="320" y1="0" x2="320" y2="360" />
      <line x1="480" y1="0" x2="480" y2="360" />
    </g>

    <rect x="0" y="0" width="640" height="46" fill="#0f172a" rx="12" />
    <rect x="0" y="34" width="640" height="12" fill="#0f172a" />
    <text x="20" y="21" fontSize="13.5" fontWeight="700" fill="#f8fafc">
      {title}
    </text>
    <text x="20" y="38" fontSize="10.5" fill="#94a3b8">
      {subtitle}
    </text>

    {children}
  </svg>
);

const Pill: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
}> = ({ x, y, text, color = "#0f766e" }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      x="0"
      y="-11"
      width={Math.max(76, text.length * 6.5 + 18)}
      height="20"
      rx="5"
      fill="#ffffff"
      stroke={color}
      strokeWidth="1.2"
    />
    <text
      x="9"
      y="3"
      fontSize="10.5"
      fontWeight="700"
      fill={color}
      fontFamily="ui-monospace, SFMono-Regular, monospace"
    >
      {text}
    </text>
  </g>
);

export const ChemistryDiagram: React.FC<ChemistryDiagramProps> = ({
  topicId,
  variant = "concept",
  className = "",
}) => {
  switch (topicId) {
    case "stoichiometry-mole-redox":
      if (variant === "graph") {
        return (
          <Frame
            title="Equivalent Weight & Limiting Reagent Check"
            subtitle="KMnO₄ n-factor switches by medium; smallest (moles / coeff) limits yield"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="250" height="230" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="24" fontSize="12" fontWeight="700" fill="#312e81">KMnO₄ Equivalent Weights</text>
              <rect x="16" y="42" width="218" height="44" rx="6" fill="#fef2f2" stroke="#dc2626" />
              <text x="26" y="61" fontSize="11" fontWeight="700" fill="#991b1b">Acidic (H⁺): MnO₄⁻ → Mn²⁺</text>
              <text x="26" y="77" fontSize="10.5" fill="#7f1d1d">ΔON = 5  |  Eq. Wt = M / 5 = 31.6 g</text>
              <rect x="16" y="96" width="218" height="44" rx="6" fill="#fffbeb" stroke="#d97706" />
              <text x="26" y="115" fontSize="11" fontWeight="700" fill="#92400e">Neutral: MnO₄⁻ → MnO₂</text>
              <text x="26" y="131" fontSize="10.5" fill="#78350f">ΔON = 3  |  Eq. Wt = M / 3 = 52.7 g</text>
              <rect x="16" y="150" width="218" height="44" rx="6" fill="#ecfdf5" stroke="#059669" />
              <text x="26" y="169" fontSize="11" fontWeight="700" fill="#065f46">Strong Base: MnO₄⁻ → MnO₄²⁻</text>
              <text x="26" y="185" fontSize="10.5" fill="#064e3b">ΔON = 1  |  Eq. Wt = M / 1 = 158 g</text>
            </g>
            <g transform="translate(325, 72)">
              <rect x="0" y="0" width="270" height="230" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="24" fontSize="12" fontWeight="700" fill="#134e4a">Limiting Reagent: N₂ + 3H₂ → 2NH₃</text>
              <text x="16" y="48" fontSize="10.5" fill="#334155">Suppose 3 mol N₂ + 6 mol H₂:</text>
              <rect x="16" y="66" width="180" height="26" rx="5" fill="#dbeafe" />
              <text x="24" y="83" fontSize="10.5" fontWeight="700" fill="#1e40af">N₂ Ratio = 3 / 1 = 3.0 (Excess)</text>
              <rect x="16" y="102" width="120" height="26" rx="5" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
              <text x="24" y="119" fontSize="10.5" fontWeight="700" fill="#9f1239">H₂ Ratio = 6 / 3 = 2.0 (LIMITING)</text>
              <text x="16" y="156" fontSize="11" fontWeight="700" fill="#0f766e">Product NH₃ = 2 × 2.0 = 4.0 mol</text>
              <text x="16" y="176" fontSize="10.5" fill="#475569">Leftover N₂ = 3.0 − 2.0 = 1.0 mol</text>
              <Pill x={16} y={205} text="Law of Equivalence: N₁V₁ = N₂V₂" color="#4f46e5" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Central Mole Conversion Hub & Redox Balancing"
          subtitle="Always convert mass, STP gas volume, or particle count to moles (n) first"
          className={className}
        >
          <circle cx="320" cy="195" r="54" fill="#4f46e5" />
          <text x="320" y="191" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">MOLES (n)</text>
          <text x="320" y="210" textAnchor="middle" fontSize="10.5" fill="#e0e7ff">w / M = M·V(L)</text>
          <rect x="55" y="92" width="150" height="52" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
          <text x="130" y="115" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">Mass (w grams)</text>
          <text x="130" y="132" textAnchor="middle" fontSize="10.5" fill="#475569">n = w / Molar Mass</text>
          <rect x="435" y="92" width="155" height="52" rx="10" fill="#fff" stroke="#0284c7" strokeWidth="2" />
          <text x="512" y="115" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">Particles (N)</text>
          <text x="512" y="132" textAnchor="middle" fontSize="10.5" fill="#475569">N = n × 6.022×10²³</text>
          <rect x="55" y="255" width="165" height="52" rx="10" fill="#fff" stroke="#d97706" strokeWidth="2" />
          <text x="137" y="278" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">STP Gas Volume</text>
          <text x="137" y="295" textAnchor="middle" fontSize="10.5" fill="#475569">V(STP) = n × 22.4 L</text>
          <rect x="430" y="255" width="165" height="52" rx="10" fill="#fff" stroke="#e11d48" strokeWidth="2" />
          <text x="512" y="278" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">Gram-Equivalents</text>
          <text x="512" y="295" textAnchor="middle" fontSize="10.5" fill="#475569">n_eq = n × n-factor</text>
          <line x1="205" y1="130" x2="270" y2="165" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#chemArrowTeal)" />
          <line x1="370" y1="165" x2="435" y2="130" stroke="#4f46e5" strokeWidth="2.2" markerEnd="url(#chemArrowIndigo)" />
          <line x1="220" y1="268" x2="275" y2="230" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#chemArrowTeal)" />
          <line x1="365" y1="230" x2="430" y2="268" stroke="#e11d48" strokeWidth="2.2" markerEnd="url(#chemArrowRose)" />
        </Frame>
      );

    case "atomic-structure-quantum":
      if (variant === "graph") {
        return (
          <Frame
            title="Hydrogen Atomic Emission Series (Energy Levels)"
            subtitle="1/λ = R_H Z² (1/n₁² − 1/n₂²)  |  Lyman (UV), Balmer (Vis), Paschen (IR)"
            className={className}
          >
            <g transform="translate(65, 65)">
              {[
                { n: "n = ∞ (0 eV)", y: 20, col: "#475569" },
                { n: "n = 4 (−0.85 eV)", y: 55, col: "#64748b" },
                { n: "n = 3 (−1.51 eV)", y: 95, col: "#d97706" },
                { n: "n = 2 (−3.40 eV)", y: 155, col: "#0284c7" },
                { n: "n = 1 (−13.6 eV)", y: 235, col: "#4f46e5" },
              ].map((lvl) => (
                <g key={lvl.n}>
                  <line x1="0" y1={lvl.y} x2="360" y2={lvl.y} stroke={lvl.col} strokeWidth="2.5" />
                  <text x="372" y={lvl.y + 4} fontSize="11" fontWeight="700" fill={lvl.col}>{lvl.n}</text>
                </g>
              ))}
              <line x1="70" y1="155" x2="70" y2="232" stroke="#7c3aed" strokeWidth="2.5" markerEnd="url(#chemArrowIndigo)" />
              <line x1="110" y1="95" x2="110" y2="232" stroke="#7c3aed" strokeWidth="2.5" markerEnd="url(#chemArrowIndigo)" />
              <text x="65" y="255" fontSize="11" fontWeight="700" fill="#7c3aed">Lyman (UV)</text>
              <line x1="200" y1="95" x2="200" y2="152" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#chemArrowTeal)" />
              <line x1="235" y1="55" x2="235" y2="152" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#chemArrowTeal)" />
              <text x="180" y="175" fontSize="11" fontWeight="700" fill="#0d9488">Balmer (Visible)</text>
              <line x1="310" y1="55" x2="310" y2="92" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#chemArrowRose)" />
              <text x="275" y="114" fontSize="11" fontWeight="700" fill="#e11d48">Paschen (IR)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Bohr Orbits, Orbital Shapes & Quantum Numbers"
          subtitle="(n, l, m_l, m_s) address every e⁻  |  Radial nodes = n−l−1; Angular nodes = l"
          className={className}
        >
          <circle cx="155" cy="200" r="16" fill="#e11d48" />
          <text x="155" y="204" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">+Ze</text>
          <circle cx="155" cy="200" r="46" fill="none" stroke="#4f46e5" strokeWidth="2" />
          <circle cx="155" cy="200" r="78" fill="none" stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="155" cy="200" r="108" fill="none" stroke="#0284c7" strokeWidth="1.8" />
          <circle cx="201" cy="200" r="5" fill="#4f46e5" />
          <circle cx="155" cy="122" r="5" fill="#0d9488" />
          <text x="155" y="330" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">r_n = 0.529(n²/Z) Å  |  2πr = nλ</text>
          <g transform="translate(320, 75)">
            <rect x="0" y="0" width="280" height="240" rx="10" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#0f172a">Aufbau (n + l) & Spin Rules</text>
            <text x="16" y="52" fontSize="11" fill="#334155">• n = 1,2,3… (Shell size & energy)</text>
            <text x="16" y="74" fontSize="11" fill="#334155">• l = 0(s), 1(p), 2(d), 3(f) (Shape)</text>
            <text x="16" y="96" fontSize="11" fill="#334155">• m_l = −l … +l (2l + 1 orbitals)</text>
            <text x="16" y="118" fontSize="11" fill="#334155">• m_s = +½, −½ (Opposite spins)</text>
            <rect x="16" y="138" width="248" height="36" rx="6" fill="#eef2ff" stroke="#6366f1" />
            <text x="26" y="160" fontSize="11" fontWeight="700" fill="#3730a3">Cr: [Ar]3d⁵4s¹  |  Cu: [Ar]3d¹⁰4s¹</text>
            <Pill x={16} y={205} text="μ = √(n(n+2)) BM (Spin-only)" color="#e11d48" />
          </g>
        </Frame>
      );

    case "chemical-bonding-vsepr-mot":
      if (variant === "graph") {
        return (
          <Frame
            title="Molecular Orbital Energy Ordering: ≤14 e⁻ vs ≥15 e⁻"
            subtitle="2s–2p mixing puts π(2p) below σ(2p) in N₂; O₂ is paramagnetic (2 unpaired π* e⁻)"
            className={className}
          >
            <g transform="translate(40, 72)">
              <rect x="0" y="0" width="265" height="245" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="132" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">N₂ (14 e⁻, BO = 3, Diamagnetic)</text>
              <line x1="70" y1="60" x2="195" y2="60" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
              <text x="132" y="53" textAnchor="middle" fontSize="10" fill="#64748b">σ*2pz</text>
              <line x1="60" y1="95" x2="120" y2="95" stroke="#94a3b8" strokeWidth="2" />
              <line x1="145" y1="95" x2="205" y2="95" stroke="#94a3b8" strokeWidth="2" />
              <text x="132" y="112" textAnchor="middle" fontSize="10" fill="#64748b">π*2px , π*2py</text>
              <line x1="85" y1="148" x2="180" y2="148" stroke="#4f46e5" strokeWidth="3" />
              <text x="132" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3730a3">σ(2pz) [↑↓]</text>
              <line x1="60" y1="190" x2="120" y2="190" stroke="#0d9488" strokeWidth="3" />
              <line x1="145" y1="190" x2="205" y2="190" stroke="#0d9488" strokeWidth="3" />
              <text x="132" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">π(2px) [↑↓]  π(2py) [↑↓]  (LOWER!)</text>
            </g>
            <g transform="translate(335, 72)">
              <rect x="0" y="0" width="265" height="245" rx="10" fill="#fff" stroke="#e11d48" strokeWidth="2" />
              <text x="132" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9f1239">O₂ (16 e⁻, BO = 2, Paramagnetic)</text>
              <line x1="70" y1="60" x2="195" y2="60" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
              <text x="132" y="53" textAnchor="middle" fontSize="10" fill="#64748b">σ*2pz</text>
              <line x1="60" y1="100" x2="120" y2="100" stroke="#e11d48" strokeWidth="3" />
              <line x1="145" y1="100" x2="205" y2="100" stroke="#e11d48" strokeWidth="3" />
              <text x="132" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">π*2px [↑]  π*2py [↑]  (2 Unpaired!)</text>
              <line x1="60" y1="152" x2="120" y2="152" stroke="#0d9488" strokeWidth="3" />
              <line x1="145" y1="152" x2="205" y2="152" stroke="#0d9488" strokeWidth="3" />
              <text x="132" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">π(2px) [↑↓]  π(2py) [↑↓]</text>
              <line x1="85" y1="202" x2="180" y2="202" stroke="#4f46e5" strokeWidth="3" />
              <text x="132" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3730a3">σ(2pz) [↑↓]  (LOWER!)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="VSEPR Shapes, Hybridization & Lone Pair Repulsion"
          subtitle="Repulsion order: lp–lp > lp–bp > bp–bp compresses angles (109.5° → 107° → 104.5°)"
          className={className}
        >
          {[
            { x: 45, title: "CH₄ (sp³, 0 lp)", angle: "109.5° Tetrahedral", col: "#4f46e5" },
            { x: 235, title: "NH₃ (sp³, 1 lp)", angle: "107° Pyramidal", col: "#0d9488" },
            { x: 425, title: "H₂O (sp³, 2 lp)", angle: "104.5° Bent", col: "#0284c7" },
          ].map((item) => (
            <g key={item.title} transform={`translate(${item.x}, 78)`}>
              <rect x="0" y="0" width="170" height="165" rx="12" fill="#fff" stroke={item.col} strokeWidth="2" />
              <circle cx="85" cy="72" r="16" fill={item.col} />
              <line x1="85" y1="72" x2="45" y2="112" stroke="#334155" strokeWidth="3" />
              <line x1="85" y1="72" x2="125" y2="112" stroke="#334155" strokeWidth="3" />
              <circle cx="45" cy="112" r="8" fill="#cbd5e1" stroke="#334155" />
              <circle cx="125" cy="112" r="8" fill="#cbd5e1" stroke="#334155" />
              <text x="85" y="136" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{item.title}</text>
              <text x="85" y="153" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={item.col}>{item.angle}</text>
            </g>
          ))}
          <Pill x={45} y={290} text="SN = ½(V + M − C + A)  |  SF₄ (sp³d See-saw)  |  XeF₄ (sp³d² Sq. Planar)" color="#4f46e5" />
        </Frame>
      );

    case "states-of-matter-solid-state":
      if (variant === "graph") {
        return (
          <Frame
            title="Real Gas Compressibility Z = PV/nRT & Bragg Diffraction"
            subtitle="Z < 1 (dominant attraction: CO₂, NH₃); Z > 1 (dominant excluded volume b: H₂, He)"
            className={className}
          >
            <g transform="translate(55, 70)">
              <line x1="40" y1="160" x2="320" y2="160" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="230" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="115" x2="310" y2="115" stroke="#0f172a" strokeWidth="2" strokeDasharray="5 4" />
              <text x="315" y="119" fontSize="10.5" fontWeight="700" fill="#0f172a">Ideal (Z = 1)</text>
              <path d="M40,115 Q160,88 305,40" fill="none" stroke="#0284c7" strokeWidth="2.5" />
              <text x="230" y="55" fontSize="10.5" fontWeight="700" fill="#0284c7">H₂ / He (Z &gt; 1)</text>
              <path d="M40,115 Q120,210 210,140 T305,48" fill="none" stroke="#e11d48" strokeWidth="2.5" />
              <text x="115" y="198" fontSize="10.5" fontWeight="700" fill="#e11d48">CO₂ / CH₄ (Z &lt; 1 dip)</text>
              <text x="145" y="245" fontSize="11" fontWeight="700" fill="#334155">Pressure (P)</text>
            </g>
            <g transform="translate(405, 80)">
              <rect x="0" y="0" width="205" height="210" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Crystal Void & Bragg</text>
              <text x="16" y="54" fontSize="11" fill="#334155">• SC: Z=1, 52.4% packed</text>
              <text x="16" y="76" fontSize="11" fill="#334155">• BCC: Z=2, 68% packed</text>
              <text x="16" y="98" fontSize="11" fill="#334155">• FCC: Z=4, 74% packed</text>
              <text x="16" y="124" fontSize="11" fontWeight="700" fill="#0f766e">2d sinθ = nλ (Bragg)</text>
              <text x="16" y="150" fontSize="11" fontWeight="700" fill="#b45309">ρ = (Z·M) / (a³·N_A)</text>
              <text x="16" y="178" fontSize="10" fill="#475569">AgBr: Both Schottky &amp; Frenkel!</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Cubic Unit Cells: SC, BCC & FCC Packing Geometry"
          subtitle="Atoms per unit cell Z and edge-radius geometry for crystal density calculations"
          className={className}
        >
          {[
            { x: 40, name: "Simple Cubic (SC)", z: "Z = 1 | a = 2r", eff: "52.4% Packed", col: "#0284c7" },
            { x: 235, name: "Body-Centered (BCC)", z: "Z = 2 | √3a = 4r", eff: "68% Packed", col: "#0d9488" },
            { x: 430, name: "Face-Centered (FCC)", z: "Z = 4 | √2a = 4r", eff: "74% Packed", col: "#4f46e5" },
          ].map((cell, idx) => (
            <g key={cell.name} transform={`translate(${cell.x}, 78)`}>
              <rect x="0" y="0" width="170" height="210" rx="12" fill="#fff" stroke={cell.col} strokeWidth="2" />
              <rect x="42" y="34" width="86" height="86" fill="none" stroke={cell.col} strokeWidth="2" />
              <circle cx="42" cy="34" r="7" fill={cell.col} />
              <circle cx="128" cy="34" r="7" fill={cell.col} />
              <circle cx="42" cy="120" r="7" fill={cell.col} />
              <circle cx="128" cy="120" r="7" fill={cell.col} />
              {idx === 1 && <circle cx="85" cy="77" r="9" fill="#e11d48" />}
              {idx === 2 && (
                <>
                  <circle cx="85" cy="34" r="6" fill="#e11d48" />
                  <circle cx="85" cy="120" r="6" fill="#e11d48" />
                  <circle cx="85" cy="77" r="6" fill="#e11d48" />
                </>
              )}
              <text x="85" y="150" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{cell.name}</text>
              <text x="85" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={cell.col}>{cell.z}</text>
              <text x="85" y="190" textAnchor="middle" fontSize="10.5" fill="#475569">{cell.eff}</text>
            </g>
          ))}
        </Frame>
      );

    case "chemical-thermodynamics-hess":
      if (variant === "graph") {
        return (
          <Frame
            title="Four Spontaneity Regimes of ΔG = ΔH − TΔS"
            subtitle="Always convert ΔS from J/K to kJ/K! Spontaneous reaction requires ΔG < 0"
            className={className}
          >
            <g transform="translate(45, 72)">
              {[
                { x: 0, y: 0, title: "ΔH < 0, ΔS > 0", desc: "Always Spontaneous (All T)", bg: "#ecfdf5", bd: "#059669" },
                { x: 285, y: 0, title: "ΔH > 0, ΔS < 0", desc: "Never Spontaneous (Non-spont.)", bg: "#fef2f2", bd: "#dc2626" },
                { x: 0, y: 120, title: "ΔH < 0, ΔS < 0", desc: "Spontaneous at LOW T (T < ΔH/ΔS)", bg: "#eef2ff", bd: "#4f46e5" },
                { x: 285, y: 120, title: "ΔH > 0, ΔS > 0", desc: "Spontaneous at HIGH T (CaCO₃ Δ)", bg: "#fffbeb", bd: "#d97706" },
              ].map((q) => (
                <g key={q.title} transform={`translate(${q.x}, ${q.y})`}>
                  <rect x="0" y="0" width="265" height="100" rx="10" fill={q.bg} stroke={q.bd} strokeWidth="2" />
                  <text x="16" y="34" fontSize="13" fontWeight="800" fill={q.bd}>{q.title}</text>
                  <text x="16" y="62" fontSize="11.5" fontWeight="600" fill="#1e293b">{q.desc}</text>
                </g>
              ))}
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Born-Haber Lattice Cycle & Hess Enthalpy Conservation"
          subtitle="ΔH°_f = ΔH_sub + IE + ½D + EA + U_lattice  |  ΔH = ΔU + Δn_g RT"
          className={className}
        >
          <rect x="55" y="85" width="175" height="46" rx="8" fill="#fff" stroke="#0f172a" strokeWidth="2" />
          <text x="142" y="113" textAnchor="middle" fontSize="12" fontWeight="700">Na(s) + ½Cl₂(g)</text>
          <rect x="395" y="85" width="190" height="46" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
          <text x="490" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Na⁺(g) + Cl⁻(g)</text>
          <rect x="215" y="245" width="210" height="48" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
          <text x="320" y="274" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#065f46">NaCl(s) Crystal</text>
          <line x1="230" y1="108" x2="395" y2="108" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#chemArrowIndigo)" />
          <text x="312" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f46e5">ΔH_sub + IE + ½D + EA</text>
          <line x1="490" y1="131" x2="375" y2="245" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#chemArrowTeal)" />
          <text x="470" y="198" fontSize="10.5" fontWeight="700" fill="#0f766e">Lattice Energy (U)</text>
          <line x1="142" y1="131" x2="265" y2="245" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#chemArrowRose)" />
          <text x="148" y="198" fontSize="10.5" fontWeight="700" fill="#be123c">ΔH°_f(NaCl)</text>
        </Frame>
      );

    case "chemical-ionic-equilibrium":
      if (variant === "graph") {
        return (
          <Frame
            title="Acid–Base Titration Curve & Buffer Zone"
            subtitle="Buffer region pH ≈ pKa around half-equivalence; Equivalence sharp jump selects indicator"
            className={className}
          >
            <g transform="translate(65, 65)">
              <line x1="40" y1="220" x2="380" y2="220" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="220" stroke="#334155" strokeWidth="2" />
              <path d="M45,190 C110,165 180,160 205,135 C225,112 225,65 245,48 C275,38 330,36 370,35" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <rect x="85" y="145" width="95" height="30" rx="6" fill="#ecfdf5" stroke="#059669" />
              <text x="132" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">Buffer (pH≈pKa)</text>
              <circle cx="225" cy="94" r="5" fill="#e11d48" />
              <text x="238" y="96" fontSize="10.5" fontWeight="700" fill="#be123c">Equiv. Point (pH &gt; 7 for WA+SB)</text>
              <text x="180" y="245" fontSize="11" fontWeight="700" fill="#334155">Volume of Base Added (mL)</text>
              <text x="8" y="125" fontSize="11" fontWeight="700" fill="#334155">pH</text>
            </g>
            <g transform="translate(455, 85)">
              <Pill x={0} y={20} text="Kp = Kc(RT)^Δn" color="#4f46e5" />
              <Pill x={0} y={60} text="pH + pOH = 14" color="#0d9488" />
              <Pill x={0} y={100} text="Ksp(CaF₂) = 4s³" color="#e11d48" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Le Chatelier Shifts & Common Ion Precipitation"
          subtitle="K depends ONLY on Temperature; catalysts speed forward & reverse equally"
          className={className}
        >
          <g transform="translate(45, 76)">
            <rect x="0" y="0" width="260" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Le Chatelier Responses</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• ↑ Pressure → Fewer gas moles (n_g)</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• ↑ Temp → Endothermic (+ΔH) side</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• Inert gas at const V → NO shift</text>
            <text x="16" y="126" fontSize="11" fill="#334155">• Inert gas at const P → More moles</text>
            <Pill x={16} y={168} text="10⁻⁸ M HCl pH ≈ 6.98!" color="#e11d48" />
          </g>
          <g transform="translate(335, 76)">
            <rect x="0" y="0" width="260" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#134e4a">Acidic &amp; Basic Buffers</text>
            <text x="16" y="54" fontSize="11" fill="#334155">Acidic: CH₃COOH + CH₃COONa</text>
            <text x="16" y="74" fontSize="11" fontWeight="700" fill="#0f766e">pH = pKa + log([Salt]/[Acid])</text>
            <text x="16" y="108" fontSize="11" fill="#334155">Basic: NH₄OH + NH₄Cl</text>
            <text x="16" y="128" fontSize="11" fontWeight="700" fill="#0f766e">pOH = pKb + log([Salt]/[Base])</text>
            <Pill x={16} y={175} text="Precipitate forms if Qsp > Ksp" color="#0284c7" />
          </g>
        </Frame>
      );

    case "volumetric-solutions-colligative":
      if (variant === "graph") {
        return (
          <Frame
            title="Colligative Boiling Elevation & Freezing Depression"
            subtitle="Non-volatile solute lowers vapor pressure → raises b.p. (ΔTb) & lowers f.p. (ΔTf)"
            className={className}
          >
            <g transform="translate(75, 65)">
              <line x1="35" y1="220" x2="450" y2="220" stroke="#334155" strokeWidth="2" />
              <line x1="35" y1="20" x2="35" y2="220" stroke="#334155" strokeWidth="2" />
              <line x1="35" y1="75" x2="440" y2="75" stroke="#94a3b8" strokeDasharray="5 4" />
              <text x="445" y="79" fontSize="10" fontWeight="700" fill="#475569">1 atm</text>
              <path d="M120,175 Q220,145 310,75" fill="none" stroke="#0284c7" strokeWidth="3" />
              <path d="M145,192 Q245,162 348,75" fill="none" stroke="#e11d48" strokeWidth="3" />
              <text x="275" y="58" fontSize="10.5" fontWeight="700" fill="#0284c7">T°_b</text>
              <text x="348" y="58" fontSize="10.5" fontWeight="700" fill="#e11d48">T_b (ΔTb = iKb·m)</text>
              <text x="190" y="245" fontSize="11" fontWeight="700" fill="#334155">Temperature (K)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Volumetric Titration & Raoult Colligative Summary"
          subtitle="M = (%w/w × d × 10)/M_w  |  Higher (i × C) gives highest π, highest b.p., lowest f.p."
          className={className}
        >
          <g transform="translate(45, 78)">
            <rect x="0" y="0" width="260" height="220" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Volumetric Standards</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• Primary: Oxalic acid, Na₂CO₃, K₂Cr₂O₇</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• Secondary: NaOH, HCl, KMnO₄</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• KMnO₄ vs Oxalic: Warm 60–70°C!</text>
            <Pill x={16} y={145} text="N₁V₁ = N₂V₂  |  w = NEV/1000" color="#4f46e5" />
          </g>
          <g transform="translate(335, 78)">
            <rect x="0" y="0" width="260" height="220" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#134e4a">van't Hoff Factor (i)</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• Urea / Glucose: i = 1</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• NaCl / KNO₃: i = 2</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• BaCl₂ / K₂SO₄: i = 3  |  Al₂(SO₄)₃: i = 5</text>
            <Pill x={16} y={145} text="π = iCRT (Best for polymers)" color="#0d9488" />
          </g>
        </Frame>
      );

    case "electrochemistry-kinetics":
      if (variant === "graph") {
        return (
          <Frame
            title="Arrhenius Activation Energy & First-Order Decay"
            subtitle="Catalyst lowers E_a without altering ΔH; t₁/₂ = 0.693/k independent of [A]₀"
            className={className}
          >
            <g transform="translate(55, 70)">
              <line x1="30" y1="205" x2="275" y2="205" stroke="#334155" strokeWidth="2" />
              <line x1="30" y1="20" x2="30" y2="205" stroke="#334155" strokeWidth="2" />
              <path d="M40,130 C95,128 115,35 155,35 C195,35 210,175 265,175" fill="none" stroke="#e11d48" strokeWidth="3" />
              <path d="M40,130 C95,128 115,82 155,82 C195,82 210,175 265,175" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="160" y="30" fontSize="10.5" fontWeight="700" fill="#e11d48">Uncatalyzed Ea</text>
              <text x="162" y="78" fontSize="10.5" fontWeight="700" fill="#059669">Catalyzed Ea'</text>
              <text x="115" y="226" fontSize="11" fontWeight="700" fill="#334155">Reaction Coordinate</text>
            </g>
            <g transform="translate(355, 75)">
              <rect x="0" y="0" width="245" height="215" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Order &amp; Half-Life Rules</text>
              <text x="16" y="54" fontSize="11" fill="#334155">• 0-Order: t₁/₂ = [A]₀ / (2k)</text>
              <text x="16" y="78" fontSize="11" fontWeight="700" fill="#4f46e5">• 1st-Order: t₁/₂ = 0.693 / k</text>
              <text x="16" y="102" fontSize="11" fill="#334155">• t_75% = 2 × t₁/₂  |  t_99.9% ≈ 10 t₁/₂</text>
              <Pill x={16} y={145} text="E = E° − (0.0591/n) log Q" color="#0d9488" />
              <Pill x={16} y={180} text="ΔG° = −nFE°  |  m = ZIt" color="#e11d48" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Galvanic Daniell Cell & Electron/Ion Flow"
          subtitle="LOAN Rule: Left Oxidation Anode Negative (−)  →  e⁻ flows Anode to Cathode"
          className={className}
        >
          <rect x="75" y="140" width="140" height="145" rx="8" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
          <rect x="425" y="140" width="140" height="145" rx="8" fill="#dbeafe" stroke="#0284c7" strokeWidth="2" />
          <rect x="115" y="105" width="24" height="145" rx="4" fill="#64748b" />
          <text x="127" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">Zn Anode (−)</text>
          <rect x="500" y="105" width="24" height="145" rx="4" fill="#d97706" />
          <text x="512" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">Cu Cathode (+)</text>
          <path d="M180,175 L180,115 L460,115 L460,175" fill="none" stroke="#0d9488" strokeWidth="14" strokeLinecap="round" />
          <text x="320" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">KCl Salt Bridge</text>
          <line x1="140" y1="80" x2="495" y2="80" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#chemArrowRose)" />
          <text x="320" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">e⁻ flow  |  E°_cell = +1.10 V</text>
          <text x="145" y="305" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Zn → Zn²⁺ + 2e⁻</text>
          <text x="495" y="305" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">Cu²⁺ + 2e⁻ → Cu</text>
        </Frame>
      );

    case "periodic-table-periodicity":
      if (variant === "graph") {
        return (
          <Frame
            title="Period 2 Ionization Enthalpy Anomalies (IE₁)"
            subtitle="Li < B < Be < C < O < N < F < Ne  (Be > B and N > O subshell stability)"
            className={className}
          >
            <g transform="translate(65, 65)">
              <line x1="40" y1="215" x2="460" y2="215" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="215" stroke="#334155" strokeWidth="2" />
              <polyline
                points="65,180 115,130 165,148 215,112 265,78 315,96 365,55 415,28"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="3"
              />
              {[
                { x: 65, y: 180, lbl: "Li" },
                { x: 115, y: 130, lbl: "Be*" },
                { x: 165, y: 148, lbl: "B" },
                { x: 215, y: 112, lbl: "C" },
                { x: 265, y: 78, lbl: "N*" },
                { x: 315, y: 96, lbl: "O" },
                { x: 365, y: 55, lbl: "F" },
                { x: 415, y: 28, lbl: "Ne" },
              ].map((pt) => (
                <g key={pt.lbl}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#e11d48" />
                  <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{pt.lbl}</text>
                </g>
              ))}
              <text x="190" y="242" fontSize="11" fontWeight="700" fill="#334155">Period 2 Atomic Number (Z = 3 to 10)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Diagonal Relationships & Periodic Block Map"
          subtitle="Electronegativity max = F (4.0); Electron Affinity max = Cl; IE max = He"
          className={className}
        >
          <g transform="translate(55, 76)">
            <rect x="0" y="0" width="250" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Diagonal Pairs (Similar q/r)</text>
            <text x="28" y="64" fontSize="13" fontWeight="700" fill="#0f766e">Li ↘ Mg   (Both form nitrides!)</text>
            <text x="28" y="96" fontSize="13" fontWeight="700" fill="#0284c7">Be ↘ Al   (Amphoteric oxides)</text>
            <text x="28" y="128" fontSize="13" fontWeight="700" fill="#d97706">B  ↘ Si   (Covalent network)</text>
            <Pill x={16} y={175} text="Inert Pair: Pb²⁺ > Pb⁴⁺; Tl⁺ > Tl³⁺" color="#e11d48" />
          </g>
          <g transform="translate(335, 76)">
            <rect x="0" y="0" width="250" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#134e4a">Key Exam Benchmarks</text>
            <text x="16" y="56" fontSize="11" fill="#334155">• EA: Cl &gt; F &gt; Br &gt; I</text>
            <text x="16" y="80" fontSize="11" fill="#334155">• Radius: N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺</text>
            <text x="16" y="104" fontSize="11" fill="#334155">• Neutral Oxides: CO, NO, N₂O</text>
            <text x="16" y="128" fontSize="11" fill="#334155">• Amphoteric: ZnO, Al₂O₃, BeO, PbO</text>
            <Pill x={16} y={175} text="Lanthanide Contraction: Zr ≈ Hf" color="#4f46e5" />
          </g>
        </Frame>
      );

    case "metallurgy-extraction-metals":
      if (variant === "graph") {
        return (
          <Frame
            title="Ellingham Diagram (ΔG° vs T for Oxide Reduction)"
            subtitle="2C + O₂ → 2CO slopes downward (ΔS > 0), intersecting metal oxide lines to reduce them"
            className={className}
          >
            <g transform="translate(65, 65)">
              <line x1="40" y1="220" x2="460" y2="220" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="220" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="45" x2="420" y2="30" stroke="#059669" strokeWidth="2.5" />
              <text x="425" y="34" fontSize="10.5" fontWeight="700" fill="#059669">C+O₂→CO₂</text>
              <line x1="40" y1="165" x2="420" y2="75" stroke="#0284c7" strokeWidth="2.5" />
              <text x="425" y="79" fontSize="10.5" fontWeight="700" fill="#0284c7">2Fe+O₂→2FeO</text>
              <line x1="40" y1="75" x2="420" y2="195" stroke="#e11d48" strokeWidth="3" />
              <text x="425" y="198" fontSize="10.5" fontWeight="700" fill="#e11d48">2C+O₂→2CO (↓)</text>
              <circle cx="195" cy="128" r="5" fill="#4f46e5" />
              <text x="195" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">~983 K Crossover</text>
              <text x="200" y="245" fontSize="11" fontWeight="700" fill="#334155">Temperature T (K)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Metallurgy Extraction Routes: Fe, Cu, Zn & Al"
          subtitle="Sulfide ores → Froth Flotation + Roasting  |  Carbonates → Calcination  |  Al → Hall-Héroult"
          className={className}
        >
          <g transform="translate(40, 72)">
            {[
              { title: "Iron (Fe₂O₃)", line1: "Blast Furnace + Coke + CaCO₃", line2: "Slag: CaSiO₃ | Purest: Wrought", col: "#e11d48", x: 0, y: 0 },
              { title: "Copper (CuFeS₂)", line1: "Matte (Cu₂S + FeS) + SiO₂", line2: "Self-red: 2Cu₂O+Cu₂S → 6Cu+SO₂", col: "#d97706", x: 285, y: 0 },
              { title: "Zinc (ZnS/ZnCO₃)", line1: "Roast/Calcine → ZnO + C", line2: "Distillation Refining (low b.p.)", col: "#0284c7", x: 0, y: 125 },
              { title: "Aluminium (Al₂O₃)", line1: "Baeyer Leaching (NaOH)", line2: "Electrolysis in Cryolite (950°C)", col: "#059669", x: 285, y: 125 },
            ].map((b) => (
              <g key={b.title} transform={`translate(${b.x}, ${b.y})`}>
                <rect x="0" y="0" width="265" height="105" rx="10" fill="#fff" stroke={b.col} strokeWidth="2" />
                <text x="16" y="28" fontSize="12.5" fontWeight="800" fill={b.col}>{b.title}</text>
                <text x="16" y="54" fontSize="11" fill="#334155">{b.line1}</text>
                <text x="16" y="76" fontSize="11" fontWeight="600" fill="#0f172a">{b.line2}</text>
              </g>
            ))}
          </g>
        </Frame>
      );

    case "transition-coordination-chemistry":
      if (variant === "graph") {
        return (
          <Frame
            title="Octahedral Crystal Field Splitting (t₂g vs e_g)"
            subtitle="Δ_o = E(e_g) − E(t₂g); Strong ligands (CN⁻, CO) pair e⁻ (Low Spin); Δ_t = (4/9) Δ_o"
            className={className}
          >
            <g transform="translate(55, 72)">
              <line x1="25" y1="125" x2="145" y2="125" stroke="#475569" strokeWidth="3" />
              <text x="85" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">5 Free d-orbitals</text>
              <line x1="145" y1="125" x2="250" y2="62" stroke="#94a3b8" strokeDasharray="4 4" />
              <line x1="145" y1="125" x2="250" y2="178" stroke="#94a3b8" strokeDasharray="4 4" />
              <line x1="250" y1="62" x2="410" y2="62" stroke="#e11d48" strokeWidth="3" />
              <text x="330" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e11d48">e_g (+0.6 Δ_o)  [dx²−y², dz²]</text>
              <line x1="250" y1="178" x2="410" y2="178" stroke="#059669" strokeWidth="3" />
              <text x="330" y="200" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">t₂g (−0.4 Δ_o)  [dxy, dxz, dyz]</text>
              <line x1="435" y1="62" x2="435" y2="178" stroke="#4f46e5" strokeWidth="2" />
              <text x="450" y="125" fontSize="12" fontWeight="800" fill="#4f46e5">Δ_o</text>
              <Pill x={40} y={240} text="I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO" color="#4f46e5" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Werner Coordination Sphere & Octahedral Geometry"
          subtitle="Ionization sphere ions precipitate (AgCl); Coordination ligands remain bound inside [ ]"
          className={className}
        >
          <circle cx="170" cy="195" r="24" fill="#4f46e5" />
          <text x="170" y="200" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">Mⁿ⁺</text>
          {[
            { x: 170, y: 112 },
            { x: 170, y: 278 },
            { x: 92, y: 195 },
            { x: 248, y: 195 },
          ].map((pos, i) => (
            <g key={i}>
              <line x1="170" y1="195" x2={pos.x} y2={pos.y} stroke="#0d9488" strokeWidth="2.5" />
              <circle cx={pos.x} cy={pos.y} r="13" fill="#0d9488" />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">L</text>
            </g>
          ))}
          <g transform="translate(310, 75)">
            <rect x="0" y="0" width="290" height="235" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Werner AgNO₃ Precipitates</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• [Co(NH₃)₆]Cl₃ → 3 mol AgCl</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• [Co(NH₃)₅Cl]Cl₂ → 2 mol AgCl</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• [Co(NH₃)₄Cl₂]Cl → 1 mol AgCl</text>
            <text x="16" y="132" fontSize="11" fontWeight="700" fill="#0f766e">Cis-platin [Pt(NH₃)₂Cl₂]: anticancer</text>
            <Pill x={16} y={180} text="CuSO₄·5H₂O: [Cu(H₂O)₄]SO₄·H₂O" color="#0284c7" />
          </g>
        </Frame>
      );

    case "haloalkanes-haloarenes":
      if (variant === "graph") {
        return (
          <Frame
            title="SN2 (1-Step Inversion) vs SN1 (2-Step Carbocation)"
            subtitle="SN2 favors 1°/CH₃ + Polar Aprotic (DMSO); SN1 favors 3°/Benzyl + Polar Protic (H₂O)"
            className={className}
          >
            <g transform="translate(55, 70)">
              <rect x="0" y="0" width="250" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="125" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">SN2: Single Transition State</text>
              <path d="M25,145 Q125,45 225,180" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <text x="125" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3730a3">100% Walden Inversion</text>
            </g>
            <g transform="translate(335, 70)">
              <rect x="0" y="0" width="250" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="125" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#134e4a">SN1: Carbocation Intermediate</text>
              <path d="M25,145 Q75,55 125,105 Q175,68 225,180" fill="none" stroke="#0d9488" strokeWidth="3" />
              <circle cx="125" cy="105" r="5" fill="#e11d48" />
              <text x="125" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e11d48">Planar sp² R⁺</text>
              <text x="125" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">Racemization (±)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Haloalkane Reactivity, Ambident Nucleophiles & CHCl₃"
          subtitle="KCN gives R–CN whereas AgCN gives R–NC; CHCl₃ + 1% ethanol prevents toxic COCl₂"
          className={className}
        >
          <g transform="translate(45, 76)">
            <rect x="0" y="0" width="255" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Key Conversions from R–X</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• + KCN → R–CN (Nitrile)</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• + AgCN → R–NC (Isonitrile)</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• + KNO₂ → R–ONO | AgNO₂ → R–NO₂</text>
            <text x="16" y="126" fontSize="11" fill="#334155">• + Mg / dry ether → RMgX (Grignard)</text>
            <Pill x={16} y={175} text="ROH + SOCl₂ → RCl + SO₂↑ + HCl↑" color="#0d9488" />
          </g>
          <g transform="translate(335, 76)">
            <rect x="0" y="0" width="255" height="225" rx="10" fill="#fff" stroke="#e11d48" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#9f1239">Haloarene Inertness &amp; CHCl₃</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• PhCl: Resonance C=Cl double bond</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• Dow: 623 K, 300 atm NaOH → PhOH</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• CHCl₃ + O₂/hν → COCl₂ (Phosgene)</text>
            <text x="16" y="126" fontSize="11" fill="#334155">• Chloral + PhCl (H₂SO₄) → DDT</text>
            <Pill x={16} y={175} text="Iodoform: CH₃CO− / CH₃CH(OH)−" color="#d97706" />
          </g>
        </Frame>
      );

    case "aldehydes-ketones-carboxylic":
      if (variant === "graph") {
        return (
          <Frame
            title="Aldol vs Cannizzaro & Carbonyl Reactivity Ladder"
            subtitle="Smaller sterics + lower +I make aldehydes more reactive toward nucleophilic attack than ketones"
            className={className}
          >
            <g transform="translate(55, 74)">
              <rect x="0" y="0" width="530" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
              <text x="20" y="28" fontSize="12" fontWeight="800" fill="#312e81">Nucleophilic Addition Reactivity Order</text>
              <text x="20" y="52" fontSize="12" fontWeight="700" fill="#4f46e5">HCHO  &gt;  CH₃CHO  &gt;  PhCHO  &gt;  CH₃COCH₃  &gt;  PhCOCH₃  &gt;  PhCOPh</text>
              <rect x="0" y="96" width="252" height="130" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="16" y="124" fontSize="12" fontWeight="800" fill="#065f46">Aldol (HAS α-H, dil. NaOH)</text>
              <text x="16" y="148" fontSize="11" fill="#334155">CH₃CHO → Aldol → Crotonaldehyde</text>
              <text x="16" y="172" fontSize="11" fill="#334155">CH₃COCH₃ → Diacetone alcohol</text>
              <rect x="278" y="96" width="252" height="130" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
              <text x="294" y="124" fontSize="12" fontWeight="800" fill="#92400e">Cannizzaro (NO α-H, 50% NaOH)</text>
              <text x="294" y="148" fontSize="11" fill="#334155">HCHO → CH₃OH + HCOONa</text>
              <text x="294" y="172" fontSize="11" fill="#334155">PhCHO → PhCH₂OH + PhCOONa</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Diagnostic Carbonyl Tests & Reduction Selectivity"
          subtitle="Benzaldehyde passes Tollens (+) but fails Fehling (−); Formic acid reduces BOTH!"
          className={className}
        >
          <g transform="translate(45, 76)">
            <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#312e81">Diagnostic Mirror &amp; PPT Tests</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• 2,4-DNP: All RCHO &amp; RCOR' (Orange)</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• Tollens': RCHO + PhCHO + HCOOH</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• Fehling's: Aliphatic RCHO + HCOOH</text>
            <text x="16" y="126" fontSize="11" fill="#334155">• NaHCO₃ fizz: RCOOH &amp; Picric acid</text>
            <Pill x={16} y={175} text="Acyl: RCOCl > (RCO)₂O > RCOOR' > RCONH₂" color="#4f46e5" />
          </g>
          <g transform="translate(335, 76)">
            <rect x="0" y="0" width="260" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="700" fill="#134e4a">Deoxygenation &amp; HVZ</text>
            <text x="16" y="54" fontSize="11" fill="#334155">• Clemmensen: Zn-Hg / HCl → −CH₂−</text>
            <text x="16" y="78" fontSize="11" fill="#334155">• Wolff-Kishner: N₂H₄ / KOH → −CH₂−</text>
            <text x="16" y="102" fontSize="11" fill="#334155">• HVZ: RCH₂COOH + Br₂/red P → α-Br</text>
            <text x="16" y="126" fontSize="11" fill="#334155">• 6HCHO + 4NH₃ → Urotropine</text>
            <Pill x={16} y={175} text="LiAlH₄ reduces RCOOH; NaBH₄ cannot!" color="#e11d48" />
          </g>
        </Frame>
      );

    case "volumetric-analysis-titrations":
      if (variant === "graph") {
        return (
          <Frame
            title="Acid–Base Titration pH Curves & Indicator Windows"
            subtitle="Match indicator pH range inside steep equivalence jump (N₁V₁ = N₂V₂)"
            className={className}
          >
            <g transform="translate(55, 68)">
              <line x1="20" y1="245" x2="310" y2="245" stroke="#334155" strokeWidth="2" />
              <line x1="20" y1="15" x2="20" y2="245" stroke="#334155" strokeWidth="2" />
              <text x="5" y="25" fontSize="10" fontWeight="700" fill="#334155">14</text>
              <text x="8" y="133" fontSize="10" fontWeight="700" fill="#334155">7</text>
              <text x="8" y="242" fontSize="10" fontWeight="700" fill="#334155">0</text>
              <text x="135" y="264" fontSize="10.5" fontWeight="700" fill="#334155">Volume of Base Added →</text>
              <rect x="20" y="62" width="290" height="32" fill="#fce7f3" opacity="0.8" />
              <text x="26" y="82" fontSize="9.5" fontWeight="700" fill="#be185d">Phenolphthalein (pH 8.3–10.0)</text>
              <rect x="20" y="168" width="290" height="28" fill="#ffedd5" opacity="0.85" />
              <text x="26" y="186" fontSize="9.5" fontWeight="700" fill="#c2410c">Methyl Orange (pH 3.1–4.4)</text>
              <path d="M 22 225 Q 150 218, 162 130 T 302 35" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <path d="M 22 178 Q 145 162, 162 95 T 302 38" fill="none" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="5,3" />
              <circle cx="162" cy="130" r="4.5" fill="#4f46e5" />
              <circle cx="162" cy="95" r="4.5" fill="#0d9488" />
            </g>
            <g transform="translate(385, 76)">
              <rect x="0" y="0" width="215" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="14" y="26" fontSize="11.5" fontWeight="800" fill="#312e81">Double Indicator Split</text>
              <text x="14" y="50" fontSize="10.5" fill="#334155">NaOH + Na₂CO₃ vs HCl:</text>
              <rect x="14" y="64" width="187" height="52" rx="6" fill="#fdf2f8" stroke="#db2777" />
              <text x="22" y="83" fontSize="10" fontWeight="700" fill="#9d174d">1. Phenolphthalein (V₁)</text>
              <text x="22" y="101" fontSize="9.8" fill="#831843">Neutralizes NaOH + ½ Na₂CO₃</text>
              <rect x="14" y="128" width="187" height="52" rx="6" fill="#fff7ed" stroke="#ea580c" />
              <text x="22" y="147" fontSize="10" fontWeight="700" fill="#9a3412">2. Methyl Orange (V₂)</text>
              <text x="22" y="165" fontSize="9.8" fill="#7c2d12">Neutralizes remaining ½ Na₂CO₃</text>
              <text x="14" y="206" fontSize="10.5" fontWeight="700" fill="#0f766e">V(NaOH) = V₁ − V₂; V(CO₃²⁻) = 2V₂</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Volumetric Standards, Permanganometry & Iodometry"
          subtitle="KMnO₄ acidified strictly with dil. H₂SO₄ (not HCl/HNO₃); Starch added near pale-straw end"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="268" height="232" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Primary vs. Secondary Standards</text>
            <text x="16" y="54" fontSize="11" fontWeight="700" fill="#059669">Primary (Weigh Directly):</text>
            <text x="16" y="74" fontSize="10.5" fill="#334155">Anhydrous Na₂CO₃, Oxalic acid,</text>
            <text x="16" y="92" fontSize="10.5" fill="#334155">K₂Cr₂O₇, Mohr's salt (Eq.Wt = 392)</text>
            <text x="16" y="124" fontSize="11" fontWeight="700" fill="#dc2626">Secondary (Standardize First):</text>
            <text x="16" y="144" fontSize="10.5" fill="#334155">NaOH (hygroscopic + absorbs CO₂),</text>
            <text x="16" y="162" fontSize="10.5" fill="#334155">HCl, KMnO₄ (trace MnO₂ decay)</text>
            <Pill x={16} y={204} text="Strength (g/L) = N × Eq. Wt" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="268" height="232" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Iodometry (Cu²⁺ Assay Flow)</text>
            <text x="16" y="56" fontSize="11" fill="#334155">2Cu²⁺ + 4I⁻ → Cu₂I₂↓ + I₂</text>
            <line x1="120" y1="68" x2="120" y2="92" stroke="#0d9488" strokeWidth="2" markerEnd="url(#chemArrowTeal)" />
            <text x="16" y="112" fontSize="11" fill="#334155">I₂ + 2Na₂S₂O₃ → 2NaI + Na₂S₄O₆</text>
            <text x="16" y="140" fontSize="10.5" fontWeight="700" fill="#b45309">Thiosulfate n-factor = 1 (Eq = M!)</text>
            <text x="16" y="166" fontSize="10.5" fill="#334155">KMnO₄ + Oxalic acid: heat 60–70°C</text>
            <Pill x={16} y={204} text="Read UPPER meniscus for KMnO₄" color="#0d9488" />
          </g>
        </Frame>
      );

    case "chemical-kinetics-catalysis":
      if (variant === "graph") {
        return (
          <Frame
            title="Zero-Order vs. First-Order Integrated Kinetics Plots"
            subtitle="Order n fixes k units (mol L⁻¹)^(1−n) s⁻¹ and half-life dependence t₁/₂ ∝ [A]₀^(1−n)"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="255" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#312e81">Zero Order: [A] vs. t</text>
              <line x1="36" y1="185" x2="225" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="45" x2="36" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="58" x2="205" y2="185" stroke="#4f46e5" strokeWidth="3" />
              <text x="108" y="102" fontSize="10.5" fontWeight="700" fill="#4f46e5">Slope = −k</text>
              <text x="14" y="64" fontSize="10" fill="#334155">[A]₀</text>
              <text x="100" y="208" fontSize="10" fontWeight="700" fill="#334155">t₁/₂ = [A]₀ / (2k)</text>
            </g>
            <g transform="translate(335, 72)">
              <rect x="0" y="0" width="260" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#134e4a">First Order: log[A] vs. t</text>
              <line x1="36" y1="185" x2="230" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="45" x2="36" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="58" x2="222" y2="156" stroke="#0d9488" strokeWidth="3" />
              <text x="95" y="88" fontSize="10.5" fontWeight="700" fill="#0f766e">Slope = −k / 2.303</text>
              <text x="48" y="176" fontSize="10" fontWeight="700" fill="#0f766e">t₁/₂ = 0.693 / k (Constant!)</text>
              <text x="48" y="208" fontSize="10" fill="#334155">t₇₅% = 2×t₅₀%  |  t₉₉.₉% ≈ 10×t₅₀%</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Activation Energy Barrier & Catalyst Pathway"
          subtitle="Catalyst lowers E_a(f) and E_a(b) equally — speeding rate without shifting ΔH or K_eq"
          className={className}
        >
          <g transform="translate(55, 68)">
            <line x1="30" y1="245" x2="355" y2="245" stroke="#334155" strokeWidth="2" />
            <line x1="30" y1="20" x2="30" y2="245" stroke="#334155" strokeWidth="2" />
            <text x="145" y="266" fontSize="11" fontWeight="700" fill="#334155">Reaction Coordinate →</text>
            <path d="M 35 160 Q 175 10, 340 205" fill="none" stroke="#e11d48" strokeWidth="3" />
            <path d="M 35 160 Q 175 75, 340 205" fill="none" stroke="#059669" strokeWidth="3" strokeDasharray="6,4" />
            <line x1="35" y1="160" x2="340" y2="160" stroke="#94a3b8" strokeDasharray="3,3" />
            <text x="42" y="150" fontSize="10.5" fontWeight="700" fill="#1e293b">Reactants</text>
            <text x="275" y="220" fontSize="10.5" fontWeight="700" fill="#1e293b">Products</text>
            <text x="128" y="45" fontSize="10" fontWeight="700" fill="#be123c">Uncatalyzed E_a</text>
            <text x="130" y="102" fontSize="10" fontWeight="700" fill="#047857">Catalyzed E_a,cat</text>
            <text x="290" y="185" fontSize="10" fontWeight="700" fill="#4f46e5">ΔH &lt; 0</text>
          </g>
          <g transform="translate(425, 76)">
            <rect x="0" y="0" width="180" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="14" y="26" fontSize="11.5" fontWeight="800" fill="#312e81">Arrhenius &amp; Order</text>
            <text x="14" y="54" fontSize="10.2" fill="#334155">k = A e^(−E_a / RT)</text>
            <text x="14" y="80" fontSize="10.2" fill="#334155">Slope(ln k vs 1/T)</text>
            <text x="14" y="98" fontSize="10.2" fontWeight="700" fill="#4f46e5">  = −E_a / R</text>
            <text x="14" y="128" fontSize="10.2" fill="#334155">Order = experimental</text>
            <text x="14" y="148" fontSize="10.2" fill="#334155">Molecularity = 1, 2, 3</text>
            <Pill x={14} y={196} text="10°C rise → 2–3× k" color="#059669" />
          </g>
        </Frame>
      );

    case "surface-chemistry-colloids":
      if (variant === "graph") {
        return (
          <Frame
            title="Freundlich Adsorption Isotherm & Hardy-Schulze Coagulation"
            subtitle="x/m = k·P^(1/n) saturates at high pressure (1/n → 0); higher ion charge flocculates faster"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#312e81">Freundlich Curve (x/m vs P)</text>
              <line x1="36" y1="185" x2="235" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="45" x2="36" y2="185" stroke="#475569" strokeWidth="1.5" />
              <path d="M 36 185 Q 85 75, 232 68" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <text x="58" y="145" fontSize="9.8" fontWeight="700" fill="#4f46e5">Low P: 1/n = 1</text>
              <text x="135" y="58" fontSize="9.8" fontWeight="700" fill="#0f766e">High P: 1/n → 0</text>
              <text x="48" y="208" fontSize="10" fill="#334155">log(x/m) = log k + (1/n) log P</text>
            </g>
            <g transform="translate(330, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#134e4a">Hardy-Schulze &amp; Gold Number</text>
              <text x="16" y="54" fontSize="10.5" fontWeight="700" fill="#dc2626">Coagulating −ve As₂S₃ Sol:</text>
              <text x="16" y="74" fontSize="10.5" fill="#334155">Al³⁺ &gt; Ba²⁺ &gt; Na⁺ (1000 : 30 : 1)</text>
              <text x="16" y="106" fontSize="10.5" fontWeight="700" fill="#4f46e5">Coagulating +ve Fe(OH)₃ Sol:</text>
              <text x="16" y="126" fontSize="10.5" fill="#334155">[Fe(CN)₆]⁴⁻ &gt; PO₄³⁻ &gt; SO₄²⁻ &gt; Cl⁻</text>
              <text x="16" y="160" fontSize="10.5" fontWeight="700" fill="#059669">Lower Gold No. = Stronger Protect!</text>
              <text x="16" y="180" fontSize="10" fill="#334155">Gelatin (0.005) &gt;&gt; Starch (25)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Physisorption vs. Chemisorption & Colloidal Double Layer"
          subtitle="Colloids (1–1000 nm) stabilize via adsorbed common-ion zeta potential"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Physisorption vs. Chemisorption</text>
            <text x="16" y="56" fontSize="10.5" fill="#334155">• Physical: van der Waals (20–40 kJ)</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">  Multilayer, reversible, drops with T</text>
            <text x="16" y="110" fontSize="10.5" fill="#334155">• Chemical: Covalent bond (80–240 kJ)</text>
            <text x="16" y="132" fontSize="10.5" fill="#334155">  Monolayer, specific, peaks then drops</text>
            <Pill x={16} y={188} text="Easier gas liquefaction → More ads." color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Electrical Double Layer (AgI Sol)</text>
            <circle cx="95" cy="112" r="34" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="95" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">AgI Core</text>
            <circle cx="95" cy="112" r="46" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="4,3" />
            <text x="155" y="92" fontSize="10" fontWeight="700" fill="#4f46e5">Fixed Layer (I⁻)</text>
            <text x="155" y="114" fontSize="10" fontWeight="700" fill="#0d9488">Diffused (K⁺)</text>
            <text x="155" y="136" fontSize="10" fill="#334155">ΔV = Zeta Potential</text>
            <Pill x={16} y={196} text="O/W: Milk  |  W/O: Butter" color="#0d9488" />
          </g>
        </Frame>
      );

    case "nuclear-chemistry-radioactivity":
      if (variant === "graph") {
        return (
          <Frame
            title="Nuclear n/p Stability Belt & Binding Energy per Nucleon"
            subtitle="Peak stability at ⁵⁶Fe (~8.8 MeV); nuclei fission or fuse toward ⁵⁶Fe; 1 u = 931.5 MeV"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="260" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#312e81">n / p Stability Belt</text>
              <line x1="36" y1="185" x2="230" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="45" x2="36" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="36" y1="185" x2="180" y2="60" stroke="#94a3b8" strokeDasharray="4,3" />
              <path d="M 36 185 Q 115 100, 195 48" fill="none" stroke="#059669" strokeWidth="5" />
              <text x="65" y="75" fontSize="10" fontWeight="700" fill="#dc2626">High n/p → β⁻ decay</text>
              <text x="130" y="150" fontSize="10" fontWeight="700" fill="#4f46e5">Low n/p → β⁺ / K-cap</text>
              <text x="172" y="46" fontSize="9.5" fontWeight="700" fill="#92400e">Z&gt;83 → α</text>
            </g>
            <g transform="translate(330, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="24" fontSize="11.5" fontWeight="800" fill="#134e4a">Binding Energy / Nucleon</text>
              <line x1="32" y1="185" x2="238" y2="185" stroke="#475569" strokeWidth="1.5" />
              <line x1="32" y1="45" x2="32" y2="185" stroke="#475569" strokeWidth="1.5" />
              <path d="M 34 172 Q 52 55, 86 58 Q 140 62, 232 84" fill="none" stroke="#0d9488" strokeWidth="3" />
              <circle cx="84" cy="57" r="4.5" fill="#e11d48" />
              <text x="86" y="48" fontSize="10" fontWeight="800" fill="#be123c">⁵⁶Fe Peak (8.8 MeV)</text>
              <text x="42" y="132" fontSize="9.5" fontWeight="700" fill="#4f46e5">Fusion ↑</text>
              <text x="165" y="108" fontSize="9.5" fontWeight="700" fill="#0f766e">← Fission</text>
              <text x="42" y="208" fontSize="10" fill="#334155">R = R₀ A^(1/3) | Density constant!</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Soddy-Fajans Group Displacement & Radioactive Decay"
          subtitle="α shifts 2 groups LEFT (A−4, Z−2); β⁻ shifts 1 group RIGHT (A same, Z+1)"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="275" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Decay Rules &amp; Group Shift</text>
            <text x="16" y="58" fontSize="11" fontWeight="700" fill="#dc2626">α (²He⁴): A → A−4, Z → Z−2 (2 Left)</text>
            <text x="16" y="84" fontSize="11" fontWeight="700" fill="#059669">β⁻ (₋₁e⁰): A same, Z → Z+1 (1 Right)</text>
            <text x="16" y="110" fontSize="11" fontWeight="700" fill="#4f46e5">β⁺ / K-capture: A same, Z → Z−1</text>
            <text x="16" y="144" fontSize="10.5" fill="#334155">1 α + 2 β⁻ → Isotope of Parent!</text>
            <Pill x={16} y={196} text="1 Ci = 3.7 × 10¹⁰ Bq" color="#4f46e5" />
          </g>
          <g transform="translate(335, 74)">
            <rect x="0" y="0" width="262" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Dating &amp; Reactor Control</text>
            <text x="16" y="56" fontSize="10.5" fill="#334155">• ¹⁴C (5730 yr): Organic relics</text>
            <text x="16" y="80" fontSize="10.5" fill="#334155">• ²³⁸U/²⁰⁶Pb: Mineral &amp; Earth age</text>
            <text x="16" y="104" fontSize="10.5" fill="#334155">• ⁶⁰Co: Cancer γ-therapy; ¹³¹I: Thyroid</text>
            <text x="16" y="132" fontSize="10.5" fill="#334155">• Moderator: D₂O / Graphite</text>
            <text x="16" y="156" fontSize="10.5" fill="#334155">• Control Rods: Cd / Boron</text>
            <Pill x={16} y={196} text="Decay rate λ ignores T &amp; P!" color="#0d9488" />
          </g>
        </Frame>
      );

    case "oxygen-ozone-water-chemistry":
      if (variant === "graph") {
        return (
          <Frame
            title="Periodic Oxide Acidity Trend & O₂ vs. O₃ Magnetism"
            subtitle="Higher electronegativity & higher central oxidation state both sharpen oxide acidity"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="550" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="20" y="28" fontSize="12" fontWeight="800" fill="#312e81">Period 3 Oxide Character Progression</text>
              <rect x="20" y="48" width="115" height="46" rx="6" fill="#dbeafe" stroke="#2563eb" />
              <text x="77" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e40af">Na₂O, MgO</text>
              <text x="77" y="84" textAnchor="middle" fontSize="9.5" fill="#1e3a8a">Basic</text>
              <rect x="155" y="48" width="115" height="46" rx="6" fill="#fef3c7" stroke="#d97706" />
              <text x="212" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Al₂O₃, ZnO</text>
              <text x="212" y="84" textAnchor="middle" fontSize="9.5" fill="#78350f">Amphoteric</text>
              <rect x="290" y="48" width="115" height="46" rx="6" fill="#ffe4e6" stroke="#e11d48" />
              <text x="347" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9f1239">SiO₂ → P₄O₁₀</text>
              <text x="347" y="84" textAnchor="middle" fontSize="9.5" fill="#881337">Acidic</text>
              <rect x="425" y="48" width="105" height="46" rx="6" fill="#fce7f3" stroke="#be185d" />
              <text x="477" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#831843">SO₃ → Cl₂O₇</text>
              <text x="477" y="84" textAnchor="middle" fontSize="9.5" fill="#831843">Strongest Acid</text>
              <text x="20" y="132" fontSize="11" fontWeight="700" fill="#0f766e">Oxidation State Rule: MnO (Basic) &lt; MnO₂ (Amph) &lt; Mn₂O₇ (Strong Acid)</text>
              <text x="20" y="160" fontSize="11" fill="#334155">Neutral Oxides (neither acid nor base): CO, NO, N₂O, H₂O</text>
              <text x="20" y="188" fontSize="11" fill="#334155">O₂ (Paramagnetic, BO=2.0) vs. O₃ (Bent 116.8°, Diamagnetic, BO=1.5)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Ozone Preparation, Mercury Tailing & Water Softening"
          subtitle="Silent electric discharge converts 3O₂ ⇌ 2O₃; Calgon/Permutit remove permanent Ca²⁺/Mg²⁺ hardness"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Ozone (O₃) Synthesis &amp; Tests</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">3O₂ —(Silent Discharge)⇌ 2O₃</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">• Tailing of Hg: 2Hg + O₃ → Hg₂O + O₂</text>
            <text x="16" y="102" fontSize="10.5" fill="#334155">• Estimation: 2KI+H₂O+O₃ → I₂ + ...</text>
            <text x="16" y="126" fontSize="10.5" fill="#334155">• PbS(black) + 4O₃ → PbSO₄(white)</text>
            <Pill x={16} y={196} text="BaO₂ → H₂O₂  |  PbO₂ → No H₂O₂" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Water Hardness Removal</text>
            <text x="16" y="54" fontSize="10.5" fontWeight="700" fill="#059669">Temporary [Ca/Mg(HCO₃)₂]:</text>
            <text x="16" y="74" fontSize="10.2" fill="#334155">Boiling or Clark's Ca(OH)₂</text>
            <text x="16" y="104" fontSize="10.5" fontWeight="700" fill="#4f46e5">Permanent [Ca/Mg Cl₂, SO₄]:</text>
            <text x="16" y="124" fontSize="10.2" fill="#334155">Washing soda, Calgon, Permutit,</text>
            <text x="16" y="142" fontSize="10.2" fill="#334155">Synthetic H⁺/OH⁻ Ion-Exchange Resins</text>
            <Pill x={16} y={196} text="Max water density = 4°C (1.0 g/cm³)" color="#0d9488" />
          </g>
        </Frame>
      );

    case "boron-carbon-silicon-pblock":
      if (variant === "graph") {
        return (
          <Frame
            title="BX₃ Back-Bonding Lewis Acidity & Silicate Chain Ranks"
            subtitle="2pπ–2pπ donation stabilizes BF₃ most, inverting expected electronegativity Lewis acidity!"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="550" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="20" y="28" fontSize="12" fontWeight="800" fill="#312e81">Lewis Acid Strength: BI₃ &gt; BBr₃ &gt; BCl₃ &gt; BF₃</text>
              <rect x="20" y="48" width="115" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" />
              <text x="77" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9f1239">BI₃ (Strongest)</text>
              <rect x="155" y="48" width="115" height="44" rx="6" fill="#ffedd5" stroke="#ea580c" />
              <text x="212" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9a3412">BBr₃</text>
              <rect x="290" y="48" width="115" height="44" rx="6" fill="#fef3c7" stroke="#d97706" />
              <text x="347" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">BCl₃</text>
              <rect x="425" y="48" width="105" height="44" rx="6" fill="#ecfdf5" stroke="#059669" />
              <text x="477" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">BF₃ (Weakest)</text>
              <text x="20" y="130" fontSize="11" fontWeight="700" fill="#0f766e">Silicates by Shared Oxygen Corners of SiO₄⁴⁻:</text>
              <text x="20" y="154" fontSize="10.8" fill="#334155">0 shared: Ortho (SiO₄⁴⁻) → 1: Pyro (Si₂O₇⁶⁻) → 2: Chain (SiO₃²⁻) → 4: Quartz (SiO₂)</text>
              <text x="20" y="186" fontSize="10.8" fill="#4f46e5">Silicones: R₂SiCl₂ → linear chain | RSiCl₃ → cross-linked | R₃SiCl → stopper</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Diborane (B₂H₆) Banana Bonds, Boric Acid & Carbides"
          subtitle="B₂H₆ holds 2 three-center 2-electron bridges; H₃BO₃ is a monobasic OH⁻ acceptor Lewis acid"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="275" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Diborane (3c–2e Bridges)</text>
            <circle cx="88" cy="112" r="14" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="88" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#312e81">B</text>
            <circle cx="182" cy="112" r="14" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="182" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#312e81">B</text>
            <path d="M 98 100 Q 135 66, 172 100" fill="none" stroke="#e11d48" strokeWidth="2.5" />
            <path d="M 98 124 Q 135 158, 172 124" fill="none" stroke="#e11d48" strokeWidth="2.5" />
            <circle cx="135" cy="78" r="9" fill="#ffe4e6" stroke="#e11d48" />
            <text x="135" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9f1239">H</text>
            <circle cx="135" cy="146" r="9" fill="#ffe4e6" stroke="#e11d48" />
            <text x="135" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9f1239">H</text>
            <text x="16" y="182" fontSize="10" fill="#334155">4 terminal 2c-2e + 2 bridged 3c-2e</text>
            <text x="16" y="202" fontSize="10" fontWeight="700" fill="#4f46e5">B₂H₆ + NH₃(200°C) → B₃N₃H₆ (Borazine)</text>
          </g>
          <g transform="translate(335, 74)">
            <rect x="0" y="0" width="262" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Carbides, Borax &amp; CCl₄ vs SiCl₄</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">• CaC₂ + 2H₂O → C₂H₂ (Acetylene)</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">• Al₄C₃ + 12H₂O → 3CH₄ (Methane)</text>
            <text x="16" y="102" fontSize="10.5" fill="#334155">• Borax + H₂O → Alkaline (2 HCl eq.)</text>
            <text x="16" y="128" fontSize="10.5" fill="#334155">• SiCl₄ hydrolyzes via vacant 3d orbitals</text>
            <text x="16" y="150" fontSize="10.5" fill="#334155">• CCl₄ resists H₂O (no 2d orbitals!)</text>
            <Pill x={16} y={196} text="Al dissolves in BOTH HCl &amp; NaOH" color="#0d9488" />
          </g>
        </Frame>
      );

    case "heavy-metals-hg-ag-compounds":
      if (variant === "graph") {
        return (
          <Frame
            title="Vitriol Hydrates, Steel Carbon % & Sacrificial Corrosion"
            subtitle="Zn (E° = −0.76 V) protects scratched iron sacrificially; Sn (−0.14 V) accelerates rust if scratched"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="26" fontSize="11.5" fontWeight="800" fill="#312e81">Classic Hydrated Vitriols</text>
              <rect x="16" y="44" width="233" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" />
              <text x="26" y="67" fontSize="10.5" fontWeight="700" fill="#1e40af">Blue Vitriol: CuSO₄·5H₂O (4 coord + 1 H-bd)</text>
              <rect x="16" y="90" width="233" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" />
              <text x="26" y="113" fontSize="10.5" fontWeight="700" fill="#166534">Green Vitriol: FeSO₄·7H₂O</text>
              <rect x="16" y="136" width="233" height="36" rx="6" fill="#f8fafc" stroke="#64748b" />
              <text x="26" y="159" fontSize="10.5" fontWeight="700" fill="#334155">White Vitriol: ZnSO₄·7H₂O</text>
              <text x="16" y="200" fontSize="10" fontWeight="700" fill="#9f1239">German Silver = Cu+Zn+Ni (NO Ag!)</text>
            </g>
            <g transform="translate(330, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="26" fontSize="11.5" fontWeight="800" fill="#134e4a">Iron Carbon % &amp; Galvanization</text>
              <text x="16" y="54" fontSize="10.5" fill="#334155">• Cast Iron: 2.5–4.5% C (brittle)</text>
              <text x="16" y="76" fontSize="10.5" fill="#334155">• Steel: 0.2–1.5% C (L.D./Bessemer)</text>
              <text x="16" y="98" fontSize="10.5" fill="#334155">• Wrought Iron: &lt;0.25% C (purest!)</text>
              <rect x="16" y="120" width="233" height="44" rx="6" fill="#ecfdf5" stroke="#059669" />
              <text x="24" y="139" fontSize="10" fontWeight="700" fill="#065f46">Galvanized Fe: Zn (−0.76 V) oxidizes first</text>
              <text x="24" y="155" fontSize="9.8" fill="#064e3b">Protects Fe (−0.44 V) even if scratched!</text>
              <text x="16" y="198" fontSize="10" fontWeight="700" fill="#4f46e5">ZnO turns YELLOW on heating (defects)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Mercury (Calomel vs. HgCl₂) & Silver Photography Chemistry"
          subtitle="Hg₂Cl₂ carries a real Hg–Hg bond; Na₂S₂O₃ fixes AgBr film as soluble [Ag(S₂O₃)₂]³⁻"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Mercury Extraction &amp; Chlorides</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">• Ore: Cinnabar HgS + O₂ → Hg + SO₂</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">• Calomel (Hg₂Cl₂) + NH₃ → Black ppt</text>
            <text x="16" y="102" fontSize="10.5" fill="#334155">• HgCl₂ + NH₃ → White Hg(NH₂)Cl</text>
            <text x="16" y="126" fontSize="10.5" fill="#334155">• HgCl₂ + SnCl₂ → Hg₂Cl₂(w) → Hg(grey)</text>
            <Pill x={16} y={196} text="Shipped in Iron flasks (no Fe amalgam)" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Silver Cyanide &amp; Fixing Flow</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">• Ag₂S + 4NaCN + O₂ → 2Na[Ag(CN)₂]</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">• 2Na[Ag(CN)₂] + Zn → Na₂[Zn(CN)₄] + 2Ag</text>
            <text x="16" y="102" fontSize="10.5" fill="#334155">• Cupellation removes Pb from Ag</text>
            <text x="16" y="128" fontSize="10.5" fontWeight="700" fill="#0f766e">Hypo Film Fixing:</text>
            <text x="16" y="148" fontSize="10.2" fill="#334155">AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂]</text>
            <Pill x={16} y={196} text="Lunar Caustic = AgNO₃ (darkens skin)" color="#0d9488" />
          </g>
        </Frame>
      );

    case "carboxylic-acids-derivatives":
      if (variant === "graph") {
        return (
          <Frame
            title="Carboxylic Acidity Order & Ortho-Effect Benchmarks"
            subtitle="Equivalent carboxylate resonance makes RCOOH strong enough to fizz NaHCO₃ (unlike Phenol!)"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="550" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="20" y="28" fontSize="12" fontWeight="800" fill="#312e81">pKa Acidity Strength Ranking (Lower pKa = Stronger Acid)</text>
              <rect x="20" y="48" width="120" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" />
              <text x="80" y="67" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9f1239">CF₃COOH</text>
              <text x="80" y="83" textAnchor="middle" fontSize="9.5" fill="#881337">pKa 0.2 (−I F₃)</text>
              <rect x="156" y="48" width="120" height="44" rx="6" fill="#ffedd5" stroke="#ea580c" />
              <text x="216" y="67" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">HCOOH</text>
              <text x="216" y="83" textAnchor="middle" fontSize="9.5" fill="#7c2d12">pKa 3.75 (No +I)</text>
              <rect x="292" y="48" width="120" height="44" rx="6" fill="#fef3c7" stroke="#d97706" />
              <text x="352" y="67" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">PhCOOH</text>
              <text x="352" y="83" textAnchor="middle" fontSize="9.5" fill="#78350f">pKa 4.20</text>
              <rect x="428" y="48" width="104" height="44" rx="6" fill="#ecfdf5" stroke="#059669" />
              <text x="480" y="67" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">CH₃COOH</text>
              <text x="480" y="83" textAnchor="middle" fontSize="9.5" fill="#064e3b">pKa 4.76</text>
              <text x="20" y="130" fontSize="11" fontWeight="700" fill="#4f46e5">Acyl Reactivity: RCOCl &gt; (RCO)₂O &gt; RCOOR' &gt; RCONH₂</text>
              <text x="20" y="158" fontSize="10.8" fill="#334155">Ortho-Effect: Virtually ALL ortho-substituted benzoic acids &gt; Benzoic acid!</text>
              <text x="20" y="186" fontSize="10.8" fill="#0f766e">Isotope Proof: R–COOH + R'–¹⁸OH ⇌ R–CO–¹⁸OR' + H₂O (ester O from alcohol)</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Nucleophilic Acyl Substitution & Interconversion Hub"
          subtitle="Better leaving group accelerates substitution; RCOOH converts up to RCOCl via SOCl₂"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">RCOOH &amp; Derivative Ladder</text>
            <text x="16" y="56" fontSize="10.5" fill="#334155">• RCOOH + SOCl₂ → RCOCl + SO₂↑ + HCl↑</text>
            <text x="16" y="80" fontSize="10.5" fill="#334155">• RCOCl + R'OH → Ester (Schotten-Baumann)</text>
            <text x="16" y="104" fontSize="10.5" fill="#334155">• (CH₃CO)₂O + Salicylic → Aspirin</text>
            <text x="16" y="128" fontSize="10.5" fill="#334155">• RCONH₂ + P₄O₁₀ → R–CN (Nitrile)</text>
            <Pill x={16} y={196} text="NaBH₄ skips RCOOH/Esters; use LiAlH₄!" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Key Named Acid Reactions</text>
            <text x="16" y="56" fontSize="10.5" fill="#334155">• HVZ: RCH₂COOH + X₂/Red P → α-Haloacid</text>
            <text x="16" y="80" fontSize="10.5" fill="#334155">• Soda-lime: RCOONa → R–H (−1 C)</text>
            <text x="16" y="104" fontSize="10.5" fill="#334155">• Kolbe Electrolysis: 2RCOO⁻ → R–R</text>
            <text x="16" y="128" fontSize="10.5" fill="#334155">• HCOOH reduces Tollens' &amp; Fehling's!</text>
            <Pill x={16} y={196} text="Dimer in benzene: CH₃COOH Mw = 120" color="#0d9488" />
          </g>
        </Frame>
      );

    case "polymers-plastics-rubbers":
      if (variant === "graph") {
        return (
          <Frame
            title="Addition vs. Condensation Polymers & Force Hierarchy"
            subtitle="Elastomers &lt; Thermoplastics &lt; H-bonded Fibers &lt; 3D Cross-Linked Thermosets"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="550" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="20" y="28" fontSize="12" fontWeight="800" fill="#312e81">Essential NEB Polymer → Monomer Table</text>
              <text x="20" y="56" fontSize="10.8" fill="#334155">• Teflon (PTFE): CF₂=CF₂  |  Orlon (PAN): CH₂=CH–CN</text>
              <text x="20" y="82" fontSize="10.8" fill="#334155">• Nylon-6: Caprolactam  |  Nylon-6,6: H₂N(CH₂)₆NH₂ + HOOC(CH₂)₄COOH</text>
              <text x="20" y="108" fontSize="10.8" fill="#334155">• Terylene (Dacron): Ethylene glycol + Terephthalic acid (Polyester)</text>
              <text x="20" y="134" fontSize="10.8" fill="#334155">• Bakelite (Thermoset): Phenol + Formaldehyde (via Novolac)</text>
              <text x="20" y="160" fontSize="10.8" fill="#0f766e">• Rubbers: Natural = cis-Isoprene | Neoprene = Chloroprene | Buna-S = Bu + Styrene</text>
              <text x="20" y="188" fontSize="10.8" fontWeight="700" fill="#4f46e5">• Biodegradable: PHBV &amp; Nylon-2-nylon-6  |  Proteins PDI (M_w/M_n) = 1.0</text>
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Ziegler-Natta HDPE vs. LDPE & Rubber Vulcanization"
          subtitle="TiCl₄ + AlEt₃ builds linear HDPE at 6–7 atm; 3–5% S introduces −S−S− elastomer cross-links"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">LDPE vs. HDPE Architecture</text>
            <text x="16" y="54" fontSize="10.5" fontWeight="700" fill="#dc2626">LDPE (1000–2000 atm, O₂):</text>
            <text x="16" y="74" fontSize="10.2" fill="#334155">Highly branched chains → low density</text>
            <text x="16" y="106" fontSize="10.5" fontWeight="700" fill="#059669">HDPE (Ziegler-Natta, 6–7 atm):</text>
            <text x="16" y="126" fontSize="10.2" fill="#334155">TiCl₄ + (C₂H₅)₃Al → close-packed linear</text>
            <Pill x={16} y={196} text="Buna-N: Butadiene + Acrylonitrile" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Sulfur Cross-Linking (Vulcanization)</text>
            <line x1="25" y1="74" x2="235" y2="74" stroke="#334155" strokeWidth="3" />
            <line x1="25" y1="128" x2="235" y2="128" stroke="#334155" strokeWidth="3" />
            <line x1="80" y1="74" x2="80" y2="128" stroke="#d97706" strokeWidth="2.5" strokeDasharray="3,2" />
            <line x1="170" y1="74" x2="170" y2="128" stroke="#d97706" strokeWidth="2.5" strokeDasharray="3,2" />
            <text x="88" y="104" fontSize="10.5" fontWeight="800" fill="#b45309">−S−S− Bridge</text>
            <text x="16" y="160" fontSize="10.2" fill="#334155">3–5% S: Tires | ~30% S: Hard Ebonite</text>
            <Pill x={16} y={196} text="Gutta-percha = all-trans polyisoprene" color="#0d9488" />
          </g>
        </Frame>
      );

    case "industrial-drugs-cement-paper":
      if (variant === "graph") {
        return (
          <Frame
            title="Drug Spectrum, Phenol Concentration & Fertilizer Benchmarks"
            subtitle="Urea holds 46.6% N; 0.2% Phenol is antiseptic whereas 1% Phenol is a harsh disinfectant"
            className={className}
          >
            <g transform="translate(45, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
              <text x="16" y="26" fontSize="11.5" fontWeight="800" fill="#312e81">Applied Drug Classification</text>
              <text x="16" y="54" fontSize="10.5" fill="#334155">• Analgesic/Fever: Aspirin, Paracetamol</text>
              <text x="16" y="78" fontSize="10.5" fill="#334155">• Narcotic: Morphine, Codeine, Heroin</text>
              <text x="16" y="102" fontSize="10.5" fill="#334155">• Broad Antibiotic: Chloramphenicol</text>
              <text x="16" y="126" fontSize="10.5" fill="#334155">• Antiseptic: Dettol (Chloroxylenol +</text>
              <text x="16" y="144" fontSize="10.5" fill="#334155">  Terpineol), 0.2% Phenol, Bithional</text>
              <Pill x={16} y={194} text="1% Phenol = Disinfectant (floors)" color="#e11d48" />
            </g>
            <g transform="translate(330, 72)">
              <rect x="0" y="0" width="265" height="225" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
              <text x="16" y="26" fontSize="11.5" fontWeight="800" fill="#134e4a">Fertilizers &amp; Sweeteners</text>
              <text x="16" y="54" fontSize="10.5" fill="#334155">• Urea CO(NH₂)₂: 46.6% Nitrogen</text>
              <text x="16" y="78" fontSize="10.5" fill="#334155">• Superphosphate: Ca(H₂PO₄)₂+2CaSO₄</text>
              <text x="16" y="102" fontSize="10.5" fill="#334155">• TSP (with H₃PO₄): Ca(H₂PO₄)₂ pure</text>
              <text x="16" y="128" fontSize="10.5" fill="#334155">• Sweeteners: Aspartame (cold only!)</text>
              <text x="16" y="150" fontSize="10.5" fill="#334155">  Saccharin (550×), Sucralose (600×)</text>
              <Pill x={16} y={194} text="Dye = Chromophore + Auxochrome" color="#0d9488" />
            </g>
          </Frame>
        );
      }
      return (
        <Frame
          title="Portland Cement Rotary Kiln & Kraft Paper Pulping"
          subtitle="Clinker C₃S/C₂S/C₃A + 2–3% Gypsum prevents flash set; Kraft NaOH/Na₂S removes wood lignin"
          className={className}
        >
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="270" height="228" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#312e81">Portland Cement Process</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">Limestone (CaCO₃) + Clay (3:1)</text>
            <line x1="120" y1="64" x2="120" y2="86" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#chemArrowIndigo)" />
            <text x="16" y="106" fontSize="10.5" fill="#334155">Rotary Kiln (1500°C) → Clinker:</text>
            <text x="16" y="128" fontSize="10.2" fill="#334155">C₃S (7-day), C₂S (slow), C₃A (flash)</text>
            <text x="16" y="152" fontSize="10.5" fontWeight="700" fill="#059669">+ 2–3% Gypsum (Retards flash set!)</text>
            <Pill x={16} y={196} text="50–60% CaO, 20–25% SiO₂" color="#4f46e5" />
          </g>
          <g transform="translate(332, 74)">
            <rect x="0" y="0" width="265" height="228" rx="10" fill="#fff" stroke="#0d9488" strokeWidth="2" />
            <text x="16" y="26" fontSize="12" fontWeight="800" fill="#134e4a">Pulp &amp; Paper Manufacture</text>
            <text x="16" y="54" fontSize="10.5" fill="#334155">1. Debark &amp; chip bamboo/wood</text>
            <text x="16" y="78" fontSize="10.5" fill="#334155">2. Kraft Digest (NaOH + Na₂S, 170°C)</text>
            <text x="16" y="100" fontSize="10.2" fill="#334155">   dissolves lignin → cellulose pulp</text>
            <text x="16" y="126" fontSize="10.5" fill="#334155">3. Bleach (ClO₂/H₂O₂) &amp; Size (Alum)</text>
            <text x="16" y="150" fontSize="10.5" fill="#334155">4. Fourdrinier sheet press &amp; dry</text>
            <Pill x={16} y={196} text="Hetauda / Udayapur / Bhrikuti" color="#0d9488" />
          </g>
        </Frame>
      );

    default: {
      const isGraph = variant === "graph";
      const titleMap: Record<string, { concept: string; graph: string; sub: string; bullets: string[] }> = {
        "chemical-thermodynamics-hess": {
          concept: "Thermodynamics",
          graph: "Spontaneity",
          sub: "ΔH = ΔU + Δn_g RT  |  ΔG = ΔH − TΔS",
          bullets: ["q_v = ΔU; q_p = ΔH", "ΔG < 0 spontaneous", "Hess: path-independent"],
        },
        "hydrogen-s-block-alkali": {
          concept: "H₂O₂ Book Structure & Solvay Flow",
          graph: "Group 2 Hydroxide vs Sulfate Solubility",
          sub: "N(H₂O₂) = Vol/5.6  |  Li₂O vs Na₂O₂ vs KO₂  |  Gypsum → PoP (120°C)",
          bullets: [
            "Hydrated ionic mobility: Cs⁺ > Rb⁺ > K⁺ > Na⁺ > Li⁺",
            "Group 2 M(OH)₂ solubility INCREASES down group; MSO₄ DECREASES",
            "Solvay process makes Na₂CO₃ (cannot make K₂CO₃)",
            "LiNO₃ decomposes to Li₂O + NO₂ + O₂ (like Mg/Ca nitrates)",
          ],
        },
        "p-block-halogens-nonmetals": {
          concept: "Haber NH₃, Ostwald HNO₃ & Contact H₂SO₄",
          graph: "Halogen Bond Strength & Oxoacid Trends",
          sub: "Aqua Regia (3 HCl : 1 HNO₃)  |  Cl₂ > Br₂ > F₂ > I₂  |  HI > HBr > HCl > HF",
          bullets: [
            "Conc. H₂SO₄ prepares HCl, but oxidizes HBr/HI (use H₃PO₄)",
            "Drying NH₃ requires CaO (quicklime), never CaCl₂ or H₂SO₄",
            "Cl₂ + cold NaOH → NaClO; hot NaOH → NaClO₃",
            "SO₂ bleaches reversibly by reduction; Cl₂ irreversibly by oxidation",
          ],
        },
        "qualitative-environmental-chemistry": {
          concept: "Cation Group Separation (I to V) & Anions",
          graph: "Stratospheric Ozone Cycle & Water BOD/COD",
          sub: "Clean rain pH ~5.6 (Acid rain < 5.6)  |  Clean BOD < 5 ppm  |  COD ≥ BOD",
          bullets: [
            "Group I (dil. HCl): AgCl, PbCl₂ (hot water soluble), Hg₂Cl₂",
            "Group II (HCl+H₂S): CuS, PbS, CdS; Group IV (NH₄OH+H₂S): ZnS, MnS",
            "Classical smog = reducing (SO₂); Photochemical = oxidizing (O₃, PAN)",
            "1 CFC Cl• catalyst destroys ~100,000 O₃ molecules",
          ],
        },
        "goc-iupac-isomerism": {
          concept: "IUPAC Priority, Electronic Effects & Lassaigne",
          graph: "Carbocation (3°>2°>1°) vs Carbanion (1°>2°>3°)",
          sub: "−COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH",
          bullets: [
            "Meso tartaric acid has 2 chiral centers + symmetry plane (optically inactive)",
            "Kjeldahl fails for −NO₂, azo (−N=N−), and pyridine ring N",
            "Halogens on benzene: deactivating (−I) yet o/p-directing (+M)",
            "cis-2-Butene has nonzero dipole moment; trans has μ = 0",
          ],
        },
        "hydrocarbons-alkane-alkene-alkyne": {
          concept: "Markovnikov vs Kharasch Peroxide & Ozonolysis",
          graph: "Ethane Staggered vs Eclipsed & C–C Bond Lengths",
          sub: "HBr + ROOR ONLY gives anti-Markovnikov  |  Terminal alkyne + AgNO₃(NH₃) → white ppt",
          bullets: [
            "HC≡CH + Hg²⁺/H⁺ → CH₃CHO (only alkyne giving aldehyde!)",
            "Lindlar H₂/Pd gives cis-alkene; Na/liq. NH₃ gives trans-alkene",
            "Alc. KOH gives alkene (E2 elimination); Aq. KOH gives alcohol",
            "3 HC≡CH through red-hot Fe tube (873 K) → Benzene",
          ],
        },
        "aromatic-benzene-electrophilic": {
          concept: "Hückel (4n+2)π Aromaticity & EAS Directors",
          graph: "Arenium σ-Complex Energy Diagram",
          sub: "Benzene resonance energy ~150 kJ/mol  |  Nitrating mix: NO₂⁺ electrophile",
          bullets: [
            "o/p directors: −NH₂, −OH, −OR, −R, and Halogens (−X deactivating!)",
            "Meta directors: −NO₂, −CN, −CHO, −COR, −COOH, −SO₃H",
            "Friedel-Crafts FAILS on nitrobenzene and aniline",
            "PhCH₃ + Cl₂/FeCl₃ → o/p-chlorotoluene; + Cl₂/hν → benzyl chloride",
          ],
        },
        "alcohols-phenols-ethers": {
          concept: "Lucas, Victor Meyer & Phenol Kolbe/Reimer-Tiemann",
          graph: "Acid Strength pKa: RCOOH > H₂CO₃ > Phenol > H₂O > ROH",
          sub: "Victor Meyer: 1° Red, 2° Blue, 3° Colorless  |  Cu/573K: 3° Alcohol → Alkene!",
          bullets: [
            "Phenol dissolves in NaOH, NOT NaHCO₃; gives violet with neutral FeCl₃",
            "EtOH + H₂SO₄: 413 K → Diethyl ether; 443 K → Ethene",
            "Williamson ether: R'–X MUST be 1°/CH₃ (use t-BuONa + MeBr)",
            "Anisole (PhOCH₃) + HI ALWAYS yields Phenol + CH₃I",
          ],
        },
        "amines-nitro-diazonium": {
          concept: "Gabriel Phthalimide, Hinsberg & Diazonium Hub",
          graph: "Aqueous Basicity: Me₂NH > MeNH₂ > Me₃N > NH₃",
          sub: "Diazotization strictly at 0–5°C  |  Carbylamine tests 1° amines ONLY",
          bullets: [
            "PhNO₂: Sn/HCl → PhNH₂; Zn/NH₄Cl → PhNHOH (Mulliken-Barker)",
            "Hofmann bromamide (Br₂ + 4KOH) steps down 1 carbon",
            "Aniline direct nitration yields 47% meta unless acetylated first",
            "ArN₂⁺Cl⁻ + Phenol (OH⁻) → Orange azo dye; + Aniline (H⁺) → Yellow",
          ],
        },
        "biomolecules-polymers-applied": {
          concept: "DNA A=T / G≡C, Disaccharides & Polymer Monomers",
          graph: "Glucose Mutarotation (+112° ↔ +52.5° ↔ +19°) & ¹⁴C Decay",
          sub: "Only Sucrose is non-reducing among common disaccharides  |  Urea = 46.6% N",
          bullets: [
            "Fructose (ketose) reduces Tollens/Fehling via enediol tautomerism",
            "Nylon-6,6 = Hexamethylenediamine + Adipic acid; Nylon-6 = Caprolactam",
            "Buna-S = Butadiene + Styrene; Bakelite = Phenol + Formaldehyde",
            "Gypsum (2–3%) is added to cement clinker strictly to slow setting",
          ],
        },
      };

      const info = titleMap[topicId] || {
        concept: "NEB Chemistry Concept Schematic",
        graph: "Trend & Mechanism Summary",
        sub: "NEB Class 11 & 12 Core Principles",
        bullets: ["Core reactions, conditions, and exam exceptions"],
      };

      return (
        <Frame
          title={isGraph ? info.graph : info.concept}
          subtitle={info.sub}
          className={className}
        >
          <g transform="translate(45, 74)">
            <rect x="0" y="0" width="550" height="238" rx="12" fill="#fff" stroke={isGraph ? "#0d9488" : "#4f46e5"} strokeWidth="2" />
            <text x="20" y="30" fontSize="13" fontWeight="800" fill={isGraph ? "#0f766e" : "#312e81"}>
              {isGraph ? "Quantitative Trends & Comparison" : "Reaction Logic & Mechanisms"}
            </text>
            {info.bullets.map((line, i) => (
              <g key={i} transform={`translate(20, ${62 + i * 40})`}>
                <circle cx="8" cy="-4" r="6" fill={isGraph ? "#0d9488" : "#4f46e5"} />
                <text x="8" y="0" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">{i + 1}</text>
                <text x="24" y="0" fontSize="11.8" fontWeight="600" fill="#1e293b">{line}</text>
              </g>
            ))}
          </g>
        </Frame>
      );
    }
  }
};
