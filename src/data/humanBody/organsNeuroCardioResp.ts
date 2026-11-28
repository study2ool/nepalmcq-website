import type { HumanBodyPart } from "./types";
import { HUMAN_BODY_IMAGES } from "../../assets/assetPaths";

export const NEURO_CARDIO_RESP_PARTS: HumanBodyPart[] = [
  {
    id: "brain",
    name: "Brain",
    system: "Nervous",
    subtitle: "Command center of the central nervous system",
    image: HUMAN_BODY_IMAGES.brain,
    whatIsIt:
      "The brain is a soft, folded mass of central nervous tissue composed of ~86 billion neurons and ~85 billion supporting neuroglial cells. Organized into outer gray matter (cerebral cortex and deep basal nuclei) and inner myelinated white matter tracts, it serves as the master integrator of thought, sensation, movement, and homeostasis.",
    location:
      "Housed inside the rigid cranial cavity of the skull; suspended in ~150 mL of buoyant cerebrospinal fluid (CSF) and wrapped by three protective meninges (dura mater, arachnoid mater, and pia mater).",
    purpose:
      "To perceive internal and external environments, maintain life-sustaining autonomic functions (breathing, heart rate, temperature, blood pressure), coordinate skilled movement, and generate memory, language, emotion, and consciousness.",
    keyMetrics: [
      { label: "Adult Weight", value: "~1.3–1.4 kg (~2% body wt)" },
      { label: "Neurons", value: "~86 billion (~100T+ synapses)" },
      { label: "Oxygen & Glucose Share", value: "~20% of total body O₂" },
      { label: "Cerebral Blood Flow", value: "~750 mL/min (~15% CO)" },
      { label: "CSF Total / Daily Rate", value: "~150 mL / ~500 mL per day" },
      { label: "Cranial Nerves", value: "12 pairs (CN I – CN XII)" },
    ],
    howItWorks: [
      "Sensory Reception & Relay: Peripheral receptors convert touch, light, sound, and visceral state into action potentials that ascend via cranial nerves or spinal tracts to the brainstem and thalamus.",
      "Thalamic Filtering: The thalamus filters and routes almost all sensory inputs (except smell) to specific primary sensory areas of the cerebral cortex.",
      "Cortical & Limbic Integration: Association cortices combine incoming perception with memories stored via the hippocampus and emotional salience from the amygdala.",
      "Motor Planning & Refinement: The primary motor cortex initiates voluntary commands via corticospinal tracts, while the basal ganglia suppress unwanted motion and the cerebellum fine-tunes balance, timing, and accuracy.",
      "Autonomic & Neuroendocrine Control: The hypothalamus and brainstem chemoreceptors monitor blood osmolarity, temperature, pH, and CO₂ to automatically adjust breathing, heart rate, thirst, and pituitary hormone release.",
      "Sleep & Glymphatic Clearance: Slow-wave sleep expands interstitial space around astrocytes, flushing metabolic waste (such as beta-amyloid) via CSF–glymphatic exchange.",
    ],
    types: [
      {
        name: "Forebrain (Prosencephalon)",
        description:
          "Telencephalon (cerebral hemispheres, basal ganglia, hippocampus, amygdala) + Diencephalon (thalamus, hypothalamus, epithalamus/pineal gland) governing cognition, relay, and homeostasis.",
      },
      {
        name: "Midbrain (Mesencephalon)",
        description:
          "Uppermost brainstem housing cerebral peduncles, superior/inferior colliculi (visual and auditory reflex centers), red nucleus, and dopamine-producing substantia nigra.",
      },
      {
        name: "Hindbrain (Rhombencephalon)",
        description:
          "Metencephalon (cerebellum + pons) and Myelencephalon (medulla oblongata) controlling balance, posture, breathing rhythm, heart rate, blood pressure, and swallowing.",
      },
      {
        name: "Gray Matter vs. White Matter",
        description:
          "Gray matter (outer cortex & deep nuclei) contains neuronal cell bodies, dendrites, and synapses; white matter forms association (same hemisphere), commissural (corpus callosum), and projection tracts.",
      },
      {
        name: "Neurons & Neuroglia (5 Cell Classes)",
        description:
          "Neurons conduct impulses; Astrocytes maintain the blood–brain barrier and ion balance; Oligodendrocytes form CNS myelin; Microglia act as brain macrophages; Ependymal cells produce CSF.",
      },
    ],
    overview:
      "Located inside the cranial cavity and protected by the skull, meninges, and cerebrospinal fluid (CSF), the brain is the control center of the human body. It integrates sensory input, directs voluntary and involuntary actions, and governs cognition, memory, language, and homeostasis.",
    keyFunctions: [
      "Processes special and general sensory modalities (vision, hearing, touch, pain, proprioception, taste, smell).",
      "Plans, initiates, and coordinates voluntary movement, posture, and fine motor dexterity.",
      "Regulates vital autonomic centers for respiration, heart rate, vasomotor tone, and vomiting/swallowing reflexes.",
      "Drives higher executive cognition: working memory, reasoning, abstract thought, and Broca/Wernicke language networks.",
      "Links neural activity to hormonal output via the hypothalamic–pituitary axis and pineal circadian melatonin cycle.",
      "Maintains behavioral drives, emotional memory, and sleep–wake arousal via the limbic system and reticular activating system (RAS).",
    ],
    parts: [
      {
        name: "Cerebrum (Frontal, Parietal, Temporal, Occipital Lobes)",
        location: "Largest superior region; hemispheres joined by corpus callosum",
        function:
          "Frontal lobe: executive function, primary motor cortex, speech production (Broca's area). Parietal lobe: primary somatosensory cortex & spatial orientation. Temporal lobe: hearing, memory, language comprehension (Wernicke's area). Occipital lobe: visual processing.",
        clinicalNote:
          "Stroke in Broca's area causes expressive (non-fluent) aphasia; Wernicke's lesion causes fluent, meaningless speech.",
      },
      {
        name: "Basal Ganglia (Caudate, Putamen, Globus Pallidus, Substantia Nigra)",
        location: "Deep subcortical nuclei within cerebral white matter",
        function:
          "Facilitates smooth initiation of purposeful movement and inhibits unwanted involuntary tremors or rigidity.",
        clinicalNote:
          "Loss of dopaminergic neurons in the substantia nigra pars compacta causes Parkinson's disease.",
      },
      {
        name: "Cerebellum",
        location: "Posterior cranial fossa beneath the tentorium cerebelli",
        function:
          "Compares intended motor plans with proprioceptive feedback to coordinate balance, posture, eye tracking, and motor learning.",
        clinicalNote:
          "Ipsilateral cerebellar damage causes ataxia, intention tremor, dysmetria, and slurred scanning speech.",
      },
      {
        name: "Brainstem (Midbrain, Pons & Medulla Oblongata)",
        location: "Anterior to cerebellum, continuous with spinal cord at foramen magnum",
        function:
          "Houses cranial nerve nuclei (CN III–XII), reticular activating system (arousal/consciousness), pneumotaxic/apneustic respiratory centers (pons), and cardiovascular/respiratory rhythm centers (medulla).",
        clinicalNote:
          "Medullary compression (tonsillar herniation) causes rapid respiratory and cardiac arrest.",
      },
      {
        name: "Diencephalon (Thalamus, Hypothalamus & Pineal Gland)",
        location: "Central core surrounding the third ventricle",
        function:
          "Thalamus gates and relays sensory/motor signals to cortex; hypothalamus governs body temperature, hunger, thirst, autonomic tone, and pituitary hormones; pineal gland secretes melatonin for sleep–wake cycles.",
      },
      {
        name: "Limbic System (Hippocampus, Amygdala, Cingulate Gyrus)",
        location: "Ring of structures bordering medial temporal lobe & diencephalon",
        function:
          "Hippocampus converts short-term declarative memory into long-term storage; amygdala mediates fear conditioning, emotional memory, and aggression.",
        clinicalNote:
          "Bilateral hippocampal loss causes severe anterograde amnesia (inability to form new memories).",
      },
      {
        name: "Ventricular System, Meninges & CSF",
        location: "4 interconnected ventricles (choroid plexus) + Dura, Arachnoid, Pia mater",
        function:
          "Choroid plexus filters plasma to form ~500 mL/day CSF, circulating through ventricles into the subarachnoid space and draining via arachnoid villi into dural venous sinuses.",
        clinicalNote:
          "Blocked CSF drainage causes hydrocephalus; inflammation of meninges causes meningitis.",
      },
      {
        name: "Blood–Brain Barrier (BBB) & Circle of Willis",
        location: "Cerebral capillary tight junctions + arterial ring at brain base",
        function:
          "Astrocytic foot processes and endothelial tight junctions exclude toxins and bacteria while Circle of Willis anastomoses internal carotid and vertebrobasilar arteries for collateral flow.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Paired Internal Carotid Arteries (anterior & middle cerebral arteries) and paired Vertebral → Basilar Arteries (posterior cerebral arteries), interconnected via the Circle of Willis.",
      venousDrainage:
        "Superficial and deep cerebral veins empty into valveless Dural Venous Sinuses (superior sagittal, transverse, sigmoid) → Internal Jugular Veins.",
      nerveSupply:
        "Brain parenchyma itself lacks pain nociceptors; meninges and major cerebral blood vessels are richly innervated by Trigeminal (CN V), Vagus (CN X), and upper cervical sensory fibers.",
    },
    embryologyAndHistology:
      "Derived from the neural tube (surface neuroectoderm): Prosencephalon forms telencephalon & diencephalon; Mesencephalon forms midbrain; Rhombencephalon forms pons, cerebellum, & medulla. Histologically exhibits a 6-layered neocortex (isocortex) with pyramidal Betz cells and granular layers.",
    clinicalConditions: [
      "Ischemic / Hemorrhagic Stroke: Interrupted cerebral perfusion causing sudden contralateral hemiparesis, facial droop, or aphasia.",
      "Meningitis & Encephalitis: Infection of meninges or brain parenchyma presenting with fever, nuchal rigidity, photophobia, and altered consciousness.",
      "Epilepsy: Recurrent unprovoked seizures triggered by paroxysmal hypersynchronous cortical discharges.",
      "Parkinson's & Alzheimer's Disease: Degeneration of nigrostriatal dopamine neurons (resting tremor, bradykinesia) vs. hippocampal beta-amyloid plaques & tau tangles (progressive memory loss).",
      "Hydrocephalus & Raised Intracranial Pressure: Impaired CSF absorption or mass lesion compressing brain tissue (Cushing's triad: hypertension, bradycardia, irregular breathing).",
    ],
    quickFacts: [
      "Consumes ~20% of body oxygen and ~120 g of glucose daily despite weighing only ~1.4 kg (~2% of body weight).",
      "Broca's area (left inferior frontal gyrus) controls speech output; Wernicke's area (left superior temporal gyrus) controls language comprehension.",
      "Corpus callosum (~200–250 million axons) is the largest white-matter commissure linking the left and right hemispheres.",
      "Dural folds include the falx cerebri (between hemispheres) and tentorium cerebelli (between occipital lobes and cerebellum).",
      "Brain ischemia for just 4–6 minutes without oxygen causes irreversible neuronal necrosis.",
    ],
  },
  {
    id: "spinal-cord",
    name: "Spinal Cord",
    system: "Nervous",
    subtitle: "Primary neural highway between brain and body",
    image: HUMAN_BODY_IMAGES.spinalCord,
    whatIsIt:
      "A cylindrical, segmented cable of central nervous tissue (~42–45 cm long, ~1–1.5 cm wide) enclosed by spinal meninges and CSF. Unlike the cerebrum, its butterfly-shaped gray matter lies centrally while myelinated white matter tracts surround it.",
    location:
      "Extends continuously from the medulla oblongata at the foramen magnum down the vertebral canal, tapering at the L1–L2 vertebral level in adults as the conus medullaris.",
    purpose:
      "To act as the two-way communication highway linking the brain with peripheral nerves and to execute split-second protective spinal reflexes without waiting for cortical deliberation.",
    keyMetrics: [
      { label: "Adult Length / Weight", value: "~42–45 cm / ~30–35 g" },
      { label: "Termination Level", value: "L1–L2 vertebra (infants: L3)" },
      { label: "Spinal Nerve Pairs", value: "31 pairs (8C, 12T, 5L, 5S, 1Co)" },
      { label: "Sympathetic Outflow", value: "T1–L2 lateral horn (thoracolumbar)" },
      { label: "Parasympathetic Outflow", value: "S2–S4 gray matter (sacral)" },
      { label: "Lumbar Puncture Site", value: "L3–L4 or L4–L5 interspace" },
    ],
    howItWorks: [
      "Sensory Entry: Afferent neurons enter the posterior spinal cord via dorsal roots, with unipolar cell bodies clustered in dorsal root ganglia.",
      "Ascending Pathways: Pain and temperature cross early and ascend via the spinothalamic tract, whereas fine touch, vibration, and proprioception ascend ipsilaterally in dorsal columns before crossing in the medulla.",
      "Descending Motor Control: Upper motor neurons from the primary motor cortex cross at the medullary pyramids (~85%) and descend in lateral corticospinal tracts to synapse on ventral horn lower motor neurons.",
      "Autonomic Integration: Lateral horn neurons at T1–L2 drive sympathetic responses (heart rate, vasoconstriction), while S2–S4 sacral parasympathetic nuclei regulate bladder, bowel, and erection.",
      "Reflex Arc Execution: Sensory signals synapse directly onto alpha motor neurons (monosynaptic patellar stretch reflex) or via interneurons (polysynaptic flexor withdrawal reflex) for protective millisecond responses.",
    ],
    types: [
      {
        name: "Cervical Segments (C1–C8)",
        description:
          "8 pairs supplying the neck, diaphragm (phrenic nerve C3–C5), shoulders, and upper limbs via the brachial plexus (cervical enlargement C4–T1).",
      },
      {
        name: "Thoracic Segments (T1–T12)",
        description:
          "12 pairs supplying intercostal muscles and abdominal wall, plus housing sympathetic preganglionic cell bodies in the T1–L2 lateral horn.",
      },
      {
        name: "Lumbar Segments (L1–L5)",
        description:
          "5 pairs forming the lumbar plexus (femoral & obturator nerves) for hip flexion, knee extension, and thigh sensation (lumbar enlargement L1–S3).",
      },
      {
        name: "Sacral & Coccygeal Segments (S1–S5, Co1)",
        description:
          "6 pairs forming the sacral plexus (sciatic nerve) plus S2–S4 parasympathetic fibers innervating pelvic floor, bladder, rectum, and genitalia.",
      },
      {
        name: "Major Ascending vs. Descending Tracts",
        description:
          "Ascending: Dorsal columns (touch/proprioception) & Spinothalamic (pain/temp). Descending: Corticospinal (voluntary skill) & Rubrospinal/Vestibulospinal (posture & tone).",
      },
    ],
    overview:
      "Extending from the foramen magnum to L1–L2 inside the vertebral canal, the spinal cord relays ascending sensory and descending motor impulses via 31 pairs of mixed spinal nerves while executing rapid involuntary spinal reflexes.",
    keyFunctions: [
      "Conducts ascending somatosensory tracts from trunk and limbs to the thalamus and cortex.",
      "Transmits descending motor commands from cortical and brainstem centers to skeletal muscles.",
      "Executes rapid involuntary stretch, Golgi tendon, and withdrawal reflexes.",
      "Generates rhythmic central pattern generator (CPG) stepping circuits for locomotion.",
      "Provides thoracolumbar sympathetic (T1–L2) and sacral parasympathetic (S2–S4) autonomic outflow.",
    ],
    parts: [
      {
        name: "Central Gray Matter (Dorsal, Ventral & Lateral Horns)",
        location: "Butterfly-shaped core surrounding the CSF-filled central canal",
        function:
          "Dorsal horn processes incoming somatic/visceral sensation; ventral horn houses alpha/gamma lower motor neurons; lateral horn (T1–L2) houses sympathetic preganglionic somas.",
        clinicalNote:
          "Poliovirus destroys ventral horn motor neurons, causing flaccid lower motor neuron paralysis.",
      },
      {
        name: "Outer White Matter (Posterior, Lateral & Anterior Funiculi)",
        location: "Myelinated longitudinal columns wrapping gray matter",
        function:
          "Organizes ascending sensory tracts (dorsal column–medial lemniscus, spinothalamic, spinocerebellar) and descending motor tracts (lateral/anterior corticospinal).",
      },
      {
        name: "Dorsal & Ventral Roots + Dorsal Root Ganglion (DRG)",
        location: "Exiting between adjacent vertebrae via intervertebral foramina",
        function:
          "Dorsal root carries pure sensory fibers (cell bodies in DRG); ventral root carries pure motor fibers; both merge to form a mixed spinal nerve.",
        clinicalNote:
          "Bell–Magendie Law: dorsal roots are strictly sensory, ventral roots strictly motor.",
      },
      {
        name: "Conus Medullaris, Filum Terminale & Cauda Equina",
        location: "Inferior vertebral canal (L1–S5)",
        function:
          "Conus medullaris is the tapered cord tip at L1–L2; filum terminale anchors it to the coccyx; cauda equina ('horse's tail') consists of long descending lumbosacral nerve roots floating in CSF.",
        clinicalNote:
          "Compression of the cauda equina causes saddle anesthesia and acute urinary retention (surgical emergency).",
      },
      {
        name: "Spinal Meninges & Epidural Space",
        location: "Pia, Arachnoid, and Dura mater inside vertebral canal",
        function:
          "Denticulate ligaments of pia mater anchor the cord laterally; fat-filled epidural space cushions the dural sac and serves as a route for epidural anesthesia.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "One Anterior Spinal Artery (supplies anterior 2/3 of cord including motor tracts) and two Posterior Spinal Arteries (supply posterior 1/3 dorsal columns), reinforced by segmental radicular arteries (notably Artery of Adamkiewicz at T9–L2).",
      venousDrainage:
        "Anterior and posterior spinal veins drain via radicular veins into the internal vertebral venous plexus (Batson's plexus).",
      nerveSupply:
        "Sinuvertebral (recurrent meningeal) nerves supply sensory pain fibers to spinal dura, ligaments, and intervertebral discs.",
    },
    embryologyAndHistology:
      "Develops from the caudal neural tube (neuroectoderm): dorsal alar plate differentiates into sensory interneurons (dorsal horn), while ventral basal plate differentiates into somatic and autonomic motor neurons (ventral/lateral horns).",
    clinicalConditions: [
      "Complete Spinal Cord Injury (Paraplegia / Quadriplegia): Cervical lesions above C4 risk diaphragm paralysis ('C3, 4, 5 keeps the diaphragm alive'); thoracic/lumbar lesions spare arms.",
      "Brown-Séquard Syndrome (Hemisection): Ipsilateral loss of motor & vibration/proprioception below lesion + contralateral loss of pain & temperature 1–2 levels below.",
      "Herniated Disc & Sciatica: Posterolateral protrusion of nucleus pulposus compressing lumbar/sacral nerve roots.",
      "Spina Bifida: Failure of posterior vertebral arches to fuse during embryogenesis (preventable largely with periconceptional folic acid).",
      "Tabes Dorsalis / B₁₂ Subacute Combined Degeneration: Selective demyelination of dorsal columns causing sensory ataxia and positive Romberg sign.",
    ],
    quickFacts: [
      "31 pairs of spinal nerves: C1–C7 exit ABOVE their corresponding vertebra; C8 exits between C7 and T1; all others exit BELOW.",
      "Reflex arc pathway: Receptor → Afferent neuron → Integration center (synapse/interneuron) → Efferent motor neuron → Effector.",
      "Upper Motor Neuron (UMN) lesion = spastic paralysis & Babinski+; Lower Motor Neuron (LMN) lesion = flaccid paralysis, atrophy & fasciculations.",
      "Subarachnoid space continues down to S2 vertebra, allowing safe lumbar puncture at L3–L4 or L4–L5 without piercing the cord.",
    ],
  },
  {
    id: "heart",
    name: "Heart",
    system: "Cardiovascular",
    subtitle: "Four-chambered muscular pump of double circulation",
    image: HUMAN_BODY_IMAGES.heart,
    whatIsIt:
      "A hollow, fist-sized, four-chambered muscular pump composed of specialized striated, branched, self-exciting cardiac muscle (myocardium) capable of continuous rhythmic contraction throughout life without fatigue.",
    location:
      "Situated obliquely in the middle mediastinum of the thoracic cavity between the two lungs (2/3 left of midline), resting on the central tendon of the diaphragm with its apex at the left 5th intercostal space (midclavicular line).",
    purpose:
      "To generate hydrostatic pressure gradients that drive continuous double circulation—pumping deoxygenated blood to the lungs for gas exchange and oxygenated blood to every systemic capillary bed.",
    keyMetrics: [
      { label: "Adult Weight / Size", value: "~250–350 g (~clenched fist)" },
      { label: "Resting Heart Rate", value: "60–100 bpm (avg ~72 bpm)" },
      { label: "Stroke Volume / Cardiac Output", value: "~70 mL / ~5.0–5.5 L/min" },
      { label: "Cardiac Cycle Duration", value: "~0.8 s (systole 0.3s, diastole 0.5s)" },
      { label: "Normal Ejection Fraction", value: "55–70%" },
      { label: "LV vs. RV Wall Thickness", value: "~10–15 mm vs. ~3–5 mm" },
    ],
    howItWorks: [
      "Pacemaker Firing: Specialized nodal cells in the sinoatrial (SA) node spontaneously depolarize (~70–75 bpm), sending an electrical impulse across both atria (P wave on ECG) to trigger atrial systole.",
      "AV Nodal Delay & Rapid Conduction: The impulse pauses ~0.1 s at the AV node (allowing atria to finish topping off ventricles), then speeds down the Bundle of His, bundle branches, and Purkinje fibers (QRS complex).",
      "Ventricular Contraction (Systole): Ventricles contract from the apex upward, snapping the tricuspid and mitral AV valves shut ('Lub' / S1 sound) and pushing blood out the pulmonary and aortic semilunar valves.",
      "Ventricular Relaxation (Diastole): Ventricular pressure plunges, causing arterial blood recoil to snap the aortic and pulmonary valves shut ('Dub' / S2 sound); AV valves reopen for passive rapid filling while coronary arteries perfuse the myocardium.",
      "Autonomic & Starling Regulation: Sympathetic norepinephrine (β₁ receptors) boosts rate and contractility; parasympathetic vagus acetylcholine slows the SA/AV nodes; Frank–Starling law matches output automatically to venous return.",
    ],
    types: [
      {
        name: "Atria (Right & Left Receiving Chambers)",
        description:
          "Thin-walled superior chambers with wrinkled auricles; Right atrium receives SVC, IVC & coronary sinus; Left atrium receives 4 oxygenated pulmonary veins.",
      },
      {
        name: "Ventricles (Right & Left Pumping Chambers)",
        description:
          "Thick-walled inferior pumps; Right ventricle drives low-pressure pulmonary circuit (~25/10 mmHg), while Left ventricle (~3x thicker myocardium) drives high-resistance systemic circuit (~120/80 mmHg).",
      },
      {
        name: "Atrioventricular (AV) Valves",
        description:
          "Right Tricuspid (3 cusps) and Left Mitral/Bicuspid (2 cusps) tethered by fibrous chordae tendineae and papillary muscles to prevent leaflet inversion during systole.",
      },
      {
        name: "Semilunar (SL) Valves",
        description:
          "Pulmonary and Aortic 3-cusp pocket valves lacking chordae tendineae; pushed open by systolic ejection and closed sharply by diastolic back-pressure.",
      },
      {
        name: "Double Circulation Loops",
        description:
          "Pulmonary circuit (RV → pulmonary trunk → lungs → 4 pulmonary veins → LA) vs. Systemic circuit (LV → aorta → organs → venae cavae → RA).",
      },
    ],
    overview:
      "A hollow, cone-shaped muscular organ in the middle mediastinum driving continuous pulmonary and systemic double circulation via an intrinsic pacemaker conduction network and four unidirectional valves.",
    keyFunctions: [
      "Pumps deoxygenated blood into the pulmonary circulation for alveolar oxygenation.",
      "Generates systemic arterial pressure to deliver oxygenated blood and nutrients to all tissues.",
      "Enforces strict one-way blood flow without mixing oxygenated and deoxygenated streams.",
      "Initiates myogenic electrical rhythm independently and adapts output to exercise or rest.",
      "Secretes Atrial Natriuretic Peptide (ANP) in response to atrial stretch, promoting renal Na⁺/water excretion to lower BP.",
    ],
    parts: [
      {
        name: "Right Atrium & Right Ventricle",
        location: "Anterior & right border of heart",
        function:
          "Right atrium receives venous blood (SVC, IVC, coronary sinus) and houses SA/AV nodes; right ventricle pumps blood through the pulmonary valve into the pulmonary trunk.",
      },
      {
        name: "Left Atrium & Left Ventricle",
        location: "Posterior base & left apex of heart",
        function:
          "Left atrium receives oxygenated blood from lungs via 4 pulmonary veins; left ventricle (thickest wall, ~12–15 mm) ejects blood through the aortic valve into the ascending aorta.",
        clinicalNote:
          "Chronic hypertension or aortic stenosis leads to concentric left ventricular hypertrophy.",
      },
      {
        name: "Four Heart Valves (Tricuspid, Pulmonary, Mitral, Aortic)",
        location: "Fibrous cardiac skeleton orifices",
        function:
          "Open and close passively along pressure gradients; S1 ('Lub') = AV valve closure at systole onset; S2 ('Dub') = SL valve closure at diastole onset.",
        clinicalNote:
          "Rheumatic fever commonly damages the mitral valve, producing diastolic rumbling or systolic blowing murmurs.",
      },
      {
        name: "Intrinsic Conduction System",
        location: "SA node (SVC junction), AV node (interatrial septum), Bundle of His & Purkinje fibers",
        function:
          "Coordinates sequential atrial-then-ventricular depolarization: SA node (70–75 bpm) → AV node (40–60 bpm backup) → Purkinje network (15–40 bpm backup).",
        clinicalNote:
          "Complete AV block disconnects atrial P waves from ventricular QRS complexes.",
      },
      {
        name: "Heart Wall (Endocardium, Myocardium, Epicardium) & Pericardium",
        location: "Three concentric layers inside the fibrous/serous pericardial sac",
        function:
          "Smooth endocardium prevents clotting; thick helical myocardium contracts; serous pericardial fluid (~15–50 mL) eliminates friction.",
        clinicalNote:
          "Rapid fluid/blood buildup in the pericardial sac causes cardiac tamponade, restricting ventricular filling.",
      },
      {
        name: "Coronary Arteries & Coronary Sinus",
        location: "Coronary sulcus & interventricular grooves",
        function:
          "Left (LAD & circumflex) and Right coronary arteries branch off the ascending aorta just above the aortic valve to perfuse myocardium mainly during ventricular diastole.",
        clinicalNote:
          "Occlusion of the LAD ('widow-maker' artery) causes massive anterior myocardial infarction.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Right and Left Coronary Arteries arising from aortic sinuses immediately distal to the aortic valve (filling predominantly during diastole).",
      venousDrainage:
        "Great, Middle, and Small Cardiac Veins converge into the Coronary Sinus, emptying directly into the Right Atrium.",
      nerveSupply:
        "Cardiac Plexus: Sympathetic fibers (T1–T4) increase heart rate (chronotropy) & force (inotropy) via β₁ receptors; Parasympathetic Vagus (CN X) slows SA/AV nodes via muscarinic M₂ receptors.",
    },
    embryologyAndHistology:
      "Originates from splanchnic lateral plate mesoderm (cardiogenic area), beginning rhythmic beating by embryonic week 4. Cardiac myocytes are striated, branched, uninucleate cells rich in mitochondria (~35% cell volume) joined end-to-end by intercalated discs containing desmosomes and gap junctions.",
    clinicalConditions: [
      "Myocardial Infarction (Heart Attack): Coronary plaque rupture and thrombosis causing irreversible ischemic necrosis of myocardium.",
      "Arrhythmias (Atrial Fibrillation, Ventricular Fibrillation): Disordered electrical firing reducing cardiac output and risking thromboembolic stroke.",
      "Congestive Heart Failure: Left failure causes pulmonary edema (dyspnea, orthopnea); right failure causes peripheral edema, ascites, and JVD.",
      "Infective Endocarditis & Pericarditis: Microbial vegetations on heart valves vs. inflammation of pericardial layers causing pleuritic chest pain and friction rub.",
      "Congenital Defects (ASD, VSD, Tetralogy of Fallot): Persistent fetal shunts allowing abnormal mixing of oxygenated and deoxygenated blood.",
    ],
    quickFacts: [
      "Cardiac Output (CO) = Heart Rate (HR) × Stroke Volume (SV) ≈ 72 × 70 mL ≈ 5 L/min (rises to 20–25 L/min in exercise).",
      "ECG intervals: P wave = atrial depolarization; QRS complex = ventricular depolarization (masks atrial repolarization); T wave = ventricular repolarization.",
      "Fetal circulation bypasses non-functioning lungs via foramen ovale (RA → LA) and ductus arteriosus (pulmonary trunk → aorta).",
      "Lub–Dub–Pause: Systole lasts ~0.3 s; Diastole lasts ~0.5 s—the heart rests more than it contracts at rest.",
      "Papillary muscles do NOT open or close AV valves; they contract to tighten chordae tendineae and prevent leaflet prolapse.",
    ],
  },
  {
    id: "blood-vessels",
    name: "Blood & Blood Vessels",
    system: "Cardiovascular",
    subtitle: "Transport network for oxygen, nutrients, hormones, and waste",
    image: HUMAN_BODY_IMAGES.bloodVessels,
    whatIsIt:
      "A closed vascular conduit network (~100,000 km total length) circulating blood—a specialized fluid connective tissue made of liquid plasma (~55%) and formed cellular elements (~45%: erythrocytes, leukocytes, and thrombocytes).",
    location:
      "Courses continuously through virtually every organ and tissue in the body (except avascular structures such as the cornea, lens, hyaline cartilage, and epidermis).",
    purpose:
      "To maintain cellular homeostasis by transporting O₂, CO₂, nutrients, hormones, electrolytes, and wastes, distributing metabolic heat, defending against infection, and sealing injured vessels via hemostasis.",
    keyMetrics: [
      { label: "Total Blood Volume", value: "~4.5–5.5 L (~7–8% body wt)" },
      { label: "Blood pH / Temperature", value: "7.35–7.45 / ~38 °C (100.4 °F)" },
      { label: "Hematocrit (PCV)", value: "Men 42–50% · Women 37–45%" },
      { label: "Hemoglobin Level", value: "Men 13.5–17.5 · Women 12–15.5 g/dL" },
      { label: "RBC / WBC / Platelet Counts", value: "~5M / ~7,000 / ~250,000 per mm³" },
      { label: "RBC Lifespan", value: "~120 days (cleared by spleen/liver)" },
    ],
    howItWorks: [
      "Elastic Recoil (Windkessel Effect): The aorta and large elastic arteries stretch during ventricular systole and recoil smoothly during diastole to maintain continuous perfusion.",
      "Resistance & Flow Routing: Sympathetic tone and local tissue metabolites (CO₂, H⁺, adenosine, NO) constrict or dilate muscular arterioles to direct blood where metabolic demand is highest.",
      "Capillary Exchange (Starling Forces): At the arterial end of a capillary, hydrostatic pressure (~35 mmHg) exceeds plasma colloid osmotic pressure (~25 mmHg), filtering water and nutrients out; at the venous end (~17 mmHg), osmotic pull draws most fluid and CO₂ back in.",
      "Venous Return: One-way venous valves, skeletal muscle contractions ('muscle pump'), and negative thoracic breathing pressure ('respiratory pump') push low-pressure venous blood upward back to the right atrium.",
      "Gas Transport & Clotting: Hemoglobin carries ~98.5% of O₂ (4 O₂/Hb) while plasma bicarbonate carries ~70% of CO₂; upon vessel injury, platelets adhere and clotting factors convert soluble fibrinogen → insoluble fibrin mesh.",
    ],
    types: [
      {
        name: "Arteries (Elastic, Muscular & Arterioles)",
        description:
          "Thick tunica media withstands high pressure; Elastic arteries (aorta) dampen pressure spikes; Muscular arteries distribute blood; Arterioles control peripheral resistance.",
      },
      {
        name: "Capillaries (Continuous, Fenestrated & Sinusoidal)",
        description:
          "Continuous (tight junctions in muscle, skin, BBB); Fenestrated (pores for rapid filtration/absorption in kidney glomeruli & gut villi); Sinusoidal (wide gaps for cells/proteins in liver, spleen, bone marrow).",
      },
      {
        name: "Veins & Venules (Capacitance Vessels)",
        description:
          "Thin walls, wider lumen, and internal semilunar valves; hold ~60–65% of total blood volume as a tunable venous reservoir.",
      },
      {
        name: "White Blood Cells (5 Subtypes — 'Never Let Monkeys Eat Bananas')",
        description:
          "Neutrophils (60–70%, bacterial phagocytosis), Lymphocytes (20–25%, B & T adaptive immunity), Monocytes (3–8%, tissue macrophages), Eosinophils (2–4%, parasites & allergy), Basophils (<1%, histamine & heparin).",
      },
      {
        name: "ABO & Rh Blood Groups",
        description:
          "Determined by RBC surface antigens (A, B, Rh/D) and reciprocal plasma IgM antibodies; O− lacks A/B/D antigens (universal RBC donor), AB+ lacks anti-A/B/D (universal RBC recipient).",
      },
    ],
    overview:
      "A closed circuit of arteries, arterioles, capillaries, venules, and veins carrying blood throughout the body. It integrates oxygen/nutrient transport, immune defense, acid–base buffering, temperature regulation, and coagulation.",
    keyFunctions: [
      "Delivers oxygen (bound to hemoglobin) and absorbed nutrients while removing CO₂ and urea.",
      "Transports endocrine hormones from glands to distant target receptors.",
      "Regulates core body temperature by shifting blood toward skin capillaries or core organs.",
      "Maintains blood pH (7.35–7.45) via bicarbonate, phosphate, and hemoglobin buffer systems.",
      "Defends against microbes via phagocytosis, antibodies, and complement cascade.",
      "Prevents hemorrhage via vasoconstriction, platelet plug formation, and fibrin coagulation.",
    ],
    parts: [
      {
        name: "Three Vascular Tunics (Intima, Media, Adventitia)",
        location: "Wall architecture of arteries & veins",
        function:
          "Tunica intima (endothelium) provides slick non-thrombogenic lining & releases NO; Tunica media (smooth muscle + elastin) controls vessel diameter; Tunica externa/adventitia anchors vessel with collagen and vasa vasorum.",
        clinicalNote:
          "Endothelial injury triggers LDL lipid deposition and atherosclerotic plaque formation.",
      },
      {
        name: "Capillary Beds & Precapillary Sphincters",
        location: "Microscopic interface between metarterioles and venules",
        function:
          "Single-cell-thick endothelium (~0.5–1 μm) enables rapid diffusion; precapillary sphincters open/close in response to local tissue O₂ and metabolic needs.",
      },
      {
        name: "Venous Valves & Venae Cavae",
        location: "Medium/small limb veins draining to SVC & IVC",
        function:
          "Endothelial folds prevent gravitational backflow in legs and guide blood toward the right atrium.",
        clinicalNote:
          "Failed venous valves cause varicose veins; stagnant blood in deep leg veins risks DVT.",
      },
      {
        name: "Blood Plasma (~55% Volume)",
        location: "Liquid extracellular matrix",
        function:
          "~91.5% water, ~7% plasma proteins (Albumin 60% for osmotic pressure, Globulins 36% for antibodies/transport, Fibrinogen 4% for clotting), plus electrolytes, glucose, and hormones.",
        clinicalNote:
          "Serum is plasma minus clotting factors (fibrinogen) after coagulation.",
      },
      {
        name: "Erythrocytes (Red Blood Cells)",
        location: "Produced in red bone marrow under EPO stimulation",
        function:
          "Flexible biconcave discs lacking nuclei and mitochondria (rely on anaerobic glycolysis so they don't consume the O₂ they carry), packed with ~270 million hemoglobin molecules each.",
        clinicalNote:
          "Abnormal β-globin causes sickle cell anemia; iron, folate, or B₁₂ deficiency causes distinct anemias.",
      },
      {
        name: "Leukocytes (WBCs) & Platelets (Thrombocytes)",
        location: "Circulate in blood; WBCs exit via diapedesis into tissues",
        function:
          "WBCs patrol for pathogens and cancer cells; platelets (anucleate fragments from bone marrow megakaryocytes) release serotonin/ADP/TXA₂ and assemble clotting complexes.",
        clinicalNote:
          "Vitamin K is essential for hepatic synthesis of clotting factors II, VII, IX, and X.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Large blood vessels receive nourishment for their outer walls via tiny vessels called Vasa Vasorum ('vessels of the vessels').",
      venousDrainage:
        "Systemic veins drain into Superior/Inferior Venae Cavae (right atrium); GI tract veins drain first via the Hepatic Portal Vein to the liver.",
      nerveSupply:
        "Vascular smooth muscle in arterioles and veins is innervated almost exclusively by sympathetic vasoconstrictor fibers (α₁ adrenergic receptors, except skeletal muscle/coronary β₂ vasodilation).",
    },
    embryologyAndHistology:
      "Blood vessels and blood cells arise from mesodermal hemangioblasts (blood islands in yolk sac, later liver/spleen in fetus, and red bone marrow postnatally). Capillaries lack tunica media and adventitia—consisting solely of endothelial cells and a basement membrane.",
    clinicalConditions: [
      "Hypertension ('Silent Killer'): Chronically elevated BP (≥140/90 mmHg) driving left ventricular hypertrophy, stroke, and renal damage.",
      "Atherosclerosis & Coronary Artery Disease: Subendothelial cholesterol plaques narrowing arteries and risking thrombosis.",
      "Anemia (Iron-deficiency, Megaloblastic, Hemolytic, Sickle Cell): Reduced O₂-carrying capacity causing pallor, fatigue, and tachycardia.",
      "Deep Vein Thrombosis (DVT) & Pulmonary Embolism: Lower-limb venous clot breaking loose to lodge in pulmonary arteries.",
      "Hemophilia & Thrombocytopenia: Congenital clotting factor VIII/IX deficiency or low platelet count causing prolonged bleeding and petechiae.",
    ],
    quickFacts: [
      "Coagulation cascade converts Prothrombin → Thrombin (requiring Ca²⁺/Factor IV), which cleaves Fibrinogen → insoluble Fibrin threads.",
      "Pulmonary arteries carry deoxygenated blood, while pulmonary veins carry oxygenated blood—arteries are defined by direction (away from heart), NOT O₂ content.",
      "Hepatic portal system connects two capillary beds in series (GI villi → liver sinusoids) before returning blood to the IVC.",
      "Basophils and tissue mast cells release heparin (natural anticoagulant) and histamine (vasodilator).",
      "Carbon monoxide binds hemoglobin ~210× more tightly than O₂, forming carboxyhemoglobin and causing silent hypoxia.",
    ],
  },
  {
    id: "lungs",
    name: "Lungs",
    system: "Respiratory",
    subtitle: "Spongy thoracic organs of external gas exchange",
    image: HUMAN_BODY_IMAGES.lungs,
    whatIsIt:
      "A pair of light, elastic, spongy respiratory organs composed of a hierarchical branching bronchial tree ending in ~300–500 million microscopic alveoli intimately wrapped by dense pulmonary capillary beds.",
    location:
      "Occupies the left and right pleural cavities of the thorax on either side of the mediastinum, resting on the dome of the diaphragm and shielded by the 12 pairs of ribs and sternum.",
    purpose:
      "To supply arterial blood with atmospheric O₂ for aerobic mitochondrial ATP synthesis, expel metabolic CO₂, rapidly buffer blood pH, and protect lower airways from inhaled pathogens.",
    keyMetrics: [
      { label: "Total Alveoli", value: "~300–500 million (~70 m² area)" },
      { label: "Resting Respiratory Rate", value: "12–20 breaths/min" },
      { label: "Tidal Volume (TV)", value: "~500 mL (~150 mL dead space)" },
      { label: "Vital Capacity (VC)", value: "~4.5–4.8 L (males) / ~3.2–3.5 L" },
      { label: "Residual Volume (RV)", value: "~1,200 mL (prevents collapse)" },
      { label: "Respiratory Membrane", value: "~0.5 μm ultra-thin barrier" },
    ],
    howItWorks: [
      "Inspiration (Active): Diaphragm contracts downward and external intercostals lift the rib cage up/out, expanding thoracic volume and lowering intrapulmonary pressure (~−1 mmHg relative to atmosphere) to pull air in (Boyle's law).",
      "Air Conditioning & Defense: Vibrissae, nasal turbinates, and the ciliated mucociliary escalator warm air to 37 °C, reach 100% humidity, and sweep trapped dust/microbes upward out of airways.",
      "External Gas Diffusion: Across the ~0.5 μm alveolar-capillary membrane, O₂ diffuses down its gradient (alveolar pO₂ 104 → venous 40 mmHg) into blood, while CO₂ diffuses outward (45 → 40 mmHg).",
      "Passive Expiration: Respiratory muscles relax; elastic recoil of lung elastin fibers and alveolar surface tension compresses alveoli (+1 mmHg), pushing air out passively (forced expiration recruits internal intercostals & abdominals).",
      "Chemoreceptor Drive: Central chemoreceptors in the medulla detect CSF H⁺ (from dissolved CO₂) and peripheral aortic/carotid bodies detect low pO₂ (<60 mmHg), adjusting breathing depth and frequency.",
    ],
    types: [
      {
        name: "Right Lung (3 Lobes) vs. Left Lung (2 Lobes)",
        description:
          "Right lung is wider/shorter (accommodating liver beneath) with Superior, Middle, and Inferior lobes (horizontal & oblique fissures); Left lung has 2 lobes, a Cardiac Notch, and Lingula.",
      },
      {
        name: "Conducting Zone vs. Respiratory Zone",
        description:
          "Conducting zone (trachea → bronchi → terminal bronchioles; ~150 mL anatomical dead space) filters and conducts air; Respiratory zone (respiratory bronchioles → alveolar ducts → alveoli) performs gas exchange.",
      },
      {
        name: "Alveolar Cells (Type I, Type II, Dust Cells)",
        description:
          "Type I pneumocytes (~95% surface area, thin squamous cells for gas diffusion); Type II pneumocytes (cuboidal cells secreting dipalmitoylphosphatidylcholine surfactant); Alveolar macrophages ('dust cells').",
      },
      {
        name: "Spirometry Volumes & Capacities",
        description:
          "TV (~500 mL), IRV (~3,000 mL), ERV (~1,100 mL), RV (~1,200 mL). Vital Capacity = TV + IRV + ERV; Total Lung Capacity = VC + RV (~5.8–6.0 L).",
      },
    ],
    overview:
      "A pair of elastic thoracic organs flanking the heart. By expanding via negative-pressure ventilation, they bring atmospheric air across ~70 m² of alveolar surface into sub-micron proximity with pulmonary blood for rapid gas exchange and pH control.",
    keyFunctions: [
      "Performs external respiration: oxygenating hemoglobin and eliminating metabolic CO₂.",
      "Regulates systemic acid–base balance within minutes by altering alveolar ventilation rate.",
      "Secretes pulmonary surfactant to lower alveolar surface tension and prevent atelectasis.",
      "Converts Angiotensin I → Angiotensin II via endothelial ACE (Angiotensin-Converting Enzyme).",
      "Filters micro-thrombi from venous return and supplies airflow for laryngeal phonation.",
    ],
    parts: [
      {
        name: "Larynx & Trachea (Windpipe)",
        location: "Anterior neck to T4–T5 carina",
        function:
          "Larynx houses vocal cords and epiglottis; trachea (~11 cm) is reinforced by 16–20 C-shaped hyaline cartilage rings (posterior trachealis muscle allows esophageal expansion) and lined by pseudostratified ciliated epithelium.",
        clinicalNote:
          "Carina triggers violent cough reflex; aspirated foreign bodies lodge most often in the wider, more vertical right main bronchus.",
      },
      {
        name: "Bronchial Tree (Primary → Secondary → Tertiary → Bronchioles)",
        location: "Entering lung hilum and branching 23 generations",
        function:
          "Cartilage plates progressively give way to smooth muscle in bronchioles, allowing autonomic bronchodilation (sympathetic β₂) and bronchoconstriction (parasympathetic/histamine).",
        clinicalNote:
          "Hyperreactive smooth muscle spasm and mucus plugging in bronchioles define asthma.",
      },
      {
        name: "Alveoli & Respiratory Membrane",
        location: "Terminal clustered air sacs (~300–500 million)",
        function:
          "Blood–air barrier consists of Type I alveolar cell + fused basement membrane + capillary endothelium; surfactant reduces collapsing pressure (Law of Laplace).",
        clinicalNote:
          "Surfactant deficiency in premature infants (<28–32 weeks) causes Neonatal Respiratory Distress Syndrome (hyaline membrane disease).",
      },
      {
        name: "Pleura (Visceral & Parietal) & Pleural Cavity",
        location: "Double-layered serous sac enveloping each lung",
        function:
          "Parietal pleura lines rib cage/diaphragm; visceral pleura hugs lung surface; negative intrapleural pressure (~−4 mmHg) keeps alveoli open and serous fluid eliminates friction.",
        clinicalNote:
          "Air (pneumothorax), blood (hemothorax), or fluid (pleural effusion) in the pleural cavity collapses the lung.",
      },
      {
        name: "Diaphragm & Intercostal Muscles",
        location: "Thoracic floor (phrenic nerve C3–C5) & intercostal spaces",
        function:
          "Diaphragm generates ~75% of resting inspiratory volume change; external intercostals elevate ribs during inspiration; internal intercostals & abdominals assist forced expiration.",
      },
    ],
    bloodSupplyAndInnervation: {
      arterialSupply:
        "Dual supply: Pulmonary Arteries deliver low-pressure deoxygenated blood to alveoli for gas exchange; Bronchial Arteries (from thoracic aorta) supply oxygenated blood to airway walls.",
      venousDrainage:
        "Four Pulmonary Veins carry freshly oxygenated blood directly to the Left Atrium; bronchial veins drain to azygos/pulmonary veins.",
      nerveSupply:
        "Pulmonary Plexus: Parasympathetic vagus (CN X) causes bronchoconstriction & mucus secretion; Sympathetic fibers (β₂) cause bronchodilation. Diaphragm is driven by Phrenic Nerve (C3–C5).",
    },
    embryologyAndHistology:
      "Laryngeal/tracheal/alveolar epithelium arises from foregut endoderm (laryngotracheal groove, week 4), while cartilage, smooth muscle, and visceral pleura arise from splanchnic mesoderm. Surfactant synthesis begins around weeks 24–28.",
    clinicalConditions: [
      "Asthma: Chronic eosinophilic airway inflammation and reversible bronchoconstriction causing wheezing, cough, and prolonged expiration.",
      "COPD (Emphysema & Chronic Bronchitis): Protease destruction of alveolar septa (loss of elastic recoil, barrel chest) and goblet-cell mucus hypersecretion.",
      "Pneumonia & Tuberculosis: Microbial consolidation of alveoli with exudate or caseating granulomas impairing gas diffusion.",
      "Pneumothorax & Pleural Effusion: Loss of negative intrapleural pressure collapsing lung parenchyma.",
      "Pulmonary Embolism (PE): Thrombus (typically from leg DVT) blocking pulmonary artery branches, causing sudden dyspnea, chest pain, and V/Q mismatch.",
    ],
    quickFacts: [
      "Normal CO₂ is the PRIMARY chemical stimulus for breathing at rest (via CSF H⁺ in the medulla); hypoxia (pO₂ <60 mmHg) acts as a secondary backup.",
      "CO₂ transport in blood: ~70% as bicarbonate (HCO₃⁻ via carbonic anhydrase inside RBCs), ~23% bound to hemoglobin (carbaminohemoglobin), ~7% dissolved in plasma.",
      "Chloride shift (Hamburger phenomenon): Cl⁻ enters RBCs in systemic capillaries as HCO₃⁻ exits into plasma to preserve electrical neutrality.",
      "Haldane effect: Deoxygenated hemoglobin binds more CO₂ and H⁺; Bohr effect: acidic/warm tissues shift Hb–O₂ curve right to unload more O₂.",
      "Right main bronchus is wider, shorter, and more vertical than the left, making aspiration pneumonia much more common in the right lung.",
    ],
  },
];
