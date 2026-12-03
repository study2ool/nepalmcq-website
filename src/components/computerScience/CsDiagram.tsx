import React from "react";

export type CsDiagramVariant = "concept" | "graph";

interface CsDiagramProps {
  topicId: string;
  variant?: CsDiagramVariant;
  className?: string;
}

export function getCsVisualLabels(topicId: string): {
  primaryLabel: string;
  conceptLabel: string;
  graphLabel: string;
} {
  const labels: Record<string, { concept: string; graph: string }> = {
    "computer-generations-software-translators": {
      concept: "Compiler vs Interpreter Pipeline",
      graph: "1st–5th Generation Scaling",
    },
    "computer-architecture-bus": {
      concept: "Von Neumann & Bus Block",
      graph: "Fetch-Decode-Execute Cycle",
    },
    "number-systems-codes": {
      concept: "Radix & 2's Complement",
      graph: "Bit-Width & Range Scaling",
    },
    "boolean-algebra-logic-gates": {
      concept: "Universal NAND / Full Adder",
      graph: "2-Variable K-Map & Waveform",
    },
    "operating-systems-scheduling": {
      concept: "Process States & PCB",
      graph: "Round-Robin Gantt & Deadlock",
    },
    "application-packages-spreadsheet": {
      concept: "Cell Reference & Mail Merge",
      graph: "Formula Dependency Flow",
    },
    "multimedia-graphics-compression": {
      concept: "Media Codec Pipeline",
      graph: "Lossless vs Lossy Bitrate",
    },
    "web-tech-html-css": {
      concept: "DOM & CSS Box Model",
      graph: "Flex/Grid Viewport Breakpoints",
    },
    "web-tech-js-php": {
      concept: "Client JS & Server PHP",
      graph: "Event Loop & Form Lifecycle",
    },
    "dbms-relational-normalization": {
      concept: "ER Cardinality & 1NF→3NF",
      graph: "Schema Anomaly Reduction",
    },
    "sql-queries-indexing": {
      concept: "SQL Clause Execution Order",
      graph: "B-Tree Index vs Full Scan",
    },
    "networking-osi-tcpip": {
      concept: "OSI vs TCP/IP PDU Stack",
      graph: "3-Way TCP Handshake Timing",
    },
    "ip-addressing-routing-security": {
      concept: "CIDR Subnetting & NAT",
      graph: "Public/Private IP & TLS Flow",
    },
    "algorithms-flowcharts-logic": {
      concept: "ISO Flowchart & Trace Table",
      graph: "Linear O(n) vs Binary O(log n)",
    },
    "c-basics-control-flow": {
      concept: "GCC Pipeline & Flowcharts",
      graph: "Loop Trace & Iteration Table",
    },
    "c-arrays-strings-functions": {
      concept: "Contiguous Array & Call Stack",
      graph: "Search & Recursion Growth",
    },
    "c-structures-unions": {
      concept: "struct vs union Memory Slab",
      graph: "Byte Footprint & Padding",
    },
    "c-pointers-file-handling": {
      concept: "Pointer Indirection & Heap",
      graph: "FILE* Buffer & fseek Modes",
    },
    "oop-classes-polymorphism": {
      concept: "Inheritance & VTable Layout",
      graph: "Compile vs Runtime Dispatch",
    },
    "sdlc-software-engineering": {
      concept: "SDLC Stages & DFD Symbols",
      graph: "Defect Cost & Agile Sprint",
    },
    "cyber-security-cryptography-law": {
      concept: "Asymmetric Key & Digital Sig",
      graph: "CIA Triad & Defense Layers",
    },
    "emerging-ai-cloud-cyberlaw": {
      concept: "AI/IoT/Cloud Layer Stack",
      graph: "Cloud TCO & CIA Security Triad",
    },
  };

  const entry = labels[topicId];
  return {
    primaryLabel: "3D CS Atlas",
    conceptLabel: entry?.concept || "Architecture Diagram",
    graphLabel: entry?.graph || "Timing & Complexity Chart",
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
      <linearGradient id="csBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#eff6ff" />
      </linearGradient>
      <pattern
        id="csGrid"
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
        id="csArrowBlue"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#2563eb" />
      </marker>
      <marker
        id="csArrowTeal"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#0d9488" />
      </marker>
      <marker
        id="csArrowAmber"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L7,3 L0,6 Z" fill="#d97706" />
      </marker>
      <marker
        id="csArrowSlate"
        markerWidth="7"
        markerHeight="7"
        refX="5"
        refY="3"
        orient="auto"
      >
        <path d="M0,0 L6,3 L0,6 Z" fill="#334155" />
      </marker>
    </defs>

    <rect width="640" height="360" rx="14" fill="url(#csBg)" />
    <rect width="640" height="360" rx="14" fill="url(#csGrid)" />

    <g>{children}</g>

    <rect
      x="0"
      y="314"
      width="640"
      height="46"
      fill="#ffffff"
      fillOpacity="0.9"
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

const BoxNode: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  titleColor?: string;
}> = ({
  x,
  y,
  w,
  h,
  title,
  sub,
  fill = "#ffffff",
  stroke = "#94a3b8",
  titleColor = "#0f172a",
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="10"
      fill={fill}
      stroke={stroke}
      strokeWidth="1.6"
    />
    <text
      x={x + w / 2}
      y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
      textAnchor="middle"
      fontSize="12"
      fontWeight="700"
      fill={titleColor}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      {title}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 13}
        textAnchor="middle"
        fontSize="10"
        fontWeight="500"
        fill="#475569"
        fontFamily="monospace"
      >
        {sub}
      </text>
    )}
  </g>
);

