import React from "react";

interface AnatomyDiagramProps {
  organId: string;
  variant?: "primary" | "secondary";
  className?: string;
}

const GROSS_SVG_IDS = new Set([
  "stomach",
  "liver",
  "gallbladder",
  "pancreas",
  "intestines",
  "mouth-teeth-tongue",
  "urinary-bladder",
  "spleen",
  "thyroid",
  "adrenal-glands",
  "pituitary-gland",
  "lymphatic-system",
  "eyes",
  "ears",
  "nose",
  "skin",
  "skeleton",
  "muscles",
  "male-reproductive-system",
]);

export function hasGrossSvgDiagram(organId: string): boolean {
  return GROSS_SVG_IDS.has(organId);
}

export function getOrganVisualLabels(
  organId: string,
  hasRasterImage: boolean,
): { primaryLabel: string; secondaryLabel: string; grossLabel: string } {
  const secondaryMap: Record<string, string> = {
    brain: "Lobes & Neural Relay",
    "spinal-cord": "Reflex Arc Pathway",
    heart: "Electrical Conduction",
    "blood-vessels": "Capillary Exchange",
    lungs: "Alveolar Gas Exchange",
    kidneys: "Nephron Filtration",
    stomach: "Gastric Gland Cells",
    liver: "Hepatic Lobule & Triad",
    gallbladder: "Biliary Duct Tree",
    pancreas: "Islets of Langerhans",
    intestines: "Villus & Lacteal",
    "mouth-teeth-tongue": "Tooth Layers & Taste Bud",
    "urinary-bladder": "Sphincters & Reflex",
    spleen: "Red vs. White Pulp",
    thyroid: "HPT Axis & Follicle",
    "adrenal-glands": "Cortex Zones (GFR)",
    "pituitary-gland": "Portal vs. Neuro Axes",
    "lymphatic-system": "Lymph Node & Thymus",
    eyes: "Retina & Refraction",
    ears: "Cochlea & Balance",
    nose: "Olfactory Bulb (CN I)",
    skin: "Epidermal Strata",
    skeleton: "Compact Bone Osteon",
    muscles: "Sarcomere Sliding",
    "male-reproductive-system": "Spermatogenesis & HPG",
    "female-reproductive-system": "HPO & Menstrual Cycle",
  };

  return {
    primaryLabel: hasRasterImage ? "3D Anatomical Atlas" : "Gross Anatomy Diagram",
    grossLabel: "Gross Schematic",
    secondaryLabel: secondaryMap[organId] || "Schematic Diagram",
  };
}

const Frame: React.FC<{
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, className = "", children }) => (
  <svg
    viewBox="0 0 480 300"
    role="img"
    aria-label={title}
    className={`w-full h-full select-none ${className}`}
  >
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#eef2ff" />
      </linearGradient>
      <linearGradient id="crimsonGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f87171" />
        <stop offset="100%" stopColor="#be123c" />
      </linearGradient>
      <linearGradient id="amberGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fcd34d" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6ee7b7" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <linearGradient id="roseGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fda4af" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
      <linearGradient id="liverGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#7c2d12" />
      </linearGradient>
      <linearGradient id="boneGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#e5e7eb" />
      </linearGradient>
    </defs>
    <rect width="480" height="300" rx="12" fill="url(#bgGrad)" />
    <g>{children}</g>
    <g transform="translate(16, 276)">
      <text
        fontSize="11"
        fontWeight="700"
        fill="#1e293b"
        fontFamily="system-ui, sans-serif"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x="448"
          textAnchor="end"
          fontSize="10"
          fontWeight="600"
          fill="#4f46e5"
          fontFamily="system-ui, sans-serif"
        >
          {subtitle}
        </text>
      )}
    </g>
  </svg>
);

const Label: React.FC<{
  x: number;
  y: number;
  text: string;
  anchor?: "start" | "middle" | "end";
  color?: string;
}> = ({ x, y, text, anchor = "start", color = "#334155" }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontSize="10"
    fontWeight="600"
    fill={color}
    fontFamily="system-ui, sans-serif"
  >
    {text}
  </text>
);

