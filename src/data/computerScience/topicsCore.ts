import type { CsTopic } from "./types";
import { CS_IMAGES } from "../../assets/assetPaths";

export const CS_CORE_TOPICS: CsTopic[] = [
  {
    id: "computer-architecture-bus",
    name: "Computer System, CPU & Memory Hierarchy",
    domain: "Architecture & Logic",
    gradeLevel: "Class 11",
    subtitle: "Von Neumann architecture, ALU/CU registers, system buses & SRAM/DRAM cache",
    heroSyntax: "Fetch -> Decode -> Execute -> Store (T_eff = H*T_c + (1-H)*T_m)",
    image: CS_IMAGES.architectureLogic,
    whatIsIt:
      "Computer Architecture defines the functional organization of a digital computer—how the Central Processing Unit (CPU), registers, cache, main memory (RAM/ROM), and I/O peripherals communicate via Address, Data, and Control buses under the stored-program concept.",
    whereApplied:
      "Applies to all Von Neumann microprocessors, embedded microcontrollers, server motherboards, and memory-caching subsystems in Class 11 NEB and IOE engineering exams.",
    purpose:
      "To balance processing throughput, instruction latency, storage capacity, and cost per bit across the CPU register-to-secondary-disk pyramid.",
    keyMetrics: [
      { label: "Address Bus Width (n)", value: "Addresses = 2^n locations" },
      { label: "Word Size", value: "32-bit or 64-bit ALU width" },
      { label: "L1 Cache Hit Latency", value: "~1–4 clock cycles (SRAM)" },
      { label: "1 KiB vs 1 KB", value: "1024 B (2^10) vs 1000 B (10^3)" },
      { label: "Von Neumann Bottleneck", value: "Shared data & code memory bus" },
      { label: "SRAM vs DRAM", value: "6-T Flip-Flop vs 1-T Capacitor" },
    ],
    howItWorks: [
      "Instruction Fetch: The Program Counter (PC) holds the address of the next instruction and places it onto the unidirectional Address Bus; Memory puts the instruction on the bidirectional Data Bus into the Instruction Register (IR).",
      "Instruction Decode: The Control Unit (CU) interprets the opcode inside the IR and generates synchronized timing and control signals along the Control Bus.",
      "Operand Fetch & Execution: Effective addresses are placed in the Memory Address Register (MAR); operands move via Memory Data Register (MDR) into the Arithmetic Logic Unit (ALU) and Accumulator (AC).",
      "Memory Hierarchy Hit Check: The CPU checks ultra-fast L1/L2/L3 SRAM caches first before stalling for slower capacitor-based DRAM main memory or NVMe/HDD secondary storage.",
      "Write-Back & PC Increment: Computed results are written to registers or cache, status flags (Zero, Carry, Overflow, Sign) update, and PC increments to the next sequential instruction.",
    ],
    types: [
      {
        name: "Primary Volatile Memory (SRAM & DRAM)",
        syntax: "SRAM: Fast cache (no refresh) | DRAM: Dense main RAM (needs refresh)",
        description:
          "SRAM uses bistable flip-flops for CPU L1/L2/L3 caches, while DRAM stores bits in tiny leaky capacitors requiring periodic millisecond refresh cycles.",
      },
      {
        name: "Non-Volatile Firmware Memory (ROM/PROM/EPROM/EEPROM)",
        syntax: "BIOS / UEFI Bootloader Storage",
        description:
          "Retains boot firmware without power; EPROM clears with UV light, whereas EEPROM and Flash memory erase electrically in bytes or blocks.",
      },
      {
        name: "System Bus Trio (Address, Data, Control)",
        syntax: "Address: Unidirectional | Data: Bidirectional | Control: Timing/R-W",
        description:
          "Address bus width determines max addressable RAM (2^n bytes); Data bus width sets word transfer size per cycle; Control bus coordinates Read/Write/IRQ.",
      },
      {
        name: "Von Neumann vs Harvard Architecture",
        syntax: "Von Neumann: Shared Bus | Harvard: Separate Code & Data Buses",
        description:
          "Von Neumann shares one memory pathway (simpler PCs), while Harvard separates instruction and data memory for simultaneous DSP/MCU pipelined access.",
      },
    ],
    overview:
      "Modern CPUs bridge the speed gap between multi-GHz silicon cores and slower RAM using pipelining, specialized registers (PC, MAR, MDR, IR, AC), and multi-level SRAM caches.",
    keyPrinciples: [
      "Principle of Locality (Temporal & Spatial) makes small fast caches achieve 95%+ hit rates.",
      "An n-bit Address Bus can directly address at most 2^n distinct memory locations.",
      "DRAM requires continuous refresh cycles every few milliseconds; SRAM never needs refreshing while powered.",
      "RISC processors favor fixed-length load/store instructions and large register sets; CISC supports complex multi-cycle memory-to-memory instructions.",
    ],
    concepts: [
      {
        name: "Essential CPU Registers",
        formula: "PC -> MAR -> RAM -> MDR -> IR -> CU/ALU",
        explanation:
          "Program Counter (PC) tracks next instruction address; MAR holds active address; MDR/MBR buffers transferred data; IR stores current opcode; Accumulator holds intermediate ALU output.",
        examNote: "NEB frequently asks which register holds the address of the NEXT instruction (PC, not IR).",
      },
      {
        name: "Memory Capacity & Address Line Formula",
        formula: "Addressable Locations = 2^k  |  Total Bits = 2^k * WordLength",
        explanation:
          "A 16-bit address bus accesses 2^16 = 65,536 (64K) memory locations; 32-bit addresses up to 4 GiB byte-addressable RAM.",
      },
      {
        name: "Effective Memory Access Time",
        formula: "T_avg = H * T_cache + (1 - H) * (T_cache + T_main)",
        explanation:
          "Combines cache hit ratio H with cache time T_cache and miss penalty T_main to evaluate real system speed.",
      },
      {
        name: "Magnetic vs Optical vs Solid-State Storage",
        formula: "HDD (Magnetic platters) | SSD (NAND Flash) | Blu-ray (405 nm laser)",
        explanation:
          "SSDs eliminate mechanical seek/rotational latency using parallel NAND flash cells; optical discs read microscopic pits via reflected laser interference.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Max RAM = 2^(Address Lines) bytes; 1 GiB = 2^30 B; MIPS = Clock / (CPI * 10^6)",
      complexityAndProtocols: "Access speed: Registers < L1 < L2 < L3 < DRAM < NVMe SSD < HDD < Magnetic Tape",
      realWorldApplications: "x86-64 desktop/server processors, ARM mobile SoCs, UEFI firmware, and NVMe enterprise storage.",
    },
    architectureAndEdgeNotes:
      "Never confuse Data Bus width (affects speed/word size per transfer) with Address Bus width (determines maximum RAM capacity). A 64-bit data bus with a 32-bit address bus still limits direct physical RAM to 4 GiB without PAE.",
    commonMistakes: [
      "Thinking Cache memory uses DRAM: cache always uses faster, costlier SRAM flip-flops.",
      "Saying the Control Bus or Data Bus is strictly unidirectional: only the Address Bus is purely unidirectional from CPU out to memory/IO.",
      "Confusing IR (current executing instruction) with PC (address of the next instruction to fetch).",
    ],
    quickFacts: [
      "Accumulator (AC) is the primary scratchpad register directly wired to ALU output.",
      "PROM is one-time programmable; EEPROM can be erased electrically byte-by-byte.",
      "Pipelining increases instruction throughput (instructions/sec), though single-instruction latency remains roughly constant.",
      "USB, PCIe, and SATA are high-speed serial peripheral interconnects replacing older parallel IDE/PCI buses.",
      "1 Nibble = 4 bits; 1 Byte = 8 bits; 1 Kilobyte (IEC KiB) = 1024 bytes.",
    ],
  },
  {
    id: "number-systems-codes",
    name: "Number Systems, Binary Arithmetic & Codes",
    domain: "Architecture & Logic",
    gradeLevel: "Class 11",
    subtitle: "Radix conversions, 1's & 2's complement subtraction, BCD, Gray, ASCII & Unicode",
    heroSyntax: "(-N) in 2's Comp = (~N) + 1  |  Range: -2^(n-1) to +2^(n-1) - 1",
    image: "/images/computer-science/number-systems-codes.svg",
    whatIsIt:
      "Number Systems represent quantitative values in positional bases—Binary (base 2), Octal (base 8), Decimal (base 10), and Hexadecimal (base 16)—alongside signed complement arithmetic and standardized binary character encodings.",
    whereApplied:
      "Used inside all digital ALUs, memory hex dumps, MAC/IPv6 addresses, Unicode text processing, and Class 11 NEB Group A/B conversion problems.",
    purpose:
      "To convert seamlessly between human decimal/hex notation and machine binary bit patterns while performing error-free signed subtraction via adder hardware.",
    keyMetrics: [
      { label: "Bit Grouping Rule", value: "Octal = 3 bits | Hex = 4 bits" },
      { label: "8-bit 2's Comp Range", value: "-128 to +127 (unique 0)" },
      { label: "1's Comp Drawback", value: "Two zeros (+0 and -0)" },
      { label: "ASCII Width", value: "7-bit (128 chars), 8-bit extended" },
      { label: "UTF-8 / Unicode", value: "Variable 1–4 B; Devanagari U+0900" },
      { label: "Gray Code Property", value: "Only 1 bit changes per step" },
    ],
    howItWorks: [
      "Decimal to Any Base r: Repeatedly divide the integer part by r recording remainders bottom-to-top, and multiply the fractional part by r recording integer carries top-to-bottom.",
      "Binary <-> Octal/Hex Shortcut: Group binary digits outward from the binary point in triplets (for base 8) or nibbles of 4 bits (for base 16), padding zeros at ends.",
      "1's Complement Representation: Invert every bit (0->1, 1->0); if end-around carry occurs during addition, add that carry back to the LSB.",
      "2's Complement Subtraction (A - B): Compute 2's complement of B (flip all bits and add 1), add to A, and discard any final carry-out bit; if no carry occurs, the answer is negative in 2's complement form.",
      "Character Encoding Mapping: Map symbols to standard integer code points (ASCII 'A'=65, 'a'=97, '0'=48) or Unicode UTF-8 multi-byte sequences supporting Nepali Devanagari.",
    ],
    types: [
      {
        name: "Positional Bases (2, 8, 10, 16)",
        syntax: "N = sum(d_i * r^i)  |  Hex: 0-9, A(10)-F(15)",
        description:
          "Hexadecimal compresses 32-bit or 64-bit machine words cleanly since 1 hex digit equals exactly 4 binary bits.",
      },
      {
        name: "Signed Magnitude vs 1's vs 2's Complement",
        syntax: "2's Comp: MSB weight = -2^(n-1)",
        description:
          "Modern CPUs strictly use 2's complement because zero has a single representation (00000000) and signed addition/subtraction shares one hardware adder.",
      },
      {
        name: "BCD (8421) vs Excess-3 vs Gray Code",
        syntax: "BCD: 4 bits per decimal digit (0000–1001)",
        description:
          "BCD encodes each decimal digit 0–9 independently (states 1010–1111 invalid); Gray code prevents mechanical rotary encoder glitches via 1-bit transitions.",
      },
      {
        name: "ASCII vs Unicode (UTF-8 / UTF-16)",
        syntax: "ASCII: 7-bit English | UTF-8: Backward-compatible global scripts",
        description:
          "ASCII encodes basic Latin characters; Unicode assigns universal code points to over 149,000 characters including Nepali Devanagari script.",
      },
    ],
    overview:
      "Digital electronics operate on two voltage levels (0 and 1). Mastering 3-bit Octal and 4-bit Hex shortcuts, fractional multiplication, and 2's complement subtraction enables fast verification of machine data.",
    keyPrinciples: [
      "Binary subtraction A - B is executed inside hardware ALUs as A + (2's complement of B).",
      "In 2's complement, an overflow occurs ONLY when two numbers of the SAME sign are added and produce a result with the OPPOSITE sign.",
      "ASCII uppercase 'A' is 65 (0x41) and lowercase 'a' is 97 (0x61), differing by bit 5 (+32).",
      "Gray code is unweighted and cyclic—ideal for Karnaugh maps and shaft encoders.",
    ],
    concepts: [
      {
        name: "2's Complement Shortcut",
        formula: "Copy bits right-to-left up to first '1', invert all remaining left bits",
        explanation:
          "Avoids manual +1 carry propagation: e.g., for 01011000, keep 1000 and flip prefix 0101 -> 10101000.",
        examNote: "NEB Class 11 Group B consistently asks 4–5 mark binary subtraction using BOTH 1's and 2's complement.",
      },
      {
        name: "Binary Fractional Conversion",
        formula: "(0.625)_10 = 0.101_2  (0.625*2=1.25 -> 0.25*2=0.5 -> 0.5*2=1.0)",
        explanation:
          "Multiply only the fractional remainder by target base repeatedly until fraction becomes 0 or repeats.",
      },
      {
        name: "Binary Multiplication & Division",
        formula: "Left shift << k multiplies by 2^k  |  Right shift >> k divides by 2^k",
        explanation:
          "Bit-shifting provides single-cycle multiplication/division by powers of two in C and assembly.",
      },
      {
        name: "EBCDIC, ASCII & Unicode Devanagari",
        formula: "ASCII '0'=48, 'A'=65, 'a'=97 | Devanagari block U+0900–U+097F",
        explanation:
          "UTF-8 uses 1 byte for standard ASCII (0xxxxxxx) and 3 bytes for Devanagari glyphs, preserving backward compatibility.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "(r^k - N) = r's complement; BCD 9 = 1001; Hex (FF)_16 = (255)_10 = (11111111)_2",
      complexityAndProtocols: "n-bit unsigned max = 2^n - 1; 2's comp signed range = [-2^(n-1), 2^(n-1)-1]",
      realWorldApplications: "ALU integer arithmetic, RGB hex web colors (#4F46E5), MAC hardware addresses, and UTF-8 web localization.",
    },
    architectureAndEdgeNotes:
      "In 1's complement subtraction, discarding the carry-out is WRONG—you must wrap the carry-out around and add 1 to the LSB. Only in 2's complement do you discard the final carry-out!",
    commonMistakes: [
      "Reading remainders top-to-bottom instead of bottom-to-top for integer base conversion.",
      "Grouping binary bits from the left edge instead of outward from the decimal/binary point.",
      "Treating 1010_2 as a valid single BCD digit: in BCD, 10 decimal requires two 4-bit nibbles (0001 0000).",
    ],
    quickFacts: [
      "Hexadecimal digit 'F' equals 15 in decimal and 1111 in binary.",
      "Signed 8-bit 2's complement represents -128 as 10000000, which has no positive +128 counterpart.",
      "ASCII value of space character ' ' is 32 (0x20).",
      "Gray code of binary B is G_i = B_i XOR B_(i+1) keeping MSB unchanged.",
      "Base-8 (Octal) digits only span 0 through 7—digits 8 or 9 are syntax errors in octal.",
    ],
  },
  {
    id: "boolean-algebra-logic-gates",
    name: "Boolean Algebra, K-Map & Logic Gates",
    domain: "Architecture & Logic",
    gradeLevel: "Class 11",
    subtitle: "Truth tables, De Morgan's laws, NAND/NOR universality & Half/Full Adders",
    heroSyntax: "(A + B)' = A'·B'  |  (A·B)' = A' + B'  |  Sum = A ⊕ B",
    image: "/images/computer-science/boolean-algebra-logic-gates.svg",
    whatIsIt:
      "Boolean Algebra is the two-valued algebraic system ({0, 1}, AND, OR, NOT) that underpins combinational digital logic circuits, logic gate minimization, and arithmetic adder design.",
    whereApplied:
      "Applies to CPU control units, combinational adders/multiplexers, K-map simplification, and Class 11 NEB Boolean proof and circuit drawing questions.",
    purpose:
      "To simplify multi-variable logic expressions into minimal gate counts (using algebra or Karnaugh maps) before fabricating silicon or universal NAND/NOR ICs.",
    keyMetrics: [
      { label: "Universal Gates", value: "NAND and NOR only" },
      { label: "Truth Table Rows", value: "2^n rows for n variables" },
      { label: "De Morgan's Theorems", value: "(A+B)'=A'·B' ; (A·B)'=A'+B'" },
      { label: "Half Adder", value: "S = A⊕B, C = A·B (1 XOR + 1 AND)" },
      { label: "Full Adder Carry", value: "C_out = A·B + C_in·(A⊕B)" },
      { label: "K-Map Group Sizes", value: "Powers of 2: 1, 2, 4, 8, 16" },
    ],
    howItWorks: [
      "Truth Table Enumeration: List all 2^n binary input combinations from 0 to 2^n - 1 and compute target output Y for each minterm.",
      "Algebraic Simplification: Apply Identity, Idempotent (A+A=A), Complement (A·A'=0), Absorption (A+AB=A), and De Morgan laws to strip redundant literals.",
      "Karnaugh Map (K-Map) Grouping: Arrange minterms in Gray-code order so adjacent cells differ by 1 bit; circle maximal power-of-2 rectangles (including wrap-around edges).",
      "Universal Gate Conversion: Replace NOT, AND, and OR gates strictly with NAND (or strictly with NOR) using double-negation bubbles to standardize chip manufacturing.",
      "Combinational Arithmetic: Combine XOR and AND gates into Half Adders (2 inputs) and cascade two Half Adders + OR gate into Full Adders (3 inputs including Carry-in).",
    ],
    types: [
      {
        name: "Basic Gates (AND, OR, NOT)",
        syntax: "Y = A·B  |  Y = A + B  |  Y = A'",
        description:
          "AND outputs 1 iff all inputs are 1; OR outputs 1 if at least one input is 1; NOT inverts the single input bit.",
      },
      {
        name: "Universal Gates (NAND & NOR)",
        syntax: "NAND: (A·B)'  |  NOR: (A + B)'",
        description:
          "Either NAND alone or NOR alone can construct every Boolean function (NOT, AND, OR, XOR) without other gate types.",
      },
      {
        name: "Derived Exclusive Gates (XOR & XNOR)",
        syntax: "XOR: A'B + AB' (inequality)  |  XNOR: AB + A'B' (equality)",
        description:
          "XOR outputs 1 when inputs differ (odd-1 parity detector); XNOR outputs 1 when inputs match (digital comparator).",
      },
      {
        name: "SOP vs POS Canonical Forms",
        syntax: "SOP: Sum of Minterms (1s)  |  POS: Product of Maxterms (0s)",
        description:
          "Sum of Products ORs together ANDed minterms where output is 1; Product of Sums ANDs together ORed maxterms where output is 0.",
      },
    ],
    overview:
      "Digital hardware achieves complex computation solely by cascading simple transistor switches into logic gates minimized via Boolean theorems and Karnaugh maps.",
    keyPrinciples: [
      "NAND and NOR are the ONLY two universal gates; AND, OR, XOR cannot produce inversion alone.",
      "Absorption Law A + A·B = A and Distributive Law A + B·C = (A+B)(A+C) eliminate redundant variables rapidly.",
      "In a K-Map, grouping 2^k adjacent 1-cells eliminates exactly k literals from that product term.",
      "Every 2-input XOR gate acts as a 1-bit parity checker and forms the Sum output of binary adders.",
    ],
    concepts: [
      {
        name: "De Morgan's First & Second Laws",
        formula: "(A + B)' = A' · B'   and   (A · B)' = A' + B'",
        explanation:
          "Break the complement bar and flip the operator (OR <-> AND). Essential for converting SOP expressions to NAND-only circuits.",
        examNote: "Proving De Morgan's laws using a 4-row truth table is one of the highest-frequency NEB Class 11 questions.",
      },
      {
        name: "Universal NAND Realization Counts",
        formula: "NOT=1 NAND | AND=2 NAND | OR=3 NAND | XOR=4 NAND",
        explanation:
          "Minimizing a gate count using NAND-only implementation reduces silicon area and propagation delay.",
      },
      {
        name: "Boolean Absorption & Consensus Laws",
        formula: "A + A'B = A + B  |  AB + A'C + BC = AB + A'C",
        explanation:
          "Reduces complex multi-gate paths without needing full truth-table expansion.",
      },
      {
        name: "Half Adder & Full Adder Equations",
        formula: "HA: S=A⊕B, C=AB  |  FA: S=A⊕B⊕Cin, Cout=AB + Cin(A⊕B)",
        explanation:
          "N Full Adders cascaded end-to-end form an n-bit Ripple Carry Adder inside the ALU.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "A+1=1; A·0=0; A+A'=1; A·A'=0; A''=A; A+AB=A; A+(B·C)=(A+B)(A+C)",
      complexityAndProtocols: "n-variable K-Map has 2^n cells ordered 00, 01, 11, 10 (Gray code)",
      realWorldApplications: "CPU Arithmetic Logic Units (ALUs), 7-segment BCD decoders, parity error checkers, and FPGA LUTs.",
    },
    architectureAndEdgeNotes:
      "Remember that Boolean OR distributes over AND: A + (B·C) = (A+B)·(A+C), which differs from ordinary high-school arithmetic where + never distributes over ×!",
    commonMistakes: [
      "Writing (A + B)' = A' + B': you MUST flip the + to · when splitting the complement bar.",
      "Labeling a K-map columns as 00, 01, 10, 11 instead of Gray code 00, 01, 11, 10.",
      "Grouping 3 or 6 cells in a K-map: group sizes must strictly be powers of two (1, 2, 4, 8).",
    ],
    quickFacts: [
      "George Boole published Boolean Logic in 1854; Claude Shannon linked it to switching circuits in 1937.",
      "An OR gate with all inputs inverted (bubbled OR) is electrically identical to a NAND gate.",
      "An AND gate with all inputs inverted (bubbled AND) is identical to a NOR gate.",
      "XNOR is also called the equivalence gate because Y = 1 whenever A == B.",
      "Full Adder = 2 Half Adders + 1 OR gate.",
    ],
  },
  {
    id: "operating-systems-scheduling",
    name: "Operating Systems, Kernel & Process Scheduling",
    domain: "Operating Systems & Web",
    gradeLevel: "Class 11",
    subtitle: "OS kernel, process states, FCFS/SJF/Round-Robin scheduling, deadlock & virtual memory",
    heroSyntax: "Turnaround Time = Completion - Arrival  |  Wait = Turnaround - Burst",
    image: CS_IMAGES.osWeb,
    whatIsIt:
      "An Operating System (OS) is system software acting as a resource manager and hardware abstraction layer between user applications and computer hardware—governing process scheduling, memory allocation, file systems, and I/O devices.",
    whereApplied:
      "Found in desktop/server OS kernels (Linux, Windows, macOS), mobile kernels (Android/iOS), real-time RTOS, and Class 11 NEB Operating Systems chapters.",
    purpose:
      "To maximize CPU utilization, fairness, and responsiveness across concurrent programs while isolating processes safely from crashing each other or hardware.",
    keyMetrics: [
      { label: "5 Process States", value: "New, Ready, Running, Waiting, Terminated" },
      { label: "Round Robin Quantum", value: "Preemptive fixed time slice (q ms)" },
      { label: "Coffman Deadlock Cond.", value: "4 conditions (all must hold)" },
      { label: "Page Fault Cause", value: "Virtual page not resident in RAM" },
      { label: "Thrashing Cause", value: "Excessive paging > real execution" },
      { label: "GUI vs CLI", value: "Graphical WIMP vs Command Shell" },
    ],
    howItWorks: [
      "Bootstrapping (BIOS/UEFI): Power-on self-test (POST) verifies hardware and loads the OS kernel from disk bootloader into protected RAM.",
      "Process Control Block (PCB) & Context Switch: Each running program gets a PCB storing PID, CPU registers, PC, and memory limits; context switching swaps PCBs rapidly for multitasking.",
      "CPU Scheduling: The short-term scheduler picks a Ready process using FCFS, Shortest Job First (SJF), Priority, or time-sliced Round Robin.",
      "Virtual Memory & Paging: Memory is split into fixed-size virtual pages mapped to physical RAM frames via a Page Table and MMU, swapping cold pages to disk.",
      "System Calls & Interrupts: User apps request disk/network I/O safely through kernel system calls (fork, exec, read, write) rather than touching hardware directly.",
    ],
    types: [
      {
        name: "Single-User vs Multi-User / Time-Sharing OS",
        syntax: "MS-DOS (Single) vs Linux/Unix (Multi-User Preemptive)",
        description:
          "Time-sharing allocates microsecond CPU slices across concurrent terminals so multiple users or apps run smoothly simultaneously.",
      },
      {
        name: "Preemptive vs Non-Preemptive Scheduling",
        syntax: "FCFS/SJF (Non-preemptive) vs Round Robin/SRTF (Preemptive)",
        description:
          "Preemptive schedulers forcibly pause a running process when its time quantum expires or a higher-priority interrupt arrives.",
      },
      {
        name: "Real-Time Operating System (RTOS)",
        syntax: "Hard RTOS (strict ms deadline) vs Soft RTOS (best-effort)",
        description:
          "Used in pacemakers, ABS braking, and robotics where deterministic worst-case latency is mandatory.",
      },
      {
        name: "Open-Source vs Proprietary OS",
        syntax: "Linux/Ubuntu/FreeBSD (GPL/BSD) vs Windows/macOS",
        description:
          "Open-source OS kernels allow inspecting, modifying, and redistributing source code freely.",
      },
    ],
    overview:
      "The OS kernel coordinates hardware concurrency—preventing starvation and deadlocks, abstracting physical sectors into hierarchical directories, and isolating user processes via virtual memory.",
    keyPrinciples: [
      "Turnaround Time = Completion Time - Arrival Time; Waiting Time = Turnaround Time - CPU Burst Time.",
      "Shortest Job First (SJF) gives the mathematically minimum average waiting time for a fixed set of jobs, though it risks starvation of long tasks.",
      "Deadlock occurs ONLY if all 4 Coffman conditions hold simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.",
      "Open-source Linux relies on a monolithic kernel with loadable modules and POSIX file/process permissions.",
    ],
    concepts: [
      {
        name: "CPU Scheduling Metrics & Convoy Effect",
        formula: "Throughput = Jobs / Time  |  Avg Wait = sum(W_i) / n",
        explanation:
          "In FCFS, short I/O tasks stuck behind one long CPU-bound job suffer the 'Convoy Effect', drastically raising average waiting time.",
        examNote: "NEB often asks the difference between Multiprogramming, Multitasking (time-sharing), and Multiprocessing (multi-core).",
      },
      {
        name: "Virtual Memory, Paging & Swapping",
        formula: "Logical Address -> MMU + Page Table -> Physical RAM Frame",
        explanation:
          "Allows programs larger than physical RAM to execute by loading only active pages on demand.",
      },
      {
        name: "4 Necessary Conditions for Deadlock",
        formula: "Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait",
        explanation:
          "Breaking any single condition (e.g., ordering resource locks to break circular wait) completely prevents deadlock.",
      },
      {
        name: "Directory & File System Operations",
        formula: "FAT32 / NTFS / ext4 / APFS (Inodes & Metadata)",
        explanation:
          "Organizes storage sectors into named files, permissions (rwx), timestamps, and hierarchical folders.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Linux permissions: chmod 755 (rwxr-xr-x) | r=4, w=2, x=1 | TAT = CT - AT",
      complexityAndProtocols: "Context Switch Overhead; Time Quantum q: too small -> high overhead, too large -> degrades to FCFS",
      realWorldApplications: "Linux cloud servers, Android mobile multitasking, Windows NT workstation kernel, and embedded aircraft RTOS.",
    },
    architectureAndEdgeNotes:
      "Do not confuse Multiprogramming (keeping multiple jobs in RAM so CPU never sits idle during I/O) with Multiprocessing (having 2+ physical CPU cores executing instructions in true parallel).",
    commonMistakes: [
      "Thinking Virtual Memory literally adds physical RAM speed: paging to SSD/HDD is orders of magnitude slower than DRAM.",
      "Confusing Kernel Space (privileged Ring 0 hardware access) with User Space (restricted app memory).",
      "Assuming Round Robin always minimizes average waiting time: SJF/SRTF gives lower average wait, while Round Robin minimizes response time.",
    ],
    quickFacts: [
      "Linus Torvalds released the first Linux kernel in 1991 under the GNU GPL license.",
      "POST (Power-On Self-Test) runs before the OS kernel boots.",
      "A Zombie process has finished execution but still holds an entry in the process table awaiting parent wait().",
      "GUI stands for Graphical User Interface (coined around Xerox PARC WIMP desktop concepts).",
      "Fragmentation: Internal fragmentation happens in fixed partitions/pages; External happens in variable contiguous allocation.",
    ],
  },
  {
    id: "multimedia-graphics-compression",
    name: "Multimedia Systems, Color Models & Compression",
    domain: "Operating Systems & Web",
    gradeLevel: "Class 11",
    subtitle: "Text, vector vs raster images, RGB/CMYK, audio sampling & lossy/lossless codecs",
    heroSyntax: "Uncompressed File Size = W * H * (ColorDepth/8) | Nyquist: f_s >= 2*f_max",
    image: "/images/computer-science/multimedia-graphics-compression.svg",
    whatIsIt:
      "Multimedia integrates multiple digital media forms—text, vector/raster graphics, sampled audio, video frames, and interactive animation—into synchronized digital streams using standardized color spaces and compression codecs.",
    whereApplied:
      "Applies to digital publishing, web streaming (H.264/MP4, WebP, SVG), e-learning platforms, medical imaging, and Class 11 NEB Multimedia unit.",
    purpose:
      "To capture, edit, synchronize, and compress rich audio-visual content so high-fidelity media transmits efficiently across finite storage and network bandwidth.",
    keyMetrics: [
      { label: "RGB Color Depth", value: "24-bit True Color (16.7M colors)" },
      { label: "CD Audio Sample Rate", value: "44.1 kHz, 16-bit Stereo" },
      { label: "Nyquist Sampling Theorem", value: "f_sample >= 2 * f_max" },
      { label: "Vector vs Raster", value: "SVG math paths vs Pixel grid" },
      { label: "Lossless Formats", value: "PNG, GIF, FLAC, ZIP, SVG" },
      { label: "Lossy Formats", value: "JPEG, MP3, AAC, MP4 (H.264)" },
    ],
    howItWorks: [
      "Digitization (ADC): Analog sound waves or light intensities are sampled at discrete intervals (e.g., 44,100 Hz) and quantized into binary integers (bit depth).",
      "Color Encoding: Screens mix additive Red-Green-Blue (RGB) light from (0,0,0) black to (255,255,255) white; printers apply subtractive Cyan-Magenta-Yellow-Key (CMYK) ink.",
      "Raster vs Vector Representation: Bitmaps store a fixed W×H pixel matrix (pixelating when zoomed), whereas Vector graphics store mathematical Bezier curves and coordinates (infinite zoom sharpness).",
      "Lossless Entropy Coding: Algorithms like Run-Length Encoding (RLE) and Huffman coding shrink redundant bits with zero quality loss (PNG/ZIP).",
      "Perceptual Lossy Compression: Codecs discard frequencies masked to human hearing (MP3/AAC) or high-frequency spatial detail (JPEG DCT) and temporal motion redundancy (MP4) for 10x–50x smaller files.",
    ],
    types: [
      {
        name: "Bitmap / Raster vs Vector Graphics",
        syntax: "Raster: JPG/PNG/BMP (dpi/ppi) | Vector: SVG/AI/EPS (math paths)",
        description:
          "Photographs require raster pixel grids; crisp logos, diagrams, and typography scale cleanly at any screen DPI as vectors.",
      },
      {
        name: "RGB (Additive) vs CMYK (Subtractive)",
        syntax: "RGB -> Monitors/TVs (White=255,255,255) | CMYK -> Offset Print",
        description:
          "RGB adds light primaries toward white; CMYK subtracts reflected light from paper using pigments plus Black (Key) ink.",
      },
      {
        name: "MIDI vs Sampled Digital Audio (WAV/MP3)",
        syntax: "MIDI: Symbolic note events (~KB) | WAV/MP3: Recorded waveform",
        description:
          "MIDI stores instrument note/pitch/duration instructions tiny in size; WAV/MP3 store actual acoustic waveforms.",
      },
      {
        name: "Linear vs Non-Linear Multimedia",
        syntax: "Cinema (Linear passive) vs Video Games/Web Atlas (Non-linear)",
        description:
          "Non-linear interactive media lets users navigate chapters, scrub timelines, and trigger branching simulations.",
      },
    ],
    overview:
      "Digital multimedia trades raw bit-size against human perceptual thresholds using Nyquist sampling, additive/subtractive color models, and vector vs raster compression.",
    keyPrinciples: [
      "Nyquist Theorem: Sampling frequency must be at least twice the highest audio frequency (e.g., 44.1 kHz > 2 × 20 kHz human hearing limit) to prevent aliasing.",
      "Lossless compression allows bit-for-bit original reconstruction; lossy compression permanently drops imperceptible detail for much higher compression ratios.",
      "GIF supports up to 256 indexed colors (8-bit) and frame animation; PNG supports 24-bit color plus smooth alpha transparency.",
      "Frame rates above 24–30 fps trigger persistence of vision for smooth continuous video motion.",
    ],
    concepts: [
      {
        name: "Uncompressed Image & Audio Size Math",
        formula: "Image Bytes = W * H * (bpp/8)  |  Audio Bitrate = f_s * bitDepth * channels",
        explanation:
          "A 1920×1080 24-bit (3-byte) image takes ~6.22 MB raw; stereo 44.1 kHz 16-bit audio streams at 1,411.2 kbps.",
        examNote: "NEB frequently asks to distinguish PNG (lossless + alpha) from JPEG (lossy photographic compression).",
      },
      {
        name: "Tweening & Keyframe Animation",
        formula: "Keyframes (Start/End) -> In-between interpolation frames",
        explanation:
          "Animators define major pose keyframes while software interpolates smooth intermediate motion frames.",
      },
      {
        name: "Video Inter-Frame Compression (I/P/B Frames)",
        formula: "I-frame (Full) + P-frame (Delta motion) -> H.264/H.265",
        explanation:
          "Instead of saving 30 full JPEG pictures per second, MP4 encodes only moving macroblock differences between frames.",
      },
      {
        name: "Hypermedia & Synchronization",
        formula: "Hypertext + Multimedia = Linked Audio/Video/SVG Web Experience",
        explanation:
          "Links interactive text nodes seamlessly with audio narration, video captions, and graphics.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "24-bit RGB = 2^24 = 16,777,216 colors; 1411 kbps CD Audio ≈ 10 MB/min raw",
      complexityAndProtocols: "Compression ratio = Uncompressed Size / Compressed Size; Lossy (JPEG/MP3) vs Lossless (PNG/FLAC)",
      realWorldApplications: "SVG web atlases, adaptive HLS/DASH video streaming, print CMYK prepress, and digital audio workstations.",
    },
    architectureAndEdgeNotes:
      "Always design print brochures in CMYK and screen UI/web graphics in RGB; bright neon RGB blues and greens cannot be reproduced identically by CMYK printer ink gamuts.",
    commonMistakes: [
      "Thinking JPEG is lossless: repeated JPEG re-saves progressively degrade edges with compression artifacts.",
      "Assuming SVG is a pixel bitmap: SVG is XML-based mathematical vector instructions.",
      "Forgetting to multiply by number of channels (2 for stereo) when calculating audio bitrate.",
    ],
    quickFacts: [
      "TIFF and RAW formats preserve sensor camera data for non-destructive editing.",
      "Alpha channel adds 8 bits of per-pixel opacity (making RGBA 32 bits total).",
      "Lossless PNG uses the DEFLATE (LZ77 + Huffman) algorithm.",
      "24 fps is cinema standard; 60 fps is standard smooth UI and gaming motion.",
      "DPI (Dots Per Inch) governs physical print density; PPI governs screen pixel density.",
    ],
  },
  {
    id: "web-tech-html-css",
    name: "Web Technology I: HTML5 Semantic & CSS3",
    domain: "Operating Systems & Web",
    gradeLevel: "Class 11",
    subtitle: "HTML5 DOM structure, semantic tags, forms, CSS Box Model, Specificity, Flexbox & Grid",
    heroSyntax: "Box Width = Content + Padding + Border (+ Margin outside) | #id > .class > tag",
    image: "/images/computer-science/web-tech-html-css.svg",
    whatIsIt:
      "HTML5 (HyperText Markup Language) defines the structural semantic skeleton and Document Object Model (DOM) of webpages, while CSS3 (Cascading Style Sheets) controls layout, typography, colors, Box Model geometry, and responsive breakpoints.",
    whereApplied:
      "Forms the presentation layer of all web applications, browsers, and Class 11 NEB Web Technology I HTML/CSS markup & practical exams.",
    purpose:
      "To separate semantic document structure (HTML) cleanly from responsive visual presentation (CSS) for accessibility, SEO, and multi-device rendering.",
    keyMetrics: [
      { label: "CSS Specificity Order", value: "Inline > #ID > .Class > Element" },
      { label: "CSS Box Model", value: "Content -> Padding -> Border -> Margin" },
      { label: "box-sizing: border-box", value: "Width includes padding + border" },
      { label: "Flexbox vs Grid", value: "1D Axis vs 2D Rows+Columns" },
      { label: "Semantic Landmarks", value: "<header>, <nav>, <main>, <article>" },
      { label: "Form HTTP Methods", value: "GET (URL query) vs POST (Body)" },
    ],
    howItWorks: [
      "HTML Parsing & DOM Tree: The browser parses opening/closing HTML elements (<html>, <head>, <body>) into a live hierarchical tree of DOM nodes.",
      "CSSOM & Cascade Resolution: External, internal, and inline stylesheets merge into the CSSOM; conflicts resolve by importance, selector specificity, and source order.",
      "Box Model Layout Calculation: Every HTML element renders as a rectangular box consisting of inner content, padding, border, and outer collapsing margin.",
      "Modern Layout Engines: Flexbox aligns elements along a primary/cross axis (justify-content / align-items), while CSS Grid maps explicit 2D track grids.",
      "Responsive Media Queries: Rules like @media (max-width: 768px) adapt multi-column desktop grids cleanly onto narrow mobile viewports.",
    ],
    types: [
      {
        name: "Paired Container vs Empty (Void) Tags",
        syntax: "<p>Text</p>, <table>...</table>  vs  <br>, <hr>, <img>, <input>",
        description:
          "Container tags wrap child content with start/end tags, whereas void elements are self-contained without closing tags.",
      },
      {
        name: "3 Ways to Include CSS",
        syntax: "External (<link>) | Internal (<style>) | Inline (style=\"...\")",
        description:
          "External .css files maximize browser caching and maintainability across hundreds of pages; inline styles have highest cascade override.",
      },
      {
        name: "HTML Tables & Colspan / Rowspan",
        syntax: "<table><thead><tr><th>..</th></tr></thead><tbody><td rowspan=\"2\">..</td></tbody></table>",
        description:
          "rowspan merges cells vertically across rows; colspan merges cells horizontally across columns.",
      },
      {
        name: "Block vs Inline vs Inline-Block Elements",
        syntax: "Block: <div>, <p>, <section> | Inline: <span>, <a>, <strong>",
        description:
          "Block elements start on a new line taking 100% available width; inline elements flow inside text ignoring vertical margin/height.",
      },
    ],
    overview:
      "HTML5 semantic markup paired with CSS3 Box Model, Flexbox, and Grid delivers accessible, fast-loading, responsive web interfaces without presentational clutter.",
    keyPrinciples: [
      "Always pair <label for=\"id\"> with form <input id=\"id\"> for screen-reader accessibility and larger click targets.",
      "External CSS stylesheets are best practice for multi-page consistency and clean separation of concerns.",
      "In CSS Flexbox, justify-content aligns along the main axis, whereas align-items aligns along the perpendicular cross axis.",
      "Use GET forms for idempotent search queries and POST forms for passwords, uploads, or database mutations.",
    ],
    concepts: [
      {
        name: "HTML5 Semantic Structure & SEO",
        formula: "<header> <nav> <main> <article> <aside> <footer>",
        explanation:
          "Replaces generic nested <div> soup with meaningful landmarks understood by search engines and assistive screen readers.",
        examNote: "NEB practicals regularly test creating HTML forms with radio buttons, checkboxes, <select>, and table rowspan/colspan.",
      },
      {
        name: "CSS Specificity Weighting",
        formula: "Inline (1,0,0,0) > #id (0,1,0,0) > .class/:hover (0,0,1,0) > tag (0,0,0,1)",
        explanation:
          "When multiple rules match an element, the selector with higher specificity tuple wins regardless of stylesheet order.",
      },
      {
        name: "HTML Lists (<ol>, <ul>, <dl>)",
        formula: "<ul> unordered bullets | <ol type='1|A|i'> ordered | <dl><dt><dd> definition",
        explanation:
          "Three native list structures allow nested outlines, navigation menus, and glossaries.",
      },
      {
        name: "Hyperlinks & Relative/Absolute URLs",
        formula: "<a href='...' target='_blank' rel='noopener noreferrer'>",
        explanation:
          "Connects documents hypertextually across paths, page #anchor IDs, or external origins.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "<!DOCTYPE html>; <meta charset='UTF-8'>; display: flex | grid; grid-template-columns: repeat(3, 1fr);",
      complexityAndProtocols: "DOM Render Pipeline: Parse HTML -> Parse CSS -> Render Tree -> Layout (Reflow) -> Paint -> Composite",
      realWorldApplications: "Responsive SaaS landing pages, accessible government/education portals, forms, and print stylesheets.",
    },
    architectureAndEdgeNotes:
      "By default (content-box), width: 200px + padding: 20px + border: 2px yields a 244px total box! Always set box-sizing: border-box so declared widths match visual box widths.",
    commonMistakes: [
      "Using <table> tags for overall page layout instead of CSS Flexbox/Grid.",
      "Reusing the same id attribute on multiple elements (id must be unique per document; use class for multiples).",
      "Forgetting name attributes on <input type='radio'> groups, causing multiple radio buttons to stay selected at once.",
    ],
    quickFacts: [
      "<!DOCTYPE html> switches browsers into modern Standards Mode instead of legacy Quirks Mode.",
      "Heading levels run <h1> (largest/highest semantic rank) down to <h6>.",
      "The alt attribute on <img> is essential for accessibility and displays when an image fails to load.",
      "Margin collapses vertically between adjacent sibling block elements, taking max(m1, m2).",
      "Tim Berners-Lee invented HTML and HTTP at CERN in 1989–1991.",
    ],
  },
  {
    id: "web-tech-js-php",
    name: "Web Technology II: JavaScript, PHP & MySQL",
    domain: "Operating Systems & Web",
    gradeLevel: "Class 12",
    subtitle: "Client-side DOM & ES6 events vs Server-side PHP $_GET/$_POST, sessions & mysqli",
    heroSyntax: "JS (Browser DOM) <-> HTTP Request/JSON <-> PHP ($conn = mysqli_connect(...))",
    image: "/images/computer-science/web-tech-js-php.svg",
    whatIsIt:
      "Web Technology II bridges interactive client-side JavaScript running inside the user's browser with server-side scripting (PHP) executing on the web server to validate data, manage sessions, and persist records in MySQL.",
    whereApplied:
      "Full-stack dynamic websites, form validation, asynchronous AJAX/Fetch APIs, login authentication, and NEB Class 12 Group B/C Web Technology II programming.",
    purpose:
      "To build secure, responsive full-stack web applications where client scripts provide instant UX feedback while server scripts enforce security and database integrity.",
    keyMetrics: [
      { label: "Client-Side Language", value: "JavaScript (runs in browser)" },
      { label: "Server-Side Language", value: "PHP (runs on Apache/Nginx)" },
      { label: "JS Equality", value: "=== strict (type + value) vs ==" },
      { label: "PHP Superglobals", value: "$_GET, $_POST, $_SESSION, $_COOKIE" },
      { label: "MySQL Extension", value: "mysqli / PDO (Prepared Statements)" },
      { label: "jQuery Selector", value: "$('#id').click(...) / $('.cls')" },
    ],
    howItWorks: [
      "Client Event & DOM Mutation: JavaScript attaches listeners (addEventListener('click', ...)) and reads or updates elements via document.getElementById() or querySelector().",
      "Client-Side Form Validation: Before submission, JS verifies non-empty fields, email regex, and password length immediately without network round-trips.",
      "HTTP Request & Asynchronous Fetch: Browser sends form payloads via GET (URL query string) or POST (encrypted HTTPS body) to a .php endpoint.",
      "Server-Side PHP Processing: The web server invokes the PHP interpreter, reads $_POST/$_GET or $_SESSION, re-validates inputs securely, and queries MySQL.",
      "Dynamic Response Generation: PHP returns rendered HTML or JSON via json_encode(), and closing tags or prepared statements finalize the DB transaction cleanly.",
    ],
    types: [
      {
        name: "Client-Side vs Server-Side Scripting",
        syntax: "Client: JS (Visible source, fast UX) | Server: PHP/Node (Hidden code, DB access)",
        description:
          "Client validation improves UX but can be bypassed via DevTools; server-side PHP validation is mandatory for real security.",
      },
      {
        name: "PHP $_GET vs $_POST Superglobals",
        syntax: "$_GET['q'] (URL, bookmarkable, ~2KB limit) | $_POST['pass'] (Body, secure)",
        description:
          "Use $_GET for search/filters and $_POST for login credentials, file uploads, and database inserts/updates.",
      },
      {
        name: "Cookies vs PHP Sessions",
        syntax: "setcookie() -> Browser storage | $_SESSION['user'] -> Server storage + ID cookie",
        description:
          "Cookies live on the user's browser (4 KB max, tamper-risk); Sessions store sensitive login state safely on the server via session_start().",
      },
      {
        name: "Synchronous Page Reload vs AJAX / Fetch API",
        syntax: "fetch('/api/data.php').then(r => r.json())",
        description:
          "Asynchronous JavaScript updates portions of a page dynamically with JSON data without reloading the entire HTML document.",
      },
    ],
    overview:
      "Dynamic web systems pair browser-side JavaScript DOM manipulation and Fetch calls with server-side PHP sessions and parameterized MySQL queries.",
    keyPrinciples: [
      "Always use strict equality === in JavaScript to avoid silent type-coercion bugs like '5' == 5 or '' == 0.",
      "Call session_start() at the very top of every PHP script before outputting any HTML when reading or writing $_SESSION.",
      "Never concatenate raw $_POST inputs into SQL strings; always use prepared statements (mysqli_prepare) to stop SQL Injection.",
      "Validate forms on BOTH client (fast feedback) and server (non-bypassable security).",
    ],
    concepts: [
      {
        name: "JavaScript DOM & Event Handling",
        formula: "document.querySelector('#btn').addEventListener('click', fn)",
        explanation:
          "Allows JavaScript to respond to user clicks, keypresses, and form submits dynamically without page refresh.",
        examNote: "NEB Class 12 often asks you to write JS validation for form fields or PHP code to insert/display MySQL table rows.",
      },
      {
        name: "PHP-MySQL Connection & Query Workflow",
        formula: "mysqli_connect(host, user, pass, db) -> mysqli_prepare / execute -> mysqli_close",
        explanation:
          "Establishes a link to the MySQL daemon, binds parameters safely, fetches associative rows via mysqli_fetch_assoc(), and closes handles.",
      },
      {
        name: "JavaScript var, let & const Scope",
        formula: "const (block, immutable binding) | let (block) | var (function-hoisted)",
        explanation:
          "Prefer const by default and let for loop counters; avoid var to prevent accidental hoisting leaks.",
      },
      {
        name: "jQuery & JSON Data Interchange",
        formula: "JSON.stringify(obj) <-> JSON.parse(str)  |  PHP json_encode($arr)",
        explanation:
          "Lightweight key-value text format connecting JavaScript frontends cleanly with PHP/Python/Node backends.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "<?php $conn = new mysqli('localhost','root','','school'); $stmt = $conn->prepare('SELECT * FROM users WHERE id=?'); ?>",
      complexityAndProtocols: "Stateless HTTP augmented by Cookie/Session tokens; Asynchronous Event Loop + Promises in JS",
      realWorldApplications: "Interactive student portals, e-commerce carts, REST JSON APIs, CMS platforms (WordPress), and login workflows.",
    },
    architectureAndEdgeNotes:
      "Browser JavaScript CANNOT directly open a raw TCP connection to a MySQL database for security reasons—your database credentials would be exposed to every visitor! Always route DB operations through server-side PHP/Node APIs.",
    commonMistakes: [
      "Calling session_start() AFTER echo or HTML whitespace in PHP, triggering 'headers already sent' warnings.",
      "Using assignment = instead of comparison === inside an if condition in JS or PHP.",
      "Using deprecated mysql_connect() instead of mysqli_connect() or PDO (removed in PHP 7+).",
    ],
    quickFacts: [
      "PHP stands for 'PHP: Hypertext Preprocessor' (originally Personal Home Page by Rasmus Lerdorf, 1994).",
      "JavaScript was created in 10 days by Brendan Eich in 1995 (standardized as ECMAScript).",
      "PHP variables always start with $, and statements end with semicolons (;).",
      "innerHTML parses HTML tags, whereas textContent inserts safe plain text preventing XSS.",
      "HTTP status 200 = OK, 302 = Redirect, 404 = Not Found, 500 = Internal Server Error.",
    ],
  },
  {
    id: "computer-generations-software-translators",
    name: "Computer Generations, Hardware Peripherals & Translators",
    domain: "Architecture & Logic",
    gradeLevel: "Class 11",
    subtitle: "1st–5th generations, Analog/Digital/Hybrid, I/O devices & Compiler vs Interpreter",
    heroSyntax: "Source Code (.c/.py) -> [Assembler / Compiler / Interpreter] -> Machine Code (0/1)",
    image: CS_IMAGES.generationsTranslators,
    whatIsIt:
      "Covers the historical hardware evolution of digital computers across five generations (Vacuum Tubes to ULSI/AI), computer classification by size and signal type, input/output hardware peripherals, and system language translators (Assembler, Compiler, Interpreter).",
    whereApplied:
      "Foundation unit of NEB Class 11 Computer System & Software Concepts (Unit 1 & Unit 3), hardware troubleshooting, and compiler vs interpreter design.",
    purpose:
      "To understand how physical computing components scaled exponentially in speed and miniaturization while software translators bridged human-readable code to raw CPU binary.",
    keyMetrics: [
      { label: "5 Computer Generations", value: "Tube -> Transistor -> IC -> VLSI -> AI" },
      { label: "Compiler Output", value: "Entire program -> Object/EXE file" },
      { label: "Interpreter Execution", value: "Line-by-line (no saved .exe)" },
      { label: "Assembler Input", value: "Mnemonic Assembly (MOV, ADD)" },
      { label: "Impact vs Non-Impact", value: "Dot-Matrix (Hammer) vs Laser/Inkjet" },
      { label: "FOSS License", value: "Free & Open Source (e.g., GNU GPL)" },
    ],
    howItWorks: [
      "Hardware Miniaturization: Switching speed jumped from milliseconds (1st Gen Vacuum Tubes) and microseconds (2nd Gen Transistors) to nanoseconds (3rd Gen SSI/MSI ICs) and picoseconds (4th Gen VLSI Microprocessors).",
      "Peripheral Input Capture: Keyboards, optical scanners, MICR (bank checks), OMR (MCQ answer sheets!), and biometric sensors convert physical inputs into digital bitstreams.",
      "Hardcopy & Softcopy Output: Monitors (LCD/OLED LED matrices) render volatile softcopy, while Laser printers (electrostatic toner + drum), Inkjet (nozzle droplets), and Dot-Matrix (pins striking ribbon) produce hardcopy.",
      "Compiler Translation: Reads the ENTIRE high-level source file, checks all syntax errors together, generates a fast standalone binary machine executable, and requires zero runtime translator afterward.",
      "Interpreter Execution: Translates and executes source statements line-by-line immediately (stopping on the first syntax error), trading raw runtime speed for interactive debugging and portability.",
    ],
    types: [
      {
        name: "1st to 5th Computer Generations",
        syntax: "1G: Vacuum Tube | 2G: Transistor | 3G: IC | 4G: VLSI Microprocessor | 5G: ULSI/AI",
        description:
          "Each generation reduced power consumption, heat, and floor space while multiplying processing speed, RAM density, and programming abstraction.",
      },
      {
        name: "Analog, Digital & Hybrid Computers",
        syntax: "Analog (Continuous voltage) | Digital (Discrete 0/1) | Hybrid (ECG/ICU)",
        description:
          "Hybrid systems combine analog sensors for continuous real-world waveforms with digital CPUs for high-precision calculation and display.",
      },
      {
        name: "Size Taxonomy (Super, Mainframe, Mini, Micro)",
        syntax: "Supercomputer (FLOPS) > Mainframe (Banks) > Minicomputer > Microcomputer (PC)",
        description:
          "Supercomputers simulate weather and nuclear physics in PetaFLOPS; Mainframes handle millions of concurrent banking/airline transactions.",
      },
      {
        name: "System vs Application vs Utility Software",
        syntax: "System (OS, Drivers, Compilers) | Utility (Antivirus, Backup) | App (Office, CAD)",
        description:
          "System software runs the hardware platform itself; utility software tunes/protects it; application software solves user tasks.",
      },
    ],
    overview:
      "Understanding computer generations, optical/magnetic input sensors, printer technologies, and compiler/interpreter translation completes the Class 11 hardware-to-software stack.",
    keyPrinciples: [
      "Compiler translates the whole program at once and creates a fast standalone binary (C, C++, Rust); Interpreter runs line-by-line without saving machine code (Python, PHP, JS engines use JIT hybrids).",
      "Assembler converts low-level Assembly mnemonics (like ADD, JMP) directly 1-to-1 into machine opcodes.",
      "OMR (Optical Mark Recognition) reads dark pencil/pen bubbles on NEB/IOE MCQ sheets; MICR (Magnetic Ink Character Recognition) authenticates bank cheque numbers.",
      "Open Source (FOSS) software grants freedom to inspect, modify, and redistribute source code, unlike closed-source Proprietary commercial licenses.",
    ],
    concepts: [
      {
        name: "Compiler vs Interpreter Trade-Offs",
        formula: "Compiler: Slow compile, Fast run, Batch errors | Interpreter: Instant start, Slower run",
        explanation:
          "Compilers optimize machine code globally before execution; interpreters ease debugging by halting immediately at the offending line.",
        examNote: "Distinguishing Compiler vs Interpreter and listing the 5 Generations with switching components are guaranteed NEB Class 11 5-mark questions.",
      },
      {
        name: "Machine vs Assembly vs High-Level (3GL/4GL)",
        formula: "1GL Binary (Fastest, Non-portable) < 2GL Mnemonic < 3GL C/Java < 4GL SQL",
        explanation:
          "Higher-generation languages boost programmer productivity and CPU portability across x86/ARM hardware.",
      },
      {
        name: "Linker & Loader Functions",
        formula: "Object Files (.o) + Libraries -> [Linker] -> Executable -> [Loader] -> RAM",
        explanation:
          "The Linker stitches compiled modules and standard libraries (like stdio.h) together; the OS Loader maps the final binary into RAM for execution.",
      },
      {
        name: "Impact vs Non-Impact Printers",
        formula: "Impact (Dot-Matrix, Daisy-Wheel) vs Non-Impact (Laser, Inkjet, Thermal)",
        explanation:
          "Impact printers physically strike an ink ribbon (noisy, supports multi-part carbon copies); Laser printers fuse powdered toner via heat/fuser rollers quietly at high ppm.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "FLOPS = Floating Point Operations Per Second; PPM = Pages Per Minute; DPI = Dots Per Inch",
      complexityAndProtocols: "Moore's Law: Transistor density on silicon roughly doubled every ~18–24 months",
      realWorldApplications: "GCC C compiler, Python interpreter, OMR exam grading machines, bank MICR scanners, and laser office printers.",
    },
    architectureAndEdgeNotes:
      "Remember that Charles Babbage designed the Analytical Engine (1837) as the mechanical ancestor of modern computers, Ada Lovelace wrote the first algorithm for it, and ENIAC (1945) pioneered electronic 1st-generation Vacuum Tube computing.",
    commonMistakes: [
      "Thinking an Interpreter saves a compiled .exe file on disk: pure interpreters translate directly into CPU actions on the fly.",
      "Confusing Freeware (zero price, closed source code) with Open-Source Software (source code open to inspect and modify under MIT/GPL).",
      "Saying 4th Generation computers introduced Integrated Circuits (ICs): ICs arrived in 3rd Generation; 4th Generation introduced VLSI Microprocessors (Intel 4004).",
    ],
    quickFacts: [
      "Intel 4004 (1971) was the world's first commercial single-chip 4-bit microprocessor.",
      "MICR ink contains iron oxide particles read magnetically even over stamps or smudges.",
      "Plotters draw continuous vector line art on large architectural blueprints using moving pens.",
      "Device Drivers are specialized system programs translating OS requests into hardware-specific controller signals.",
      "Firmware (BIOS/UEFI) resides permanently in Flash/ROM chips on the motherboard.",
    ],
  },
  {
    id: "application-packages-spreadsheet",
    name: "Application Packages: Word, Spreadsheet & Presentation",
    domain: "Operating Systems & Web",
    gradeLevel: "Class 11",
    subtitle: "Mail Merge, Spreadsheet A1/$A$1 references, SUM/IF/VLOOKUP formulas & Slide Master",
    heroSyntax: "=IF(B2>=40, \"Pass\", \"Fail\")  |  =SUM($B$2:B10)  |  =VLOOKUP(key, range, col, FALSE)",
    image: CS_IMAGES.applicationSpreadsheet,
    whatIsIt:
      "Application Packages encompass office productivity suites—Word Processors (document authoring & Mail Merge), Electronic Spreadsheets (cell formulas, referencing & data charts), and Presentation Software (Slide Masters, multimedia & visual storytelling).",
    whereApplied:
      "Mandatory NEB Class 11 Unit 4 theory & practical lab exams (MS Word/LibreOffice Writer, Excel/Calc, PowerPoint/Impress) plus real-world engineering/accounting workflows.",
    purpose:
      "To author structured documents automatically, model dynamic numerical formulas with zero manual recalculation errors, and communicate insights through clean visual decks.",
    keyMetrics: [
      { label: "Relative Reference", value: "A1 (shifts row & col on copy)" },
      { label: "Absolute Reference", value: "$A$1 (locked row & col)" },
      { label: "Mixed Reference", value: "$A1 (col lock) or A$1 (row lock)" },
      { label: "Conditional Formula", value: "=IF(cond, true_val, false_val)" },
      { label: "Mail Merge Parts", value: "Main Document + Data Source" },
      { label: "Slide Layout Control", value: "Slide Master (Global theme/footer)" },
    ],
    howItWorks: [
      "Word Styles & TOC Automation: Applying semantic Heading 1/2/3 styles lets the word processor generate a clickable Table of Contents (TOC) and keep consistent typography globally.",
      "Mail Merge Pipeline: Combines one template Main Document (with <<Name>>, <<Marks>> merge fields) with a tabular Data Source (Excel/CSV) to batch-generate hundreds of personalized letters or certificates.",
      "Spreadsheet Formula Dependency Graph: Cells store expressions starting with '='; editing any upstream input cell automatically cascades updates through SUM(), AVERAGE(), IF(), and linked charts.",
      "Cell Reference Locking ($): Prefixing column letter or row number with '$' freezes that axis when dragging AutoFill across rows/columns (e.g., tax rate =$D$1).",
      "Presentation Master Inheritance: Editing logos, fonts, and footers inside the Slide Master updates all slides simultaneously while keeping per-slide Animations clean.",
    ],
    types: [
      {
        name: "Relative vs Absolute vs Mixed Cell Referencing",
        syntax: "Relative: B2*C2 | Absolute: B2*$F$1 | Mixed: $A2*B$1",
        description:
          "Mastering the '$' anchor prevents broken formulas when filling multiplication tables, VAT tax sheets, or commission columns across hundreds of rows.",
      },
      {
        name: "Core Spreadsheet Functions",
        syntax: "SUM() · AVERAGE() · MAX() · MIN() · COUNT() · COUNTIF() · IF() · VLOOKUP()",
        description:
          "COUNT() counts numeric cells only, COUNTA() counts all non-empty cells, and IF() supports nested grading slabs (A+, A, B+).",
      },
      {
        name: "Word Page Layout & Section Breaks",
        syntax: "Page Break (Ctrl+Enter) vs Section Break (Next Page/Continuous)",
        description:
          "Section breaks allow mixing Portrait and Landscape pages or changing header numbering inside the same document.",
      },
      {
        name: "Presentation Transitions vs Object Animations",
        syntax: "Slide Transition (Between slides) vs Animation (On-slide elements)",
        description:
          "Transitions control how a new slide enters; animations sequence bullet points, charts, or diagrams inside a single slide.",
      },
    ],
    overview:
      "Office suites automate repetitive formatting via Styles, Mail Merge, dynamic spreadsheet dependency formulas ($A$1), Pivot/chart summaries, and Slide Masters.",
    keyPrinciples: [
      "Every spreadsheet formula MUST begin with an equals sign (=); precedence follows PEMDAS/BODMAS.",
      "F4 keyboard shortcut cycles a cell reference cleanly through A1 -> $A$1 -> A$1 -> $A1 when editing Excel/Calc formulas.",
      "Mail Merge requires two distinct inputs: the static Main Document containing merge placeholders and the structured Data Source table.",
      "Charts map tabular series visually: Bar/Column compares categories, Line tracks time trends, and Pie shows percentage share totaling 100%.",
    ],
    concepts: [
      {
        name: "Excel Formula & IF-Nesting Evaluation",
        formula: "=IF(C2>=80, \"Distinction\", IF(C2>=60, \"First\", \"Pass\"))",
        explanation:
          "Evaluates conditions strictly left-to-right and returns the value of the first true branch.",
        examNote: "NEB Class 11 practically tests calculating Total, Percentage, Result (using AND/IF across all subjects >= 35), and Rank/Grade in spreadsheets.",
      },
      {
        name: "VLOOKUP & Conditional Aggregation",
        formula: "=VLOOKUP(lookup_val, table_array, col_idx, FALSE)  |  =COUNTIF(B2:B50, \">=40\")",
        explanation:
          "Looks up matching IDs in reference tables (FALSE enforces exact match) or counts rows meeting a text/numeric criterion.",
      },
      {
        name: "Word Processor Productivity Tools",
        formula: "Track Changes + Comments + Footnotes/Endnotes + Header/Footer + Mail Merge",
        explanation:
          "Footnotes appear at the bottom of the current page; Endnotes appear together at the end of a section or entire document.",
      },
      {
        name: "Spreadsheet Error Codes (#REF!, #DIV/0!, #VALUE!, #NAME?)",
        formula: "#DIV/0! (Divide by 0) | #NAME? (Typo in function) | #VALUE! (Text in math)",
        explanation:
          "Diagnosing error tokens pinpoints missing cells, misspelled formula names, or wrong argument types immediately.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "=SUM(A1:A10); =IF(AND(B2>=35,C2>=35),\"Pass\",\"Fail\"); =SUMIF(range, criteria, sum_range)",
      complexityAndProtocols: "Keyboard Shortcuts: Ctrl+C/V/X · Ctrl+Z (Undo) · F4 (Lock $) · Ctrl+Enter (Page Break) · F5 (Slideshow)",
      realWorldApplications: "School mark-sheet ledgers, payroll VAT invoices, automated Mail Merge admit cards, and research theses.",
    },
    architectureAndEdgeNotes:
      "If a spreadsheet cell shows '#######', the formula is NOT broken—the column is simply too narrow to display the formatted number or date! Double-click the column header border to auto-fit width.",
    commonMistakes: [
      "Forgetting $ in $B$1 when dragging a percentage/tax formula down 20 rows, causing #VALUE! or zero outputs.",
      "Using COUNT() expecting it to count text names: COUNT() only counts numbers; use COUNTA() for text/mixed non-empty cells.",
      "Omitting the 4th parameter FALSE (exact match) in VLOOKUP(), which causes wrong approximate matches on unsorted IDs.",
    ],
    quickFacts: [
      "A single Excel worksheet supports 1,048,576 rows and 16,384 columns (XFD).",
      "PivotTables summarize thousands of raw transaction rows dynamically via drag-and-drop grouping.",
      "Portrait orientation is taller than wide; Landscape is wider than tall (ideal for wide tables).",
      "Ctrl + Shift + Enter (legacy) or dynamic spill enters array formulas across ranges.",
      "Slide Sorter view shows miniature thumbnails of all slides for easy reordering and timing.",
    ],
  },
];