export const CsDiagram: React.FC<CsDiagramProps> = ({
  topicId,
  variant = "concept",
  className = "",
}) => {
  const isGraph = variant === "graph";

  switch (topicId) {
    case "computer-architecture-bus":
      return isGraph ? (
        <Frame
          title="Instruction Fetch–Decode–Execute & Memory Hierarchy"
          subtitle="Clock-driven pipeline stages and access latency gradient (Registers → Cache → RAM → SSD)"
          className={className}
        >
          {/* Pipeline timing bars */}
          <rect x="44" y="42" width="120" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" />
          <text x="104" y="61" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e40af">1. FETCH</text>
          <text x="104" y="77" textAnchor="middle" fontSize="9.5" fill="#1d4ed8">MAR ← PC; MBR ← M</text>

          <line x1="164" y1="64" x2="196" y2="64" stroke="#2563eb" strokeWidth="2" markerEnd="url(#csArrowBlue)" />

          <rect x="202" y="42" width="120" height="44" rx="10" fill="#e0e7ff" stroke="#4f46e5" />
          <text x="262" y="61" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#3730a3">2. DECODE</text>
          <text x="262" y="77" textAnchor="middle" fontSize="9.5" fill="#4338ca">CU decodes IR opcode</text>

          <line x1="322" y1="64" x2="354" y2="64" stroke="#2563eb" strokeWidth="2" markerEnd="url(#csArrowBlue)" />

          <rect x="360" y="42" width="120" height="44" rx="10" fill="#d1fae5" stroke="#059669" />
          <text x="420" y="61" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">3. EXECUTE</text>
          <text x="420" y="77" textAnchor="middle" fontSize="9.5" fill="#047857">ALU op + Flags</text>

          <line x1="480" y1="64" x2="508" y2="64" stroke="#0d9488" strokeWidth="2" markerEnd="url(#csArrowTeal)" />

          <rect x="514" y="42" width="90" height="44" rx="10" fill="#fef3c7" stroke="#d97706" />
          <text x="559" y="61" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">4. STORE</text>
          <text x="559" y="77" textAnchor="middle" fontSize="9.5" fill="#b45309">Write Back</text>

          {/* Pyramid Memory Hierarchy */}
          <polygon points="320,118 405,158 235,158" fill="#2563eb" />
          <text x="320" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">Registers (~0.3 ns)</text>

          <polygon points="235,164 405,164 445,204 195,204" fill="#4f46e5" />
          <text x="320" y="189" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">L1 / L2 / L3 SRAM Cache (1–10 ns)</text>

          <polygon points="195,210 445,210 490,250 150,250" fill="#0d9488" />
          <text x="320" y="235" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">Main DRAM Memory (~60 ns)</text>

          <polygon points="150,256 490,256 540,296 100,296" fill="#475569" />
          <text x="320" y="281" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">NVMe SSD / HDD Secondary Storage (µs – ms)</text>

          <text x="55" y="205" fontSize="10" fontWeight="700" fill="#059669">Faster ↑</text>
          <text x="55" y="230" fontSize="10" fontWeight="700" fill="#d97706">Costlier ↑</text>
          <text x="515" y="220" fontSize="10" fontWeight="700" fill="#475569">Larger ↓</text>
        </Frame>
      ) : (
        <Frame
          title="Von Neumann Architecture & System Bus Topology"
          subtitle="CPU (ALU + Control Unit + Registers) connected via Data, Address, and Control buses"
          className={className}
        >
          <BoxNode x={36} y={96} w={118} h={108} title="INPUT UNIT" sub="Keyboard / Sensor" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <rect x={198} y={36} width={236} height={176} rx="14" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
          <text x={316} y={58} textAnchor="middle" fontSize="12" fontWeight="800" fill="#4338ca">CENTRAL PROCESSING UNIT</text>
          <BoxNode x={216} y={70} w={95} h={56} title="ALU" sub="+ - × ÷ AND OR" fill="#eef2ff" stroke="#6366f1" titleColor="#3730a3" />
          <BoxNode x={324} y={70} w={94} h={56} title="Control Unit" sub="PC • IR • Clock" fill="#dbeafe" stroke="#3b82f6" titleColor="#1e40af" />
          <BoxNode x={216} y={138} w={202} h={56} title="Register Array" sub="AC • MAR • MBR • SP" fill="#f8fafc" stroke="#64748b" />

          <BoxNode x={486} y={96} w={118} h={108} title="OUTPUT UNIT" sub="Monitor / Actuators" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />

          <line x1="154" y1="150" x2="196" y2="150" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#csArrowBlue)" />
          <line x1="434" y1="150" x2="482" y2="150" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#csArrowTeal)" />

          {/* System Bus */}
          <rect x={120} y={248} width={400} height={46} rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
          <text x={320} y={268} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">SYSTEM BUS (Address + Data + Control)</text>
          <text x={320} y={284} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#78350f">2^n Addressable Locations • Bidirectional Data • R/W Control</text>
          <line x1="316" y1="212" x2="316" y2="246" stroke="#d97706" strokeWidth="2.5" />
        </Frame>
      );

    case "number-systems-codes":
      return isGraph ? (
        <Frame
          title="n-Bit Unsigned vs Signed 2's Complement Range"
          subtitle="Representable integer bounds scale exponentially with word size (n = 4, 8, 16, 32 bits)"
          className={className}
        >
          <line x1="74" y1="265" x2="590" y2="265" stroke="#334155" strokeWidth="1.6" />
          <line x1="74" y1="45" x2="74" y2="265" stroke="#334155" strokeWidth="1.6" />
          <text x="585" y="284" textAnchor="end" fontSize="10.5" fill="#475569">Bit Width (n)</text>
          <text x="82" y="54" fontSize="10.5" fill="#475569">Capacity (2^n States)</text>

          <rect x="115" y="220" width="60" height="45" rx="6" fill="#38bdf8" />
          <text x="145" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">16 (4b)</text>
          <text x="145" y="282" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">4-bit</text>

          <rect x="235" y="175" width="60" height="90" rx="6" fill="#2563eb" />
          <text x="265" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">256 (8b)</text>
          <text x="265" y="282" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">8-bit</text>

          <rect x="355" y="115" width="60" height="150" rx="6" fill="#4f46e5" />
          <text x="385" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3730a3">65,536 (16b)</text>
          <text x="385" y="282" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">16-bit</text>

          <rect x="475" y="58" width="60" height="207" rx="6" fill="#0d9488" />
          <text x="505" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">4.29B (32b)</text>
          <text x="505" y="282" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">32-bit</text>

          <rect x="92" y="64" width="215" height="66" rx="10" fill="#ffffff" stroke="#cbd5e1" />
          <text x="106" y="85" fontSize="11" fontWeight="700" fill="#0f172a">8-Bit Benchmark Ranges</text>
          <text x="106" y="102" fontSize="10" fontFamily="monospace" fill="#1d4ed8">Unsigned: 0 to +255</text>
          <text x="106" y="118" fontSize="10" fontFamily="monospace" fill="#059669">2&apos;s Comp: -128 to +127</text>
        </Frame>
      ) : (
        <Frame
          title="Positional Radix Conversion & 2's Complement Arithmetic"
          subtitle="Binary, Octal (3-bit grouping), Hexadecimal (4-bit nibble), and sign-bit negation"
          className={className}
        >
          <BoxNode x={42} y={42} w={170} h={74} title="Binary (Base 2)" sub="(101101.10)₂ = 45.5" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <BoxNode x={235} y={42} w={170} h={74} title="Octal (Base 8)" sub="3-bit groups: 55.4₈" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <BoxNode x={428} y={42} w={170} h={74} title="Hex (Base 16)" sub="4-bit nibble: 2D.8₁₆" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />

          <rect x={42} y={142} width={556} height={144} rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x={66} y={170} fontSize="12.5" fontWeight="800" fill="#0f172a">8-Bit 2&apos;s Complement Subtraction: A - B = A + (~B + 1)</text>
          <text x={66} y={198} fontSize="12" fontFamily="monospace" fill="#334155">Example (-18)₁₀ :  +18 = 0001 0010</text>
          <text x={66} y={222} fontSize="12" fontFamily="monospace" fill="#2563eb">1&apos;s Complement  :  ~18 = 1110 1101   (invert all bits)</text>
          <text x={66} y={246} fontSize="12" fontFamily="monospace" fill="#059669">2&apos;s Complement  :  + 1 = 1110 1110   (MSB = 1 indicates negative)</text>
          <text x={66} y={270} fontSize="11" fill="#64748b">Only ONE zero (+0 = 0000 0000); overflow occurs when C_in ≠ C_out of MSB.</text>
        </Frame>
      );

    case "boolean-algebra-logic-gates":
      return isGraph ? (
        <Frame
          title="2-Variable Karnaugh Map (K-Map) & Timing Waveform"
          subtitle="Gray-code cell adjacency minimizes SOP boolean terms by pairing powers of 2"
          className={className}
        >
          {/* K-Map grid */}
          <rect x="46" y="42" width="248" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x="170" y="68" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">2-Var K-Map: Y = Σm(1, 2, 3) = A + B</text>
          <text x="148" y="102" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#475569">B&apos; (0)</text>
          <text x="228" y="102" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#475569">B (1)</text>
          <text x="84" y="148" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#475569">A&apos; (0)</text>
          <text x="84" y="218" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#475569">A (1)</text>

          <rect x="112" y="114" width="76" height="64" fill="#f8fafc" stroke="#94a3b8" />
          <text x="150" y="152" textAnchor="middle" fontSize="18" fontWeight="800" fill="#94a3b8">0</text>
          <rect x="188" y="114" width="76" height="64" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <text x="226" y="152" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1d4ed8">1</text>
          <rect x="112" y="178" width="76" height="64" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x="150" y="216" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">1</text>
          <rect x="188" y="178" width="76" height="64" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x="226" y="216" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">1</text>

          {/* Digital Timing Diagram */}
          <rect x="316" y="42" width="284" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x="458" y="68" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">Logic Timing Waveform (XOR = A ⊕ B)</text>
          <text x="334" y="112" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#0f172a">A</text>
          <polyline points="358,120 468,120 468,92 578,92" fill="none" stroke="#2563eb" strokeWidth="2.5" />
          <text x="334" y="174" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#0f172a">B</text>
          <polyline points="358,182 413,182 413,154 468,154 468,182 523,182 523,154 578,154" fill="none" stroke="#0d9488" strokeWidth="2.5" />
          <text x="330" y="236" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#b45309">Y</text>
          <polyline points="358,246 413,246 413,218 523,218 523,246 578,246" fill="none" stroke="#d97706" strokeWidth="2.5" />
        </Frame>
      ) : (
        <Frame
          title="Universal NAND Gate & Full-Adder Carry Logic"
          subtitle="Any Boolean function is realizable using only NAND or NOR gates; De Morgan's duality"
          className={className}
        >
          <BoxNode x={44} y={44} w={165} h={74} title="NOT via NAND" sub="Y = (A·A)' = A'" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <BoxNode x={236} y={44} w={165} h={74} title="AND via 2 NANDs" sub="Y = ((A·B)')' = A·B" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <BoxNode x={428} y={44} w={165} h={74} title="OR via 3 NANDs" sub="Y = (A'·B')' = A+B" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />

          <rect x={44} y={144} width={548} height={144} rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x={68} y={172} fontSize="12.5" fontWeight="800" fill="#0f172a">Combinational Full Adder (3 Inputs: A, B, Cin)</text>
          <BoxNode x={72} y={190} w={230} h={72} title="Sum Output (S)" sub="S = A ⊕ B ⊕ Cin" fill="#eff6ff" stroke="#3b82f6" titleColor="#1d4ed8" />
          <BoxNode x={332} y={190} w={234} h={72} title="Carry Output (Cout)" sub="Cout = AB + Cin(A ⊕ B)" fill="#fef3c7" stroke="#f59e0b" titleColor="#b45309" />
        </Frame>
      );

    case "operating-systems-scheduling":
      return isGraph ? (
        <Frame
          title="Round-Robin (q = 2 ms) Gantt Chart & Waiting Time"
          subtitle="Preemptive time-sharing switches CPU context in Ready Queue circularly"
          className={className}
        >
          <rect x="44" y="44" width="552" height="118" rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x="64" y="72" fontSize="12.5" fontWeight="800" fill="#0f172a">CPU Gantt Timeline (P1=4ms, P2=3ms, P3=2ms | Quantum q=2)</text>
          <rect x="64" y="92" width="102" height="42" fill="#2563eb" rx="4" />
          <text x="115" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">P1 (0–2)</text>
          <rect x="168" y="92" width="102" height="42" fill="#0d9488" rx="4" />
          <text x="219" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">P2 (2–4)</text>
          <rect x="272" y="92" width="102" height="42" fill="#4f46e5" rx="4" />
          <text x="323" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">P3 (4–6)</text>
          <rect x="376" y="92" width="102" height="42" fill="#2563eb" opacity="0.85" rx="4" />
          <text x="427" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">P1 (6–8)</text>
          <rect x="480" y="92" width="76" height="42" fill="#0d9488" opacity="0.85" rx="4" />
          <text x="518" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">P2 (8–9)</text>

          <BoxNode x={44} y={182} w={265} h={108} title="Coffman Deadlock Conditions" sub="1. Mutual Exclusion  2. Hold & Wait" fill="#fff1f2" stroke="#e11d48" titleColor="#be123c" />
          <BoxNode x={331} y={182} w={265} h={108} title="Paging Address Translation" sub="Logical (p, d) → Physical (f, d)" fill="#ecfdf5" stroke="#059669" titleColor="#047857" />
        </Frame>
      ) : (
        <Frame
          title="5-State Process Lifecycle & Ready/Blocked Queues"
          subtitle="OS Dispatcher and Scheduler manage transitions via Process Control Block (PCB)"
          className={className}
        >
          <BoxNode x={36} y={136} w={96} h={58} title="NEW" sub="Created" fill="#e0f2fe" stroke="#0284c7" />
          <BoxNode x={174} y={136} w={116} h={58} title="READY" sub="Waiting CPU" fill="#eef2ff" stroke="#4f46e5" />
          <BoxNode x={346} y={136} w={116} h={58} title="RUNNING" sub="Executing" fill="#d1fae5" stroke="#059669" />
          <BoxNode x={508} y={136} w={96} h={58} title="EXIT" sub="Terminated" fill="#ffe4e6" stroke="#e11d48" />
          <BoxNode x={260} y={236} w={128} h={56} title="WAITING / I/O" sub="Blocked Event" fill="#fef3c7" stroke="#d97706" />

          <line x1="132" y1="165" x2="170" y2="165" stroke="#2563eb" strokeWidth="2" markerEnd="url(#csArrowBlue)" />
          <line x1="290" y1="165" x2="342" y2="165" stroke="#2563eb" strokeWidth="2" markerEnd="url(#csArrowBlue)" />
          <line x1="462" y1="165" x2="504" y2="165" stroke="#0d9488" strokeWidth="2" markerEnd="url(#csArrowTeal)" />
          <path d="M404,194 V264 H392" fill="none" stroke="#d97706" strokeWidth="2" markerEnd="url(#csArrowAmber)" />
          <path d="M260,264 H232 V198" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#csArrowBlue)" />
          <path d="M380,136 C380,84 232,84 232,132" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5,3" markerEnd="url(#csArrowBlue)" />
          <text x="306" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4338ca">Time Quantum Interrupt</text>
        </Frame>
      );

    case "dbms-relational-normalization":
      return isGraph ? (
        <Frame
          title="Database Normalization Progression (1NF → 2NF → 3NF)"
          subtitle="Eliminating repeating groups, partial dependencies, and transitive dependencies"
          className={className}
        >
          <BoxNode x={42} y={54} w={162} h={220} title="1NF (Atomic)" sub="No multi-valued cells" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <line x1="204" y1="164" x2="234" y2="164" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={239} y={54} w={162} h={220} title="2NF (Full Key)" sub="Remove Partial Dep." fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <line x1="401" y1="164" x2="431" y2="164" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={436} y={54} w={162} h={220} title="3NF (Direct Key)" sub="Remove Transitive Dep." fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <text x="123" y="218" textAnchor="middle" fontSize="10" fill="#334155">Unique PK row</text>
          <text x="320" y="218" textAnchor="middle" fontSize="10" fill="#334155">If A,B→C then not A→C</text>
          <text x="517" y="218" textAnchor="middle" fontSize="10" fill="#334155">No PK → X → Y</text>
        </Frame>
      ) : (
        <Frame
          title="Entity-Relationship Cardinality & Relational Keys"
          subtitle="Primary Key (NOT NULL + UNIQUE), Foreign Key referential integrity, and 1:N mapping"
          className={className}
        >
          <BoxNode x={50} y={84} w={156} h={84} title="DEPARTMENT" sub="PK: dept_id" fill="#dbeafe" stroke="#2563eb" titleColor="#1e40af" />
          <polygon points="320,86 382,126 320,166 258,126" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="320" y="130" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">EMPLOYS</text>
          <BoxNode x={434} y={84} w={156} h={84} title="STUDENT / EMP" sub="PK: id • FK: dept_id" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />

          <line x1="206" y1="126" x2="258" y2="126" stroke="#334155" strokeWidth="2" />
          <line x1="382" y1="126" x2="434" y2="126" stroke="#334155" strokeWidth="2" />
          <text x="230" y="116" fontSize="12" fontWeight="800" fill="#1d4ed8">1</text>
          <text x="406" y="116" fontSize="12" fontWeight="800" fill="#047857">N</text>

          <BoxNode x={50} y={196} w={540} h={90} title="ACID Transaction Guarantees" sub="Atomicity (All/None) • Consistency • Isolation • Durability (WAL Log)" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    case "sql-queries-indexing":
      return isGraph ? (
        <Frame
          title="B-Tree Index Lookup O(log n) vs Sequential Table Scan O(n)"
          subtitle="Balanced tree indexes reduce disk page reads exponentially on large tables"
          className={className}
        >
          <line x1="72" y1="265" x2="585" y2="265" stroke="#334155" strokeWidth="1.6" />
          <line x1="72" y1="45" x2="72" y2="265" stroke="#334155" strokeWidth="1.6" />
          <text x="580" y="284" textAnchor="end" fontSize="10.5" fill="#475569">Table Rows (N)</text>
          <text x="80" y="56" fontSize="10.5" fill="#475569">Page Reads / Cost</text>

          {/* Linear O(n) scan */}
          <line x1="80" y1="258" x2="540" y2="68" stroke="#e11d48" strokeWidth="2.8" />
          <text x="440" y="92" fontSize="11" fontWeight="700" fill="#be123c">Full Scan O(n)</text>

          {/* Logarithmic O(log n) index */}
          <path d="M80,258 Q180,206 540,194" fill="none" stroke="#059669" strokeWidth="3" />
          <text x="430" y="182" fontSize="11" fontWeight="700" fill="#047857">B-Tree Index O(log n)</text>
        </Frame>
      ) : (
        <Frame
          title="SQL Logical Execution Order vs Written Syntax Order"
          subtitle="FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT"
          className={className}
        >
          <BoxNode x={44} y={48} w={250} h={46} title="1. FROM & JOIN" sub="Assemble base relations" fill="#e0f2fe" stroke="#0284c7" />
          <BoxNode x={44} y={106} w={250} h={46} title="2. WHERE" sub="Filter individual rows" fill="#eef2ff" stroke="#4f46e5" />
          <BoxNode x={44} y={164} w={250} h={46} title="3. GROUP BY & HAVING" sub="Aggregate + group filter" fill="#fef3c7" stroke="#d97706" />
          <BoxNode x={44} y={222} w={250} h={46} title="4. SELECT & ORDER BY" sub="Project columns & sort" fill="#d1fae5" stroke="#059669" />

          <rect x={324} y={48} width={272} height={220} rx="14" fill="#0f172a" />
          <text x={346} y={80} fontSize="12" fontWeight="700" fill="#38bdf8" fontFamily="monospace">SELECT dept, AVG(gpa)</text>
          <text x={346} y={108} fontSize="12" fontWeight="700" fill="#e2e8f0" fontFamily="monospace">FROM Student</text>
          <text x={346} y={136} fontSize="12" fontWeight="700" fill="#a5b4fc" fontFamily="monospace">WHERE grade = 12</text>
          <text x={346} y={164} fontSize="12" fontWeight="700" fill="#fcd34d" fontFamily="monospace">GROUP BY dept</text>
          <text x={346} y={192} fontSize="12" fontWeight="700" fill="#fcd34d" fontFamily="monospace">HAVING COUNT(*) &gt;= 5</text>
          <text x={346} y={220} fontSize="12" fontWeight="700" fill="#6ee7b7" fontFamily="monospace">ORDER BY AVG(gpa) DESC;</text>
        </Frame>
      );

    case "networking-osi-tcpip":
      return isGraph ? (
        <Frame
          title="TCP 3-Way Handshake Connection Establishment"
          subtitle="Reliable full-duplex session setup via SYN → SYN-ACK → ACK sequence numbers"
          className={className}
        >
          <BoxNode x={80} y={36} w={110} h={36} title="CLIENT" fill="#dbeafe" stroke="#2563eb" />
          <BoxNode x={450} y={36} w={110} h={36} title="SERVER" fill="#d1fae5" stroke="#059669" />
          <line x1="135" y1="72" x2="135" y2="286" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,4" />
          <line x1="505" y1="72" x2="505" y2="286" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,4" />

          <line x1="135" y1="104" x2="500" y2="146" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#csArrowBlue)" />
          <text x="320" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">1. SYN (seq = x)</text>

          <line x1="505" y1="168" x2="140" y2="210" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#csArrowTeal)" />
          <text x="320" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">2. SYN-ACK (seq = y, ack = x + 1)</text>

          <line x1="135" y1="232" x2="500" y2="274" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#csArrowBlue)" />
          <text x="320" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4338ca">3. ACK (ack = y + 1) → ESTABLISHED</text>
        </Frame>
      ) : (
        <Frame
          title="OSI 7-Layer to TCP/IP 4-Layer Encapsulation"
          subtitle="Each layer prepends its protocol header: Data → Segment → Packet → Frame → Bits"
          className={className}
        >
          <BoxNode x={44} y={40} w={250} h={52} title="OSI L7–L5: App / Pres / Sess" sub="HTTP, SMTP, DNS, TLS" fill="#e0f2fe" stroke="#0284c7" />
          <BoxNode x={44} y={102} w={250} h={46} title="OSI L4: Transport" sub="TCP Segment / UDP Datagram" fill="#d1fae5" stroke="#059669" />
          <BoxNode x={44} y={158} w={250} h={46} title="OSI L3: Network" sub="IP Packet / Router" fill="#fef3c7" stroke="#d97706" />
          <BoxNode x={44} y={214} w={250} h={72} title="OSI L2–L1: Data Link + Physical" sub="MAC Frame + Switch + Bits" fill="#ffe4e6" stroke="#e11d48" />

          <BoxNode x={346} y={40} w={250} h={52} title="TCP/IP Application" sub="PDU: Payload Data" fill="#eff6ff" stroke="#3b82f6" />
          <BoxNode x={346} y={102} w={250} h={46} title="TCP/IP Transport" sub="[TCP | Data] Segment" fill="#ecfdf5" stroke="#10b981" />
          <BoxNode x={346} y={158} w={250} h={46} title="TCP/IP Internet" sub="[IP | TCP | Data] Packet" fill="#fffbeb" stroke="#f59e0b" />
          <BoxNode x={346} y={214} w={250} h={72} title="Network Access" sub="[MAC | IP | TCP | Data | FCS]" fill="#fff1f2" stroke="#f43f5e" />

          <line x1="294" y1="66" x2="344" y2="66" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="294" y1="125" x2="344" y2="125" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="294" y1="181" x2="344" y2="181" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="294" y1="250" x2="344" y2="250" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
        </Frame>
      );

    case "c-pointers-file-handling":
      return isGraph ? (
        <Frame
          title="C Random-Access File Pointer (fseek & Buffered Stream)"
          subtitle="SEEK_SET (start), SEEK_CUR (current), SEEK_END (EOF) positioning across binary records"
          className={className}
        >
          <rect x="46" y="48" width="548" height="106" rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x="68" y="76" fontSize="12.5" fontWeight="800" fill="#0f172a">Binary File Buffer (fopen(&quot;data.bin&quot;, &quot;rb+&quot;))</text>
          <rect x="68" y="96" width="110" height="40" fill="#e0f2fe" stroke="#0284c7" />
          <text x="123" y="120" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#0369a1">Rec 0 (0..31)</text>
          <rect x="182" y="96" width="110" height="40" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x="237" y="120" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#047857">Rec 1 (32..63)</text>
          <rect x="296" y="96" width="110" height="40" fill="#f1f5f9" stroke="#94a3b8" />
          <text x="351" y="120" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#334155">Rec 2 (64..95)</text>
          <rect x="410" y="96" width="110" height="40" fill="#ffe4e6" stroke="#e11d48" />
          <text x="465" y="120" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#be123c">EOF</text>

          <BoxNode x={46} y={176} w={174} h={102} title="SEEK_SET (0)" sub="Offset from Byte 0" fill="#eff6ff" stroke="#3b82f6" />
          <BoxNode x={233} y={176} w={174} h={102} title="SEEK_CUR (1)" sub="Relative to ftell(fp)" fill="#ecfdf5" stroke="#10b981" />
          <BoxNode x={420} y={176} w={174} h={102} title="SEEK_END (2)" sub="Relative to End of File" fill="#fef3c7" stroke="#f59e0b" />
        </Frame>
      ) : (
        <Frame
          title="C Pointer Dereferencing & Heap Allocation"
          subtitle="int x = 42; int *p = &x; int **pp = &p; malloc() allocates dynamic blocks on Heap"
          className={className}
        >
          <BoxNode x={44} y={64} w={145} h={84} title="pp (0x900)" sub="Value: 0x500" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <line x1="189" y1="106" x2="235" y2="106" stroke="#2563eb" strokeWidth="2.4" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={240} y={64} w={145} h={84} title="p (0x500)" sub="Value: 0x104" fill="#dbeafe" stroke="#2563eb" titleColor="#1e40af" />
          <line x1="385" y1="106" x2="431" y2="106" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#csArrowTeal)" />
          <BoxNode x={436} y={64} w={156} h={84} title="x (0x104)" sub="Data = 42" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />

          <BoxNode x={44} y={182} w={548} h={102} title="Dynamic Heap Lifecycle" sub="int *arr = (int*)malloc(n * sizeof(int));  →  use arr[i]  →  free(arr); arr = NULL;" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    case "oop-classes-polymorphism":
      return isGraph ? (
        <Frame
          title="Static (Overloading) vs Dynamic (Virtual VTable) Dispatch"
          subtitle="Compile-time binding resolves overloaded signatures; runtime vptr resolves overridden methods"
          className={className}
        >
          <BoxNode x={44} y={50} w={264} h={226} title="Compile-Time Polymorphism" sub="Function / Operator Overloading" fill="#eff6ff" stroke="#2563eb" titleColor="#1e40af" />
          <BoxNode x={332} y={50} w={264} h={226} title="Runtime Polymorphism" sub="virtual void draw() + vptr → VTable" fill="#ecfdf5" stroke="#059669" titleColor="#065f46" />
          <text x={176} y={196} textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#1e3a8a">area(int) vs area(double, double)</text>
          <text x={176} y={222} textAnchor="middle" fontSize="10.5" fill="#475569">Resolved early by compiler</text>
          <text x={464} y={196} textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#065f46">Base *b = new Derived(); b-&gt;draw();</text>
          <text x={464} y={222} textAnchor="middle" fontSize="10.5" fill="#475569">Resolved dynamically via VTable</text>
        </Frame>
      ) : (
        <Frame
          title="Four Pillars of Object-Oriented Design & Inheritance"
          subtitle="Encapsulation (private + getters), Inheritance, Polymorphism, and Abstraction"
          className={className}
        >
          <BoxNode x={215} y={40} w={210} h={66} title="Base Class: Shape" sub="- color | + virtual area()" fill="#dbeafe" stroke="#2563eb" titleColor="#1e40af" />
          <line x1="270" y1="106" x2="155" y2="152" stroke="#334155" strokeWidth="2" markerEnd="url(#csArrowSlate)" />
          <line x1="370" y1="106" x2="485" y2="152" stroke="#334155" strokeWidth="2" markerEnd="url(#csArrowSlate)" />

          <BoxNode x={50} y={156} w={210} h={72} title="Derived: Circle" sub="override area() = πr²" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <BoxNode x={380} y={156} w={210} h={72} title="Derived: Rectangle" sub="override area() = l × b" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />

          <BoxNode x={50} y={244} w={540} h={46} title="Access Specifiers: private (Class only) • protected (Class + Subclass) • public (All)" fill="#f8fafc" stroke="#cbd5e1" />
        </Frame>
      );

    case "computer-generations-software-translators":
      return isGraph ? (
        <Frame
          title="1st–5th Computer Hardware Generation Evolution"
          subtitle="Switching speed soared from milliseconds (Vacuum Tubes) to picoseconds (VLSI/AI)"
          className={className}
        >
          <BoxNode x={36} y={210} w={104} h={64} title="1st Gen" sub="Vacuum Tube" fill="#ffe4e6" stroke="#e11d48" titleColor="#be123c" />
          <BoxNode x={152} y={172} w={104} h={102} title="2nd Gen" sub="Transistor" fill="#fef3c7" stroke="#d97706" titleColor="#b45309" />
          <BoxNode x={268} y={134} w={104} h={140} title="3rd Gen" sub="IC Chip" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <BoxNode x={384} y={96} w={104} h={178} title="4th Gen" sub="VLSI CPU" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <BoxNode x={500} y={56} w={104} h={218} title="5th Gen" sub="ULSI + AI" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
        </Frame>
      ) : (
        <Frame
          title="Compiler vs Interpreter vs Assembler Pipeline"
          subtitle="Compilers produce reusable standalone binaries; Interpreters execute line-by-line"
          className={className}
        >
          <BoxNode x={42} y={46} w={162} h={64} title="High-Level Source" sub="main.c / app.py" fill="#e0f2fe" stroke="#0284c7" />
          <line x1="204" y1="78" x2="244" y2="78" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={248} y={46} w={164} h={64} title="Compiler + Linker" sub="Whole file -> .exe" fill="#eef2ff" stroke="#4f46e5" />
          <line x1="412" y1="78" x2="452" y2="78" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#csArrowTeal)" />
          <BoxNode x={456} y={46} w={142} h={64} title="Fast Binary" sub="No runtime tool" fill="#d1fae5" stroke="#059669" />

          <BoxNode x={42} y={136} w={162} h={64} title="Script Source" sub="script.py / .php" fill="#fef3c7" stroke="#d97706" />
          <line x1="204" y1="168" x2="244" y2="168" stroke="#d97706" strokeWidth="2.2" markerEnd="url(#csArrowAmber)" />
          <BoxNode x={248} y={136} w={350} h={64} title="Interpreter (Line-by-Line Execution)" sub="Stops at 1st error • Zero .exe output saved" fill="#fffbeb" stroke="#f59e0b" />

          <BoxNode x={42} y={224} w={556} h={62} title="Assembler: 1-to-1 Mnemonic Translation (MOV AX, 5 -> Machine Opcodes)" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    case "application-packages-spreadsheet":
      return isGraph ? (
        <Frame
          title="Spreadsheet Formula Dependency & AutoFill Anchoring"
          subtitle="Relative (A1) shifts on copy; Absolute ($A$1) stays locked onto fixed tax/pass thresholds"
          className={className}
        >
          <BoxNode x={44} y={46} w={170} h={72} title="Cell $B$1 (13% VAT)" sub="Absolute Locked" fill="#fef3c7" stroke="#d97706" titleColor="#b45309" />
          <BoxNode x={246} y={46} w={350} h={72} title="Row Formula: =B4 * $B$1  ->  Copied Down" sub="B4 shifts to B5, B6 ... while $B$1 stays fixed!" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <BoxNode x={44} y={144} w={264} h={134} title="Grade Logic: =IF(D2>=40, &quot;Pass&quot;, &quot;Fail&quot;)" sub="SUM() · AVERAGE() · COUNTIF() · VLOOKUP()" fill="#eff6ff" stroke="#2563eb" titleColor="#1e40af" />
          <BoxNode x={332} y={144} w={264} h={134} title="Mail Merge Automation" sub="Main Doc (.docx) + Data Source (.xlsx)" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
        </Frame>
      ) : (
        <Frame
          title="Word, Spreadsheet & Presentation Suite Architecture"
          subtitle="Relative A1 vs Absolute $A$1 cell anchors, Styles TOC, and Slide Master inheritance"
          className={className}
        >
          <BoxNode x={44} y={54} w={170} h={184} title="Word Processor" sub="Styles · TOC · Mail Merge" fill="#dbeafe" stroke="#2563eb" titleColor="#1e40af" />
          <BoxNode x={235} y={54} w={170} h={184} title="Spreadsheet" sub="=SUM() · =IF() · $A$1" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <BoxNode x={426} y={54} w={170} h={184} title="Presentation" sub="Slide Master · Charts" fill="#fef3c7" stroke="#d97706" titleColor="#b45309" />
          <BoxNode x={44} y={252} w={552} h={42} title="Error Diagnostics: #DIV/0! · #VALUE! · #NAME? · #REF! · ####### (Column width)" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    case "algorithms-flowcharts-logic":
      return isGraph ? (
        <Frame
          title="Linear Search O(n) vs Binary Search O(log n) Scaling"
          subtitle="Halving a sorted array inspects ~20 elements out of 1,048,576 vs 500,000 average linear checks"
          className={className}
        >
          <line x1="72" y1="265" x2="585" y2="265" stroke="#334155" strokeWidth="1.6" />
          <line x1="72" y1="45" x2="72" y2="265" stroke="#334155" strokeWidth="1.6" />
          <text x="580" y="284" textAnchor="end" fontSize="10.5" fill="#475569">Array Elements (N)</text>
          <text x="80" y="56" fontSize="10.5" fill="#475569">Comparisons</text>

          <line x1="78" y1="258" x2="545" y2="62" stroke="#e11d48" strokeWidth="2.8" />
          <text x="442" y="88" fontSize="11" fontWeight="700" fill="#be123c">Linear O(N)</text>

          <path d="M78,258 Q185,208 545,196" fill="none" stroke="#059669" strokeWidth="3" />
          <text x="415" y="182" fontSize="11" fontWeight="700" fill="#047857">Binary O(log₂ N) Sorted</text>
        </Frame>
      ) : (
        <Frame
          title="Standard ISO Flowchart Shapes & Dry-Run Trace"
          subtitle="Oval (Start/Stop) • Parallelogram (Input/Print) • Rectangle (Process) • Diamond (Branch)"
          className={className}
        >
          <rect x={54} y={44} width={132} height={44} rx="22" fill="#2563eb" />
          <text x={120} y={70} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">START / STOP</text>

          <polygon points="236,44 374,44 352,88 214,88" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x={294} y={70} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">INPUT / PRINT</text>

          <BoxNode x={408} y={44} w={184} h={44} title="PROCESS (sum += i)" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />

          <polygon points="160,122 256,170 160,218 64,170" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x={160} y={174} textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">i &lt;= n ?</text>

          <BoxNode x={300} y={124} w={292} h={148} title="Dry Run Trace Table (n = 3)" sub="Step1: i=1,sum=1 | Step2: i=2,sum=3 | Step3: i=3,sum=6" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    case "cyber-security-cryptography-law":
      return isGraph ? (
        <Frame
          title="CIA Security Triad & Defense-in-Depth Architecture"
          subtitle="Protecting Confidentiality (AES), Integrity (SHA-256), and Availability (Backups + Firewall)"
          className={className}
        >
          <BoxNode x={210} y={40} w={220} h={64} title="CONFIDENTIALITY" sub="AES / TLS / Access Control" fill="#dbeafe" stroke="#2563eb" titleColor="#1e40af" />
          <BoxNode x={50} y={146} w={236} h={68} title="INTEGRITY" sub="SHA-256 Hash • Digital Sig" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <BoxNode x={354} y={146} w={236} h={68} title="AVAILABILITY" sub="3-2-1 Backups • Anti-DDoS" fill="#fef3c7" stroke="#d97706" titleColor="#92400e" />
          <BoxNode x={50} y={234} w={540} h={52} title="Legal Governance: Nepal Electronic Transaction Act (ETA 2063 BS) & IPR Ethics" fill="#f8fafc" stroke="#cbd5e1" />
        </Frame>
      ) : (
        <Frame
          title="Asymmetric Public-Key Encryption & Digital Signatures"
          subtitle="Encrypt confidentiality with Receiver PUBLIC key; sign authenticity with Sender PRIVATE key"
          className={className}
        >
          <BoxNode x={44} y={50} w={160} h={74} title="Plaintext + Hash" sub="SHA-256(Msg)" fill="#e0f2fe" stroke="#0284c7" />
          <line x1="204" y1="87" x2="242" y2="87" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={246} y={50} w={170} h={74} title="Sign / Encrypt" sub="Private Key / AES" fill="#eef2ff" stroke="#4f46e5" />
          <line x1="416" y1="87" x2="454" y2="87" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#csArrowTeal)" />
          <BoxNode x={458} y={50} w={138} h={74} title="Verified Output" sub="Public Key Check" fill="#d1fae5" stroke="#059669" />

          <BoxNode x={44} y={156} w={266} h={120} title="Malware Defense Taxonomy" sub="Virus (Host) • Worm (Net) • Ransomware (Lock)" fill="#fff1f2" stroke="#e11d48" titleColor="#be123c" />
          <BoxNode x={330} y={156} w={266} h={120} title="One-Way Hash vs Cipher" sub="Hash cannot decrypt; Cipher decrypts via Key" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );

    default:
      return isGraph ? (
        <Frame
          title="Algorithmic Time & System Complexity Growth Curves"
          subtitle="Comparing O(1), O(log n), O(n), O(n log n), and exponential O(2^n) scaling"
          className={className}
        >
          <line x1="72" y1="265" x2="585" y2="265" stroke="#334155" strokeWidth="1.6" />
          <line x1="72" y1="45" x2="72" y2="265" stroke="#334155" strokeWidth="1.6" />
          <text x="580" y="284" textAnchor="end" fontSize="10.5" fill="#475569">Input Size (n)</text>
          <text x="80" y="56" fontSize="10.5" fill="#475569">Operations</text>

          <line x1="74" y1="242" x2="550" y2="242" stroke="#059669" strokeWidth="2.5" />
          <text x="554" y="246" fontSize="10.5" fontWeight="700" fill="#059669">O(1)</text>

          <path d="M74,258 Q180,214 550,204" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="554" y="208" fontSize="10.5" fontWeight="700" fill="#0284c7">O(log n)</text>

          <line x1="74" y1="262" x2="550" y2="128" stroke="#4f46e5" strokeWidth="2.5" />
          <text x="554" y="132" fontSize="10.5" fontWeight="700" fill="#4f46e5">O(n)</text>

          <path d="M74,262 Q220,248 330,52" fill="none" stroke="#e11d48" strokeWidth="2.5" />
          <text x="338" y="64" fontSize="10.5" fontWeight="700" fill="#be123c">O(n²) / O(2ⁿ)</text>
        </Frame>
      ) : (
        <Frame
          title="Computational Workflow & Layered System Architecture"
          subtitle="Structured input acquisition, processing logic, validation rules, and output persistence"
          className={className}
        >
          <BoxNode x={44} y={96} w={150} h={96} title="1. INPUT / SPEC" sub="Schema & Constraints" fill="#e0f2fe" stroke="#0284c7" titleColor="#0369a1" />
          <line x1="194" y1="144" x2="238" y2="144" stroke="#2563eb" strokeWidth="2.4" markerEnd="url(#csArrowBlue)" />
          <BoxNode x={244} y={96} w={152} h={96} title="2. PROCESS ENGINE" sub="Logic • Rules • State" fill="#eef2ff" stroke="#4f46e5" titleColor="#3730a3" />
          <line x1="396" y1="144" x2="440" y2="144" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#csArrowTeal)" />
          <BoxNode x={446} y={96} w={150} h={96} title="3. VERIFIED OUTPUT" sub="Storage / Response" fill="#d1fae5" stroke="#059669" titleColor="#065f46" />
          <BoxNode x={44} y={222} w={552} h={62} title="NEB Exam Core Focus: Syntax Precision + Complexity + Edge-Case Validation" fill="#ffffff" stroke="#cbd5e1" />
        </Frame>
      );
  }
};