export const AnatomyDiagram: React.FC<AnatomyDiagramProps> = ({
  organId,
  variant = "primary",
  className = "",
}) => {
  if (variant === "secondary") {
    switch (organId) {
      case "brain":
        return (
          <Frame title="Cerebral Lobes & Functional Map" subtitle="CNS Integration" className={className}>
            <path d="M115,155 C115,82 175,48 245,50 C315,52 365,92 365,148 C365,186 340,210 298,210 L290,235 C270,240 250,232 248,208 L210,205 C155,205 115,188 115,155 Z" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.5" />
            <path d="M115,155 C115,92 162,56 218,52 L222,138 L130,175 Z" fill="#c7d2fe" stroke="#4338ca" strokeWidth="1.8" />
            <path d="M218,52 C265,50 302,66 322,95 L268,140 L222,138 Z" fill="#bbf7d0" stroke="#059669" strokeWidth="1.8" />
            <path d="M322,95 C352,115 365,142 355,178 L296,178 L268,140 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" />
            <path d="M170,158 L285,142 L305,192 C255,205 190,202 155,182 Z" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.8" />
            <ellipse cx="310" cy="216" rx="34" ry="22" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
            <Label x={165} y={108} text="Frontal" anchor="middle" color="#312e81" />
            <Label x={165} y={120} text="Motor / Speech" anchor="middle" color="#4338ca" />
            <Label x={266} y={96} text="Parietal" anchor="middle" color="#065f46" />
            <Label x={266} y={108} text="Touch / Sensory" anchor="middle" color="#047857" />
            <Label x={324} y={145} text="Occipital" anchor="middle" color="#92400e" />
            <Label x={324} y={157} text="Vision" anchor="middle" color="#b45309" />
            <Label x={232} y={178} text="Temporal (Hearing / Memory)" anchor="middle" color="#9d174d" />
            <Label x={360} y={222} text="Cerebellum (Balance)" anchor="start" color="#c2410c" />
          </Frame>
        );
      case "spinal-cord":
        return (
          <Frame title="Spinal Reflex Arc (5-Step Pathway)" subtitle="Polysynaptic Reflex" className={className}>
            <rect x="45" y="95" width="72" height="54" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <Label x={81} y={118} text="1. Receptor" anchor="middle" color="#991b1b" />
            <Label x={81} y={132} text="(Skin / Pain)" anchor="middle" color="#b91c1c" />
            <path d="M117,112 C170,70 215,75 248,108" fill="none" stroke="#2563eb" strokeWidth="3" />
            <ellipse cx="268" cy="145" rx="68" ry="52" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <path d="M242,115 C255,130 255,160 242,175 C258,162 278,162 294,175 C281,160 281,130 294,115 C278,128 258,128 242,115 Z" fill="#d97706" opacity="0.45" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="255" cy="126" r="5" fill="#2563eb" />
            <circle cx="268" cy="145" r="6" fill="#7c3aed" />
            <circle cx="255" cy="164" r="5" fill="#059669" />
            <path d="M250,168 C210,205 160,205 117,196" fill="none" stroke="#059669" strokeWidth="3" />
            <rect x="45" y="172" width="72" height="50" rx="10" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
            <Label x={81} y={194} text="5. Effector" anchor="middle" color="#065f46" />
            <Label x={81} y={208} text="(Muscle)" anchor="middle" color="#047857" />
            <Label x={182} y={72} text="2. Sensory Neuron (Dorsal)" anchor="middle" color="#1d4ed8" />
            <Label x={348} y={145} text="3. Interneuron" anchor="start" color="#6d28d9" />
            <Label x={348} y={158} text="(Gray Matter)" anchor="start" color="#6d28d9" />
            <Label x={182} y={222} text="4. Motor Neuron (Ventral)" anchor="middle" color="#047857" />
          </Frame>
        );
      case "heart":
        return (
          <Frame title="Cardiac Electrical Conduction System" subtitle="Myogenic Pacemaker" className={className}>
            <path d="M240,65 C180,55 145,105 155,165 C165,220 218,248 248,255 C285,246 330,205 332,148 C334,95 295,62 240,65 Z" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.5" />
            <line x1="240" y1="88" x2="245" y2="244" stroke="#be123c" strokeWidth="3" />
            <circle cx="195" cy="100" r="11" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <circle cx="232" cy="138" r="9" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <path d="M195,100 Q218,112 232,138" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="4 2" />
            <path d="M232,138 L244,168 M244,168 L205,222 L175,180 M244,168 L292,222 L316,170" fill="none" stroke="#d97706" strokeWidth="3" />
            <Label x={140} y={88} text="1. SA Node" anchor="end" color="#b45309" />
            <Label x={140} y={101} text="(70–75 bpm)" anchor="end" color="#78350f" />
            <Label x={140} y={138} text="2. AV Node" anchor="end" color="#b45309" />
            <Label x={140} y={151} text="(0.1s delay)" anchor="end" color="#78350f" />
            <Label x={346} y={135} text="3. Bundle of His" anchor="start" color="#b45309" />
            <Label x={346} y={185} text="4. Purkinje Fibers" anchor="start" color="#b45309" />
            <Label x={346} y={198} text="(Ventricular Systole)" anchor="start" color="#78350f" />
          </Frame>
        );
      case "blood-vessels":
        return (
          <Frame title="Capillary Fluid & Gas Exchange (Starling Forces)" subtitle="Microcirculation" className={className}>
            <rect x="65" y="110" width="350" height="54" rx="27" fill="url(#roseGrad)" opacity="0.22" stroke="#e11d48" strokeWidth="2" />
            <path d="M65,137 L415,137" stroke="#64748b" strokeDasharray="5 4" strokeWidth="1.5" />
            <rect x="75" y="124" width="85" height="26" rx="13" fill="#ef4444" />
            <rect x="320" y="124" width="85" height="26" rx="13" fill="#3b82f6" />
            <Label x={117} y={141} text="Arterial End" anchor="middle" color="#ffffff" />
            <Label x={362} y={141} text="Venous End" anchor="middle" color="#ffffff" />
            <path d="M165,105 L165,70 M158,78 L165,70 L172,78" stroke="#dc2626" strokeWidth="2.5" fill="none" />
            <path d="M315,70 L315,105 M308,97 L315,105 L322,97" stroke="#2563eb" strokeWidth="2.5" fill="none" />
            <Label x={165} y={56} text="Filtration OUT (O₂, Glucose)" anchor="middle" color="#dc2626" />
            <Label x={315} y={56} text="Reabsorption IN (CO₂, Waste)" anchor="middle" color="#2563eb" />
            <rect x="175" y="188" width="130" height="44" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <Label x={240} y={207} text="Body Tissue Cells" anchor="middle" color="#92400e" />
            <Label x={240} y={221} text="Single-cell Endothelium" anchor="middle" color="#b45309" />
          </Frame>
        );
      case "lungs":
        return (
          <Frame title="Alveolar External Gas Exchange" subtitle="Diffusion Gradient" className={className}>
            <circle cx="170" cy="145" r="72" fill="#fff1f2" stroke="#fb7185" strokeWidth="3" />
            <path d="M170,40 L170,75" stroke="#94a3b8" strokeWidth="16" />
            <path d="M90,232 C175,232 260,215 390,215" fill="none" stroke="#ef4444" strokeWidth="22" opacity="0.25" />
            <path d="M90,232 C175,232 260,215 390,215" fill="none" stroke="#2563eb" strokeWidth="8" strokeDasharray="10 6" />
            <circle cx="155" cy="228" r="9" fill="#ef4444" />
            <circle cx="215" cy="222" r="9" fill="#ef4444" />
            <circle cx="285" cy="216" r="9" fill="#ef4444" />
            <Label x={170} y={135} text="Alveolus" anchor="middle" color="#be123c" />
            <Label x={170} y={149} text="pO₂ ≈ 104 mmHg" anchor="middle" color="#9f1239" />
            <Label x={170} y={163} text="Surfactant (Type II)" anchor="middle" color="#e11d48" />
            <Label x={305} y={120} text="O₂ → Blood (Binds Hb)" anchor="start" color="#dc2626" />
            <Label x={305} y={142} text="CO₂ → Alveolus (Exhaled)" anchor="start" color="#2563eb" />
            <Label x={305} y={175} text="0.5 μm Respiratory Membrane" anchor="start" color="#475569" />
          </Frame>
        );
      case "kidneys":
        return (
          <Frame title="Nephron Urine Formation (3 Stages)" subtitle="GFR ~125 mL/min" className={className}>
            <path d="M95,115 C75,115 75,160 105,160 C125,160 135,140 135,125" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            <circle cx="105" cy="138" r="14" fill="#ef4444" opacity="0.8" />
            <path d="M135,125 L195,125 L205,220 L235,220 L245,125 L315,125 L315,245" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <Label x={105} y={96} text="1. Filtration" anchor="middle" color="#dc2626" />
            <Label x={105} y={108} text="(Glomerulus)" anchor="middle" color="#991b1b" />
            <Label x={175} y={96} text="2. Reabsorption" anchor="middle" color="#059669" />
            <Label x={175} y={108} text="(PCT: Glucose/Na⁺)" anchor="middle" color="#047857" />
            <Label x={220} y={244} text="Loop of Henle (Concentration)" anchor="middle" color="#b45309" />
            <Label x={335} y={125} text="3. Secretion (DCT)" anchor="start" color="#4f46e5" />
            <Label x={335} y={140} text="(H⁺, K⁺, ADH/Aldosterone)" anchor="start" color="#4338ca" />
            <Label x={335} y={235} text="Collecting Duct → Urine" anchor="start" color="#92400e" />
          </Frame>
        );
      case "stomach":
        return (
          <Frame title="Gastric Gland Secretory Cells" subtitle="pH 1.5–2.5" className={className}>
            <path d="M170,60 L210,60 L210,220 C210,242 270,242 270,220 L270,60 L310,60" fill="none" stroke="#be123c" strokeWidth="3" />
            <rect x="214" y="70" width="52" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" />
            <rect x="214" y="110" width="52" height="38" rx="6" fill="#fee2e2" stroke="#dc2626" />
            <rect x="214" y="156" width="52" height="38" rx="6" fill="#fef3c7" stroke="#d97706" />
            <rect x="214" y="202" width="52" height="32" rx="6" fill="#d1fae5" stroke="#059669" />
            <Label x={240} y={90} text="Mucous" anchor="middle" color="#0369a1" />
            <Label x={240} y={133} text="Parietal" anchor="middle" color="#991b1b" />
            <Label x={240} y={179} text="Chief" anchor="middle" color="#92400e" />
            <Label x={240} y={222} text="G Cell" anchor="middle" color="#065f46" />
            <Label x={285} y={90} text="Alkaline Mucus Barrier" anchor="start" color="#0369a1" />
            <Label x={285} y={133} text="HCl + Intrinsic Factor (Vit B₁₂)" anchor="start" color="#b91c1c" />
            <Label x={285} y={179} text="Pepsinogen → Pepsin" anchor="start" color="#b45309" />
            <Label x={285} y={222} text="Gastrin Hormone (Blood)" anchor="start" color="#047857" />
          </Frame>
        );
      case "liver":
        return (
          <Frame title="Hexagonal Hepatic Lobule & Portal Triad" subtitle="Dual Blood Supply" className={className}>
            <polygon points="240,55 320,100 320,190 240,235 160,190 160,100" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
            <circle cx="240" cy="145" r="14" fill="#3b82f6" />
            <line x1="168" y1="104" x2="228" y2="138" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="312" y1="104" x2="252" y2="138" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="240" y1="62" x2="240" y2="128" stroke="#10b981" strokeWidth="2.5" />
            <circle cx="160" cy="100" r="8" fill="#dc2626" />
            <circle cx="148" cy="112" r="7" fill="#2563eb" />
            <circle cx="162" cy="120" r="6" fill="#059669" />
            <Label x={240} y={175} text="Central Vein" anchor="middle" color="#1d4ed8" />
            <Label x={135} y={95} text="Portal Triad:" anchor="end" color="#1e293b" />
            <Label x={135} y={109} text="• Hepatic Artery (O₂)" anchor="end" color="#dc2626" />
            <Label x={135} y={122} text="• Portal Vein (Nutrients)" anchor="end" color="#2563eb" />
            <Label x={135} y={135} text="• Bile Duct (Out)" anchor="end" color="#059669" />
            <Label x={340} y={142} text="Hepatocytes + Kupffer Cells" anchor="start" color="#92400e" />
          </Frame>
        );
      case "gallbladder":
        return (
          <Frame title="Biliary Tree & Bile Release (CCK)" subtitle="Fat Emulsification" className={className}>
            <path d="M160,58 L205,110 M250,58 L205,110 L205,215" fill="none" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
            <path d="M205,130 L145,155" stroke="#059669" strokeWidth="6" />
            <ellipse cx="122" cy="175" rx="34" ry="22" transform="rotate(-25 122 175)" fill="#10b981" stroke="#065f46" strokeWidth="2" />
            <path d="M205,215 C235,215 265,190 295,210" fill="none" stroke="#f59e0b" strokeWidth="24" strokeLinecap="round" opacity="0.45" />
            <Label x={122} y={178} text="Gallbladder" anchor="middle" color="#ffffff" />
            <Label x={235} y={76} text="Left & Right Hepatic Ducts" anchor="start" color="#065f46" />
            <Label x={235} y={138} text="Cystic Duct (Bidirectional)" anchor="start" color="#047857" />
            <Label x={235} y={178} text="Common Bile Duct" anchor="start" color="#047857" />
            <Label x={325} y={214} text="Duodenum (Sphincter of Oddi)" anchor="start" color="#b45309" />
          </Frame>
        );
      case "pancreas":
        return (
          <Frame title="Islet of Langerhans (Endocrine)" subtitle="Glucose Homeostasis" className={className}>
            <circle cx="205" cy="145" r="76" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />
            <circle cx="185" cy="130" r="14" fill="#3b82f6" />
            <circle cx="220" cy="140" r="14" fill="#3b82f6" />
            <circle cx="195" cy="168" r="14" fill="#3b82f6" />
            <circle cx="165" cy="160" r="11" fill="#ef4444" />
            <circle cx="235" cy="175" r="11" fill="#ef4444" />
            <circle cx="230" cy="108" r="9" fill="#10b981" />
            <Label x={205} y={145} text="β" anchor="middle" color="#ffffff" />
            <Label x={305} y={108} text="Delta (δ) → Somatostatin" anchor="start" color="#059669" />
            <Label x={305} y={140} text="Beta (β, ~70%) → Insulin (↓ Glucose)" anchor="start" color="#2563eb" />
            <Label x={305} y={172} text="Alpha (α, ~20%) → Glucagon (↑ Glucose)" anchor="start" color="#dc2626" />
          </Frame>
        );
      case "intestines":
        return (
          <Frame title="Small Intestinal Villus & Lacteal" subtitle="~250 m² Absorption" className={className}>
            <path d="M120,235 L160,235 C175,110 215,75 240,75 C265,75 305,110 320,235 L360,235" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
            <path d="M240,230 L240,108" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
            <path d="M210,230 C210,130 225,115 240,115 C255,115 270,130 270,230" fill="none" stroke="#ef4444" strokeWidth="3" />
            <Label x={240} y={60} text="Microvilli Brush Border" anchor="middle" color="#c2410c" />
            <Label x={340} y={135} text="Blood Capillaries:" anchor="start" color="#dc2626" />
            <Label x={340} y={149} text="Sugars & Amino Acids" anchor="start" color="#b91c1c" />
            <Label x={340} y={185} text="Lacteal (Lymphatic):" anchor="start" color="#059669" />
            <Label x={340} y={199} text="Fats (Chylomicrons)" anchor="start" color="#047857" />
          </Frame>
        );
      case "urinary-bladder":
        return (
          <Frame title="Trigone & Dual Sphincter Control" subtitle="300–500 mL Capacity" className={className}>
            <path d="M150,70 C130,135 160,195 210,208 L210,242 M330,70 C350,135 320,195 270,208 L270,242" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <polygon points="185,145 295,145 240,200" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
            <rect x="218" y="202" width="44" height="12" rx="4" fill="#f59e0b" />
            <rect x="212" y="222" width="56" height="14" rx="4" fill="#10b981" />
            <Label x={240} y={168} text="Trigone" anchor="middle" color="#0c4a6e" />
            <Label x={115} y={120} text="Detrusor Muscle" anchor="end" color="#0369a1" />
            <Label x={290} y={211} text="Internal Sphincter (Involuntary)" anchor="start" color="#b45309" />
            <Label x={290} y={233} text="External Sphincter (Voluntary)" anchor="start" color="#047857" />
          </Frame>
        );
      case "spleen":
        return (
          <Frame title="Splenic Red Pulp vs. White Pulp" subtitle="Blood Filtration" className={className}>
            <rect x="65" y="75" width="160" height="150" rx="14" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
            <rect x="255" y="75" width="160" height="150" rx="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <Label x={145} y={102} text="Red Pulp (~75%)" anchor="middle" color="#be123c" />
            <Label x={145} y={132} text="• Clears aged RBCs (>120d)" anchor="middle" color="#881337" />
            <Label x={145} y={154} text="• Recycles Fe²⁺ & Bilirubin" anchor="middle" color="#881337" />
            <Label x={145} y={176} text="• Stores Platelets" anchor="middle" color="#881337" />
            <Label x={335} y={102} text="White Pulp (~25%)" anchor="middle" color="#4338ca" />
            <Label x={335} y={132} text="• PALS (T Lymphocytes)" anchor="middle" color="#312e81" />
            <Label x={335} y={154} text="• Follicles (B Cells)" anchor="middle" color="#312e81" />
            <Label x={335} y={176} text="• Antibody Synthesis" anchor="middle" color="#312e81" />
          </Frame>
        );
      case "thyroid":
        return (
          <Frame title="HPT Negative Feedback & Follicle" subtitle="T₃ / T₄ Regulation" className={className}>
            <rect x="70" y="65" width="140" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" />
            <rect x="70" y="125" width="140" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" />
            <rect x="70" y="185" width="140" height="36" rx="8" fill="#d1fae5" stroke="#059669" />
            <path d="M140,101 L140,125 M140,161 L140,185" stroke="#334155" strokeWidth="2" />
            <circle cx="345" cy="145" r="52" fill="#fef3c7" stroke="#d97706" strokeWidth="8" />
            <Label x={140} y={87} text="Hypothalamus (TRH)" anchor="middle" color="#5b21b6" />
            <Label x={140} y={147} text="Anterior Pituitary (TSH)" anchor="middle" color="#1d4ed8" />
            <Label x={140} y={207} text="Thyroid Gland (T₃ & T₄)" anchor="middle" color="#047857" />
            <Label x={345} y={145} text="Colloid" anchor="middle" color="#92400e" />
            <Label x={345} y={158} text="(Thyroglobulin)" anchor="middle" color="#b45309" />
            <Label x={345} y={218} text="Follicular & C Cells" anchor="middle" color="#334155" />
          </Frame>
        );
      case "adrenal-glands":
        return (
          <Frame title="Adrenal Zones (GFR Mnemonic)" subtitle="Cortex vs. Medulla" className={className}>
            <rect x="75" y="62" width="330" height="38" rx="8" fill="#fef3c7" stroke="#d97706" />
            <rect x="75" y="108" width="330" height="38" rx="8" fill="#dbeafe" stroke="#2563eb" />
            <rect x="75" y="154" width="330" height="38" rx="8" fill="#fce7f3" stroke="#db2777" />
            <rect x="75" y="200" width="330" height="38" rx="8" fill="#fee2e2" stroke="#dc2626" />
            <Label x={90} y={85} text="G — Zona Glomerulosa → Aldosterone (Salt / BP)" color="#92400e" />
            <Label x={90} y={131} text="F — Zona Fasciculata → Cortisol (Sugar / Stress)" color="#1e40af" />
            <Label x={90} y={177} text="R — Zona Reticularis → Androgens (DHEA / Sex)" color="#9d174d" />
            <Label x={90} y={223} text="Medulla (Chromaffin) → Epinephrine / Norepinephrine" color="#991b1b" />
          </Frame>
        );
      case "eyes":
        return (
          <Frame title="Myopia vs. Hyperopia & Photoreceptors" subtitle="Optical Correction" className={className}>
            <rect x="55" y="68" width="175" height="82" rx="12" fill="#e0f2fe" stroke="#0284c7" />
            <rect x="250" y="68" width="175" height="82" rx="12" fill="#fef3c7" stroke="#d97706" />
            <Label x={142} y={92} text="Myopia (Nearsighted)" anchor="middle" color="#0369a1" />
            <Label x={142} y={110} text="Focuses IN FRONT of retina" anchor="middle" color="#334155" />
            <Label x={142} y={128} text="Fix: Concave Lens" anchor="middle" color="#0284c7" />
            <Label x={337} y={92} text="Hyperopia (Farsighted)" anchor="middle" color="#b45309" />
            <Label x={337} y={110} text="Focuses BEHIND retina" anchor="middle" color="#334155" />
            <Label x={337} y={128} text="Fix: Convex Lens" anchor="middle" color="#d97706" />
            <rect x="55" y="168" width="370" height="64" rx="12" fill="#f1f5f9" stroke="#64748b" />
            <Label x={240} y={193} text="Rods (Rhodopsin, Dim Light) vs. Cones (RGB Photopsins, Color)" anchor="middle" color="#1e293b" />
            <Label x={240} y={213} text="Fovea Centralis = Cones only (Highest Visual Acuity)" anchor="middle" color="#4f46e5" />
          </Frame>
        );
      case "ears":
        return (
          <Frame title="Hearing (Cochlea) & Balance (Vestibule)" subtitle="CN VIII Pathway" className={className}>
            <rect x="55" y="75" width="170" height="150" rx="12" fill="#ede9fe" stroke="#7c3aed" />
            <rect x="255" y="75" width="170" height="150" rx="12" fill="#d1fae5" stroke="#059669" />
            <Label x={140} y={102} text="Audition (Hearing)" anchor="middle" color="#5b21b6" />
            <Label x={140} y={128} text="Eardrum → Malleus," anchor="middle" color="#334155" />
            <Label x={140} y={144} text="Incus, Stapes (20x)" anchor="middle" color="#334155" />
            <Label x={140} y={168} text="→ Cochlea Organ of Corti" anchor="middle" color="#6d28d9" />
            <Label x={140} y={188} text="(20 Hz – 20,000 Hz)" anchor="middle" color="#5b21b6" />
            <Label x={340} y={102} text="Equilibrium (Balance)" anchor="middle" color="#065f46" />
            <Label x={340} y={132} text="3 Semicircular Canals:" anchor="middle" color="#047857" />
            <Label x={340} y={148} text="Rotational (Dynamic)" anchor="middle" color="#334155" />
            <Label x={340} y={176} text="Utricle & Saccule:" anchor="middle" color="#047857" />
            <Label x={340} y={192} text="Gravity & Linear (Static)" anchor="middle" color="#334155" />
          </Frame>
        );
      case "skin":
        return (
          <Frame title="Five Epidermal Strata (Deep → Surface)" subtitle="28-Day Renewal" className={className}>
            <rect x="85" y="60" width="310" height="30" rx="6" fill="#fed7aa" stroke="#ea580c" />
            <rect x="85" y="96" width="310" height="28" rx="6" fill="#fde68a" stroke="#d97706" />
            <rect x="85" y="130" width="310" height="30" rx="6" fill="#fef3c7" stroke="#ca8a04" />
            <rect x="85" y="166" width="310" height="32" rx="6" fill="#fbcfe8" stroke="#db2777" />
            <rect x="85" y="204" width="310" height="34" rx="6" fill="#e0e7ff" stroke="#4f46e5" />
            <Label x={240} y={79} text="1. Stratum Corneum (Dead Keratinized Barrier)" anchor="middle" color="#9a3412" />
            <Label x={240} y={114} text="2. Stratum Lucidum (Thick Skin: Palms & Soles Only)" anchor="middle" color="#92400e" />
            <Label x={240} y={149} text="3. Stratum Granulosum (Waterproofing Lipids)" anchor="middle" color="#854d0e" />
            <Label x={240} y={186} text="4. Stratum Spinosum (Langerhans Immune Cells)" anchor="middle" color="#9d174d" />
            <Label x={240} y={225} text="5. Stratum Basale (Stem Cells, Melanocytes, Merkel)" anchor="middle" color="#3730a3" />
          </Frame>
        );
      case "skeleton":
        return (
          <Frame title="Compact Bone Osteon (Haversian System)" subtitle="206 Adult Bones" className={className}>
            <circle cx="170" cy="145" r="76" fill="url(#boneGrad)" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="170" cy="145" r="56" fill="none" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="170" cy="145" r="36" fill="none" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="170" cy="145" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <circle cx="166" cy="145" r="4" fill="#dc2626" />
            <circle cx="175" cy="145" r="4" fill="#2563eb" />
            <Label x={275} y={96} text="Haversian Canal (Vessels/Nerves)" anchor="start" color="#dc2626" />
            <Label x={275} y={124} text="Concentric Lamellae (Matrix)" anchor="start" color="#334155" />
            <Label x={275} y={152} text="Osteocytes in Lacunae" anchor="start" color="#4f46e5" />
            <Label x={275} y={180} text="Osteoblasts (Build) vs." anchor="start" color="#059669" />
            <Label x={275} y={194} text="Osteoclasts (Resorb Ca²⁺)" anchor="start" color="#d97706" />
          </Frame>
        );
      case "muscles":
        return (
          <Frame title="Sarcomere Sliding Filament Mechanism" subtitle="ATP + Ca²⁺ Driven" className={className}>
            <line x1="90" y1="75" x2="90" y2="215" stroke="#1e293b" strokeWidth="5" />
            <line x1="390" y1="75" x2="390" y2="215" stroke="#1e293b" strokeWidth="5" />
            <line x1="90" y1="115" x2="215" y2="115" stroke="#3b82f6" strokeWidth="5" />
            <line x1="265" y1="115" x2="390" y2="115" stroke="#3b82f6" strokeWidth="5" />
            <line x1="90" y1="175" x2="215" y2="175" stroke="#3b82f6" strokeWidth="5" />
            <line x1="265" y1="175" x2="390" y2="175" stroke="#3b82f6" strokeWidth="5" />
            <rect x="165" y="138" width="150" height="14" rx="7" fill="#dc2626" />
            <Label x={90} y={62} text="Z-Disc" anchor="middle" color="#1e293b" />
            <Label x={390} y={62} text="Z-Disc" anchor="middle" color="#1e293b" />
            <Label x={152} y={102} text="Actin (Thin)" anchor="middle" color="#2563eb" />
            <Label x={240} y={149} text="Myosin (Thick)" anchor="middle" color="#ffffff" />
            <Label x={240} y={235} text="Ca²⁺ binds Troponin → Myosin pulls Actin inward (A-band constant)" anchor="middle" color="#475569" />
          </Frame>
        );
      case "mouth-teeth-tongue":
        return (
          <Frame title="Tooth Cross-Section & Gustatory Buds" subtitle="Formula 2-1-2-3" className={className}>
            <path d="M95,115 C95,70 175,70 175,115 L168,215 L148,185 L122,185 L102,215 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M112,118 C112,92 158,92 158,118 L152,188 L135,165 L118,188 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <path d="M124,125 C124,108 146,108 146,125 L142,175 L135,155 L128,175 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="1.5" />
            <Label x={135} y={62} text="Enamel (Hardest)" anchor="middle" color="#334155" />
            <Label x={190} y={115} text="Dentin" anchor="start" color="#b45309" />
            <Label x={190} y={145} text="Pulp (Vessels/Nerve)" anchor="start" color="#e11d48" />
            <rect x="265" y="75" width="165" height="150" rx="12" fill="#fff1f2" stroke="#e11d48" />
            <Label x={347} y={102} text="5 Taste Modalities" anchor="middle" color="#be123c" />
            <Label x={347} y={128} text="Sweet · Salty · Sour" anchor="middle" color="#334155" />
            <Label x={347} y={146} text="Bitter · Umami" anchor="middle" color="#334155" />
            <Label x={347} y={176} text="Salivary Amylase:" anchor="middle" color="#0369a1" />
            <Label x={347} y={194} text="Starch → Maltose (pH 6.8)" anchor="middle" color="#0284c7" />
          </Frame>
        );
      case "nose":
        return (
          <Frame title="Olfactory Transduction & Cribriform Plate" subtitle="CN I Pathway" className={className}>
            <rect x="65" y="75" width="350" height="22" rx="4" fill="#e2e8f0" stroke="#64748b" />
            <ellipse cx="240" cy="52" rx="95" ry="16" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <line x1="185" y1="68" x2="185" y2="165" stroke="#eab308" strokeWidth="4" />
            <line x1="240" y1="68" x2="240" y2="165" stroke="#eab308" strokeWidth="4" />
            <line x1="295" y1="68" x2="295" y2="165" stroke="#eab308" strokeWidth="4" />
            <rect x="75" y="165" width="330" height="58" rx="10" fill="#ffe4e6" stroke="#f43f5e" />
            <Label x={240} y={56} text="Olfactory Bulb (Mitral Cells → CN I)" anchor="middle" color="#854d0e" />
            <Label x={240} y={90} text="Cribriform Plate of Ethmoid" anchor="middle" color="#334155" />
            <Label x={240} y={190} text="Bipolar Olfactory Neurons + Cilia in Mucus" anchor="middle" color="#9f1239" />
            <Label x={240} y={208} text="Bypasses Thalamus → Direct to Olfactory Cortex" anchor="middle" color="#be123c" />
          </Frame>
        );
      case "pituitary-gland":
        return (
          <Frame title="Anterior (6) vs. Posterior (2) Pituitary Hormones" subtitle="FLAT PiG + ADH/OT" className={className}>
            <rect x="55" y="65" width="180" height="170" rx="12" fill="#fee2e2" stroke="#dc2626" />
            <rect x="255" y="65" width="170" height="170" rx="12" fill="#ede9fe" stroke="#7c3aed" />
            <Label x={145} y={90} text="Anterior (Portal Blood)" anchor="middle" color="#991b1b" />
            <Label x={145} y={118} text="FSH & LH → Gonads" anchor="middle" color="#334155" />
            <Label x={145} y={140} text="ACTH → Adrenal Cortex" anchor="middle" color="#334155" />
            <Label x={145} y={162} text="TSH → Thyroid (T₃/T₄)" anchor="middle" color="#334155" />
            <Label x={145} y={184} text="Prolactin → Milk Synthesis" anchor="middle" color="#334155" />
            <Label x={145} y={206} text="GH → Bone & Tissue Growth" anchor="middle" color="#334155" />
            <Label x={340} y={90} text="Posterior (Axon Storage)" anchor="middle" color="#5b21b6" />
            <Label x={340} y={132} text="ADH (Vasopressin):" anchor="middle" color="#6d28d9" />
            <Label x={340} y={150} text="Kidney Water Conservation" anchor="middle" color="#334155" />
            <Label x={340} y={186} text="Oxytocin:" anchor="middle" color="#6d28d9" />
            <Label x={340} y={204} text="Labor & Milk Let-Down" anchor="middle" color="#334155" />
          </Frame>
        );
      case "lymphatic-system":
        return (
          <Frame title="Lymph Node Filtration & Thymus Education" subtitle="One-Way Drainage" className={className}>
            <ellipse cx="160" cy="145" rx="72" ry="56" fill="#d1fae5" stroke="#059669" strokeWidth="3" />
            <path d="M70,115 L98,125 M70,145 L88,145 M70,175 L98,165" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
            <path d="M232,145 L270,145" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
            <Label x={160} y={138} text="Cortex (B Cells)" anchor="middle" color="#065f46" />
            <Label x={160} y={156} text="Paracortex (T Cells)" anchor="middle" color="#047857" />
            <Label x={100} y={76} text="Afferent Vessels (In)" anchor="middle" color="#059669" />
            <Label x={252} y={128} text="Efferent (Out)" anchor="start" color="#065f46" />
            <rect x="285" y="165" width="145" height="65" rx="10" fill="#eef2ff" stroke="#4f46e5" />
            <Label x={357} y={190} text="Thymus (T Cells)" anchor="middle" color="#3730a3" />
            <Label x={357} y={208} text="Bone Marrow (B Cells)" anchor="middle" color="#4338ca" />
          </Frame>
        );
      case "male-reproductive-system":
        return (
          <Frame title="Spermatogenesis & HPG Axis" subtitle="Testis & Sperm" className={className}>
            <rect x="55" y="70" width="170" height="155" rx="12" fill="#e0f2fe" stroke="#0284c7" />
            <rect x="245" y="70" width="180" height="155" rx="12" fill="#fef3c7" stroke="#d97706" />
            <Label x={140} y={96} text="HPG Hormonal Control" anchor="middle" color="#0369a1" />
            <Label x={140} y={126} text="GnRH → LH & FSH" anchor="middle" color="#334155" />
            <Label x={140} y={152} text="LH → Leydig (Testosterone)" anchor="middle" color="#0284c7" />
            <Label x={140} y={176} text="FSH → Sertoli (Nurture)" anchor="middle" color="#0284c7" />
            <Label x={140} y={200} text="Inhibin → ↓ FSH Feedback" anchor="middle" color="#475569" />
            <Label x={335} y={96} text="Spermatozoon (23, n)" anchor="middle" color="#92400e" />
            <Label x={335} y={130} text="Head: Nucleus + Acrosome" anchor="middle" color="#334155" />
            <Label x={335} y={156} text="Midpiece: Mitochondria ATP" anchor="middle" color="#b45309" />
            <Label x={335} y={182} text="Tail: Flagellum Motility" anchor="middle" color="#334155" />
          </Frame>
        );
      case "female-reproductive-system":
      default:
        return (
          <Frame title="HPO Axis & 28-Day Menstrual Cycle" subtitle="Ovulation ~Day 14" className={className}>
            <rect x="55" y="70" width="170" height="44" rx="10" fill="#fce7f3" stroke="#db2777" />
            <rect x="255" y="70" width="170" height="44" rx="10" fill="#fef3c7" stroke="#d97706" />
            <Label x={140} y={89} text="Proliferative (Days 6–14)" anchor="middle" color="#9d174d" />
            <Label x={140} y={103} text="FSH → Estrogen (Rebuilds)" anchor="middle" color="#be185d" />
            <Label x={340} y={89} text="Secretory (Days 15–28)" anchor="middle" color="#92400e" />
            <Label x={340} y={103} text="Corpus Luteum → Progesterone" anchor="middle" color="#b45309" />
            <rect x="140" y="136" width="200" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" />
            <Label x={240} y={158} text="Day 14: LH Surge → Ovulation" anchor="middle" color="#5b21b6" />
            <rect x="55" y="192" width="370" height="42" rx="10" fill="#f1f5f9" stroke="#64748b" />
            <Label x={240} y={210} text="Fertilization (Ampulla) → Implantation (Endometrium) → hCG" anchor="middle" color="#1e293b" />
            <Label x={240} y={225} text="No Fertilization → ↓ Progesterone → Menses (Days 1–5)" anchor="middle" color="#475569" />
          </Frame>
        );
    }
  }

  // PRIMARY GROSS ANATOMY DIAGRAMS FOR THE 14 SVG-ILLUSTRATED ORGANS
  switch (organId) {
    case "stomach":
      return (
        <Frame title="Stomach Gross Anatomy & Regions" subtitle="Upper Left Abdomen" className={className}>
          <path d="M180,45 L180,82 C140,72 115,105 120,152 C126,205 175,232 235,222 C275,215 305,192 325,180 L355,198" fill="url(#roseGrad)" opacity="0.88" stroke="#9f1239" strokeWidth="3" strokeLinecap="round" />
          <path d="M155,120 Q175,140 165,165 M182,115 Q205,145 190,178 M212,135 Q235,160 222,190" fill="none" stroke="#881337" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <Label x={180} y={38} text="Esophagus & Cardia" anchor="middle" color="#334155" />
          <Label x={115} y={92} text="Fundus" anchor="end" color="#9f1239" />
          <Label x={200} y={160} text="Body (Rugae)" anchor="middle" color="#ffffff" />
          <Label x={305} y={165} text="Pylorus" anchor="start" color="#9f1239" />
          <Label x={362} y={205} text="Duodenum" anchor="start" color="#b45309" />
        </Frame>
      );
    case "liver":
      return (
        <Frame title="Liver Lobes & Portal Vessels" subtitle="Right Upper Quadrant" className={className}>
          <path d="M105,145 C105,82 195,55 315,75 C365,85 385,112 365,132 C320,148 255,168 180,205 C135,222 105,192 105,145 Z" fill="url(#liverGrad)" stroke="#451a03" strokeWidth="2.5" />
          <line x1="255" y1="68" x2="232" y2="180" stroke="#fef3c7" strokeWidth="3" />
          <ellipse cx="215" cy="198" rx="22" ry="12" fill="#10b981" stroke="#065f46" strokeWidth="2" />
          <Label x={175} y={135} text="Right Lobe" anchor="middle" color="#fef3c7" />
          <Label x={312} y={108} text="Left Lobe" anchor="middle" color="#fef3c7" />
          <Label x={275} y={175} text="Falciform Ligament" anchor="start" color="#7c2d12" />
          <Label x={215} y={228} text="Gallbladder (Inferior Fossa)" anchor="middle" color="#065f46" />
        </Frame>
      );
    case "gallbladder":
      return (
        <Frame title="Gallbladder & Biliary Release" subtitle="Stores 30–50 mL Bile" className={className}>
          <path d="M120,110 C120,65 260,55 320,90 C285,125 220,135 155,140 Z" fill="#9a3412" opacity="0.25" stroke="#7c2d12" strokeWidth="1.5" />
          <path d="M165,138 C135,148 118,175 135,196 C152,216 188,198 205,172 L245,148 L245,222" fill="url(#emeraldGrad)" stroke="#065f46" strokeWidth="2.5" />
          <Label x={158} y={176} text="Fundus" anchor="middle" color="#ffffff" />
          <Label x={258} y={145} text="Cystic Duct" anchor="start" color="#065f46" />
          <Label x={258} y={185} text="Common Bile Duct" anchor="start" color="#065f46" />
          <Label x={258} y={225} text="→ Duodenum (CCK Signal)" anchor="start" color="#b45309" />
        </Frame>
      );
    case "pancreas":
      return (
        <Frame title="Pancreas (Head, Body, Tail & Duct)" subtitle="Exocrine + Endocrine" className={className}>
          <path d="M130,110 C95,110 95,215 150,215" fill="none" stroke="#fdba74" strokeWidth="26" strokeLinecap="round" />
          <path d="M145,155 C145,120 185,115 225,122 L365,98 C382,95 385,128 362,138 L225,175 C185,195 145,195 145,155 Z" fill="url(#amberGrad)" stroke="#92400e" strokeWidth="2.5" />
          <path d="M360,118 L175,158 L145,168" fill="none" stroke="#fef3c7" strokeWidth="4" strokeLinecap="round" />
          <Label x={180} y={156} text="Head" anchor="middle" color="#78350f" />
          <Label x={265} y={142} text="Body" anchor="middle" color="#78350f" />
          <Label x={352} y={116} text="Tail" anchor="middle" color="#78350f" />
          <Label x={90} y={165} text="Duodenum" anchor="end" color="#c2410c" />
          <Label x={275} y={195} text="Main Pancreatic Duct" anchor="middle" color="#b45309" />
        </Frame>
      );
    case "intestines":
      return (
        <Frame title="Small & Large Intestines Architecture" subtitle="~7.5 m GI Tract" className={className}>
          <path d="M135,218 L135,92 C135,72 345,72 345,92 L345,198 C345,218 285,218 275,235 L275,252" fill="none" stroke="#fb923c" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M175,120 C210,110 295,115 305,135 C315,155 170,155 175,175 C180,195 305,185 305,205 C305,220 205,215 180,210" fill="none" stroke="#fda4af" strokeWidth="14" strokeLinecap="round" />
          <Label x={240} y={62} text="Transverse Colon" anchor="middle" color="#9a3412" />
          <Label x={108} y={155} text="Ascending" anchor="end" color="#c2410c" />
          <Label x={372} y={155} text="Descending" anchor="start" color="#c2410c" />
          <Label x={240} y={168} text="Small Intestine (Jejunum/Ileum)" anchor="middle" color="#881337" />
          <Label x={135} y={248} text="Cecum & Appendix" anchor="middle" color="#9a3412" />
          <Label x={305} y={252} text="Rectum" anchor="start" color="#9a3412" />
        </Frame>
      );
    case "urinary-bladder":
      return (
        <Frame title="Urinary Bladder & Ureters" subtitle="Pelvic Reservoir" className={className}>
          <path d="M165,55 L185,125 M315,55 L295,125" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          <path d="M170,115 C145,155 165,205 220,215 L220,248 L260,248 L260,215 C315,205 335,155 310,115 C280,92 200,92 170,115 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" />
          <polygon points="195,150 285,150 240,202" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.5" />
          <Label x={155} y={55} text="Left Ureter" anchor="end" color="#0369a1" />
          <Label x={325} y={55} text="Right Ureter" anchor="start" color="#0369a1" />
          <Label x={240} y={172} text="Trigone" anchor="middle" color="#0c4a6e" />
          <Label x={345} y={162} text="Detrusor Wall" anchor="start" color="#0369a1" />
          <Label x={275} y={240} text="Urethra & Sphincters" anchor="start" color="#0c4a6e" />
        </Frame>
      );
    case "spleen":
      return (
        <Frame title="Spleen (Lymphoid Blood Filter)" subtitle="Left Upper Quadrant" className={className}>
          <path d="M165,78 C120,98 115,175 165,212 C215,245 290,215 295,155 C300,98 225,52 165,78 Z" fill="#9f1239" stroke="#4c0519" strokeWidth="2.5" />
          <path d="M292,145 L350,130" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <path d="M292,165 L350,175" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
          <circle cx="195" cy="130" r="14" fill="#e0e7ff" opacity="0.8" />
          <circle cx="225" cy="170" r="12" fill="#e0e7ff" opacity="0.8" />
          <Label x={200} y={134} text="White" anchor="middle" color="#312e81" />
          <Label x={175} y={182} text="Red Pulp" anchor="middle" color="#ffe4e6" />
          <Label x={358} y={133} text="Splenic Artery" anchor="start" color="#dc2626" />
          <Label x={358} y={178} text="Splenic Vein" anchor="start" color="#2563eb" />
        </Frame>
      );
    case "thyroid":
      return (
        <Frame title="Thyroid & Parathyroid Glands" subtitle="Anterior Neck (C5–T1)" className={className}>
          <rect x="220" y="50" width="40" height="190" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <path d="M210,120 C165,92 148,140 162,185 C175,218 212,202 220,170 L260,170 C268,202 305,218 318,185 C332,140 315,92 270,120 Z" fill="url(#roseGrad)" stroke="#be123c" strokeWidth="2.5" />
          <circle cx="180" cy="135" r="5" fill="#facc15" stroke="#854d0e" />
          <circle cx="180" cy="175" r="5" fill="#facc15" stroke="#854d0e" />
          <circle cx="300" cy="135" r="5" fill="#facc15" stroke="#854d0e" />
          <circle cx="300" cy="175" r="5" fill="#facc15" stroke="#854d0e" />
          <Label x={240} y={44} text="Trachea" anchor="middle" color="#475569" />
          <Label x={142} y={155} text="Right Lobe" anchor="end" color="#be123c" />
          <Label x={338} y={155} text="Left Lobe" anchor="start" color="#be123c" />
          <Label x={240} y={162} text="Isthmus" anchor="middle" color="#ffffff" />
          <Label x={338} y={180} text="Parathyroids (4)" anchor="start" color="#a16207" />
        </Frame>
      );
    case "adrenal-glands":
      return (
        <Frame title="Adrenal (Suprarenal) Glands" subtitle="Atop Kidneys (T12)" className={className}>
          <ellipse cx="240" cy="195" rx="68" ry="44" fill="#b91c1c" opacity="0.25" stroke="#991b1b" strokeWidth="2" />
          <path d="M175,148 L240,68 L305,148 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M208,136 L240,95 L272,136 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <Label x={240} y={128} text="Medulla" anchor="middle" color="#ffffff" />
          <Label x={315} y={115} text="Outer Cortex (Steroids)" anchor="start" color="#b45309" />
          <Label x={315} y={136} text="Inner Medulla (Adrenaline)" anchor="start" color="#dc2626" />
          <Label x={240} y={200} text="Superior Pole of Kidney" anchor="middle" color="#7f1d1d" />
        </Frame>
      );
    case "eyes":
      return (
        <Frame title="Human Eye Sagittal Cross-Section" subtitle="Optical & Neural" className={className}>
          <circle cx="235" cy="145" r="82" fill="#ffffff" stroke="#334155" strokeWidth="3" />
          <circle cx="235" cy="145" r="74" fill="none" stroke="#f59e0b" strokeWidth="4" />
          <path d="M153,120 C138,135 138,155 153,170" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
          <ellipse cx="182" cy="145" rx="11" ry="26" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
          <line x1="164" y1="108" x2="164" y2="128" stroke="#4f46e5" strokeWidth="5" />
          <line x1="164" y1="162" x2="164" y2="182" stroke="#4f46e5" strokeWidth="5" />
          <path d="M312,136 L368,142 M312,154 L368,158" stroke="#f59e0b" strokeWidth="8" />
          <Label x={125} y={145} text="Cornea" anchor="end" color="#0369a1" />
          <Label x={152} y={98} text="Iris / Pupil" anchor="end" color="#4338ca" />
          <Label x={182} y={188} text="Lens" anchor="middle" color="#0369a1" />
          <Label x={265} y={145} text="Vitreous Humor" anchor="middle" color="#475569" />
          <Label x={326} y={108} text="Retina" anchor="start" color="#b45309" />
          <Label x={374} y={154} text="Optic Nerve (CN II)" anchor="start" color="#b45309" />
        </Frame>
      );
    case "ears":
      return (
        <Frame title="Outer, Middle & Inner Ear Anatomy" subtitle="Hearing & Balance" className={className}>
          <path d="M85,95 C65,115 65,185 95,195 C110,195 112,165 102,155 L175,155" fill="none" stroke="#ea580c" strokeWidth="14" strokeLinecap="round" />
          <ellipse cx="182" cy="155" rx="5" ry="26" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
          <path d="M187,145 L212,135 L235,152" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <path d="M275,145 C275,115 315,115 315,145 C315,168 282,168 282,148 C282,136 298,136 298,146" fill="none" stroke="#7c3aed" strokeWidth="7" strokeLinecap="round" />
          <path d="M250,125 C240,95 275,85 272,118" fill="none" stroke="#059669" strokeWidth="5" />
          <path d="M195,175 L235,228" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <Label x={105} y={76} text="Pinna & Canal" anchor="middle" color="#c2410c" />
          <Label x={182} y={118} text="Eardrum" anchor="middle" color="#be185d" />
          <Label x={215} y={108} text="Ossicles" anchor="middle" color="#334155" />
          <Label x={335} y={148} text="Cochlea (Hearing)" anchor="start" color="#6d28d9" />
          <Label x={335} y={110} text="Semicircular Canals" anchor="start" color="#047857" />
          <Label x={245} y={232} text="Eustachian Tube" anchor="start" color="#475569" />
        </Frame>
      );
    case "skin":
      return (
        <Frame title="Skin Layers (Epidermis, Dermis, Hypodermis)" subtitle="Integumentary Barrier" className={className}>
          <rect x="85" y="65" width="310" height="36" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          <rect x="85" y="101" width="310" height="72" fill="#fecdd3" stroke="#e11d48" strokeWidth="2" />
          <rect x="85" y="173" width="310" height="54" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <path d="M165,42 L165,165" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <path d="M285,68 L285,152 C285,168 305,168 305,152" fill="none" stroke="#0284c7" strokeWidth="4" />
          <Label x={240} y={87} text="Epidermis (Keratin & Melanin)" anchor="middle" color="#9a3412" />
          <Label x={240} y={138} text="Dermis (Collagen, Vessels, Receptors)" anchor="middle" color="#9f1239" />
          <Label x={240} y={204} text="Hypodermis (Adipose Fat Insulation)" anchor="middle" color="#854d0e" />
          <Label x={165} y={35} text="Hair Shaft" anchor="middle" color="#1e293b" />
          <Label x={315} y={158} text="Sweat Gland" anchor="start" color="#0369a1" />
        </Frame>
      );
    case "skeleton":
      return (
        <Frame title="Long Bone Anatomy & Marrow" subtitle="Axial & Appendicular" className={className}>
          <path d="M120,118 C100,102 82,122 98,142 C82,162 100,182 120,166 L360,166 C380,182 398,162 382,142 C398,122 380,102 360,118 Z" fill="url(#boneGrad)" stroke="#64748b" strokeWidth="2.5" />
          <rect x="160" y="132" width="160" height="20" rx="6" fill="#fef08a" stroke="#ca8a04" />
          <circle cx="115" cy="142" r="14" fill="#fca5a5" opacity="0.7" />
          <Label x={115} y={88} text="Epiphysis (Spongy + Red Marrow)" anchor="middle" color="#dc2626" />
          <Label x={240} y={108} text="Diaphysis (Compact Bone Shaft)" anchor="middle" color="#334155" />
          <Label x={240} y={146} text="Yellow Marrow Cavity" anchor="middle" color="#854d0e" />
          <Label x={368} y={88} text="Articular Cartilage" anchor="middle" color="#0284c7" />
        </Frame>
      );
    case "mouth-teeth-tongue":
      return (
        <Frame title="Oral Cavity, Tongue & Salivary Glands" subtitle="Mastication & Taste" className={className}>
          <path d="M130,80 C180,55 300,55 350,80 L340,120 L140,120 Z" fill="#fecdd3" stroke="#e11d48" strokeWidth="2" />
          <ellipse cx="240" cy="170" rx="75" ry="38" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
          <ellipse cx="110" cy="145" rx="28" ry="20" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <ellipse cx="200" cy="228" rx="26" ry="12" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <Label x={240} y={96} text="Hard & Soft Palate + 32 Teeth" anchor="middle" color="#881337" />
          <Label x={240} y={174} text="Tongue (Papillae)" anchor="middle" color="#ffffff" />
          <Label x={110} y={180} text="Parotid Gland" anchor="middle" color="#b45309" />
          <Label x={285} y={232} text="Submandibular & Sublingual" anchor="start" color="#b45309" />
        </Frame>
      );
    case "nose":
      return (
        <Frame title="Nasal Cavity, Conchae & Sinuses" subtitle="Airway & Smell" className={className}>
          <path d="M125,185 L175,85 L315,85 L335,195 L125,195 Z" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
          <path d="M195,112 C230,108 265,115 280,125 M190,140 C230,136 270,142 290,152 M185,168 C230,165 275,170 295,178" fill="none" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="220" cy="68" rx="35" ry="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <Label x={220} y={48} text="Frontal Sinus" anchor="middle" color="#0369a1" />
          <Label x={345} y={120} text="Superior, Middle & Inferior" anchor="start" color="#9f1239" />
          <Label x={345} y={136} text="Nasal Conchae (Turbinates)" anchor="start" color="#be123c" />
          <Label x={345} y={182} text="→ Nasopharynx" anchor="start" color="#475569" />
        </Frame>
      );
    case "pituitary-gland":
      return (
        <Frame title="Hypothalamus & Pituitary Lobes" subtitle="Sella Turcica" className={className}>
          <ellipse cx="240" cy="72" rx="68" ry="24" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2" />
          <line x1="240" y1="96" x2="240" y2="140" stroke="#7c3aed" strokeWidth="10" />
          <circle cx="212" cy="172" r="36" fill="#fecaca" stroke="#dc2626" strokeWidth="2.5" />
          <circle cx="268" cy="172" r="28" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
          <Label x={240} y={76} text="Hypothalamus" anchor="middle" color="#4c1d95" />
          <Label x={295} y={122} text="Infundibulum" anchor="start" color="#6d28d9" />
          <Label x={165} y={224} text="Anterior (Adenohypophysis)" anchor="middle" color="#b91c1c" />
          <Label x={315} y={224} text="Posterior (Neurohypophysis)" anchor="middle" color="#5b21b6" />
        </Frame>
      );
    case "lymphatic-system":
      return (
        <Frame title="Lymphatic Vessels, Nodes & Thymus" subtitle="Systemic Immunity" className={className}>
          <path d="M240,65 L240,225 M165,115 L240,130 L315,115 M175,185 L240,165 L305,185" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="240" cy="108" rx="28" ry="18" fill="#c7d2fe" stroke="#4f46e5" strokeWidth="2" />
          <circle cx="165" cy="115" r="10" fill="#6ee7b7" stroke="#047857" strokeWidth="2" />
          <circle cx="315" cy="115" r="10" fill="#6ee7b7" stroke="#047857" strokeWidth="2" />
          <circle cx="175" cy="185" r="10" fill="#6ee7b7" stroke="#047857" strokeWidth="2" />
          <circle cx="305" cy="185" r="10" fill="#6ee7b7" stroke="#047857" strokeWidth="2" />
          <Label x={240} y={112} text="Thymus" anchor="middle" color="#312e81" />
          <Label x={135} y={118} text="Axillary Nodes" anchor="end" color="#047857" />
          <Label x={345} y={118} text="Thoracic Duct" anchor="start" color="#047857" />
          <Label x={335} y={188} text="Inguinal Nodes" anchor="start" color="#047857" />
        </Frame>
      );
    case "male-reproductive-system":
      return (
        <Frame title="Male Reproductive Anatomy" subtitle="Testes, Ducts & Glands" className={className}>
          <circle cx="235" cy="95" r="30" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          <ellipse cx="235" cy="142" rx="24" ry="16" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <ellipse cx="175" cy="208" rx="22" ry="28" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
          <path d="M175,180 C165,120 205,70 275,90 L235,142 L235,215" fill="none" stroke="#0369a1" strokeWidth="4" />
          <Label x={235} y={98} text="Bladder" anchor="middle" color="#9a3412" />
          <Label x={285} y={145} text="Prostate Gland" anchor="start" color="#b45309" />
          <Label x={295} y={92} text="Seminal Vesicle" anchor="start" color="#0369a1" />
          <Label x={138} y={210} text="Testis & Epididymis" anchor="end" color="#0369a1" />
          <Label x={265} y={215} text="Urethra" anchor="start" color="#0369a1" />
        </Frame>
      );
    case "muscles":
    default:
      return (
        <Frame title="Three Human Muscle Tissue Types" subtitle=">600 Skeletal Muscles" className={className}>
          <rect x="55" y="65" width="370" height="50" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
          <rect x="55" y="126" width="370" height="50" rx="10" fill="#fce7f3" stroke="#db2777" strokeWidth="2" />
          <rect x="55" y="187" width="370" height="50" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <Label x={75} y={88} text="1. Skeletal Muscle — Voluntary, Striated, Multinucleate" color="#991b1b" />
          <Label x={75} y={104} text="Attached to bones via tendons (locomotion, posture, heat)" color="#b91c1c" />
          <Label x={75} y={149} text="2. Cardiac Muscle — Involuntary, Striated, Branched" color="#9d174d" />
          <Label x={75} y={165} text="Heart myocardium with intercalated discs & gap junctions" color="#be185d" />
          <Label x={75} y={210} text="3. Smooth Muscle — Involuntary, Non-striated, Spindle" color="#92400e" />
          <Label x={75} y={226} text="Walls of gut, blood vessels, airways, bladder, and uterus" color="#b45309" />
        </Frame>
      );
  }
};
