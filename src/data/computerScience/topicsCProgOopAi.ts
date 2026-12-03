import type { CsTopic } from "./types";
import { CS_IMAGES } from "../../assets/assetPaths";

export const CS_PROG_OOP_AI_TOPICS: CsTopic[] = [
  {
    id: "algorithms-flowcharts-logic",
    name: "Algorithms, Flowcharts, Pseudocode & Dry-Run Logic",
    domain: "C Programming & Pointers",
    gradeLevel: "Class 11",
    subtitle: "Flowchart symbols, pseudocode design, dry-run trace tables, errors & Big-O search",
    heroSyntax: "Input -> Process -> Decision? -> Loop/Branch -> Output (O(1) < O(log n) < O(n) < O(n^2))",
    image: CS_IMAGES.algorithmsFlowchart,
    whatIsIt:
      "Programming Logic & Problem Solving is the language-independent engineering phase before coding—specifying step-by-step finite Algorithms, visual Flowcharts, structured Pseudocode, Dry-Run variable trace tables, and error taxonomy.",
    whereApplied:
      "NEB Class 11 Unit 5 (Programming Concepts & Logics), algorithm design interviews, software architecture specs, and debugging exam traces.",
    purpose:
      "To verify correctness, termination, edge cases, and asymptotic efficiency on paper BEFORE writing C, Python, or JavaScript implementation lines.",
    keyMetrics: [
      { label: "5 Algorithm Properties", value: "Input, Output, Definite, Finite, Effective" },
      { label: "Flowchart Decision", value: "Diamond (1 entry, 2 True/False exits)" },
      { label: "Flowchart I/O & Process", value: "Parallelogram (I/O) & Rectangle (Step)" },
      { label: "3 Error Categories", value: "Syntax, Logical (Semantic), Runtime" },
      { label: "Linear vs Binary Search", value: "O(N) unsorted vs O(log N) sorted" },
      { label: "Bubble / Selection Sort", value: "O(N^2) comparisons worst-case" },
    ],
    howItWorks: [
      "Problem Specification & Decomposition: Define exact valid inputs, boundary constraints (e.g., n >= 0, empty input), and expected output invariants.",
      "Flowchart Diagramming: Connect Oval (Start/Stop), Parallelogram (READ/PRINT), Rectangle (assignments), Diamond (branching conditions), and Arrow flowlines cleanly.",
      "Pseudocode Drafting: Express sequence, selection (IF-THEN-ELSE), and iteration (WHILE / FOR) in crisp structured English free of semicolon quirks.",
      "Dry Run (Desk Checking): Step manually line-by-line across a tabular Trace Table tracking every variable update and loop termination condition.",
      "Complexity & Error Verification: Confirm the algorithm terminates in finite steps and measure Big-O time/space scaling as N grows large.",
    ],
    types: [
      {
        name: "Three Control Structures (Böhm-Jacopini)",
        syntax: "Sequence (A -> B) | Selection (if/else) | Iteration (while/for)",
        description:
          "Structured programming proves ANY computable algorithm can be written cleanly using just these 3 blocks without chaotic GOTO spaghetti jumps.",
      },
      {
        name: "Syntax vs Logical vs Runtime Errors",
        syntax: "Syntax (Missing ;) | Logical (Wrong + instead of *) | Runtime (Div by 0)",
        description:
          "Compilers catch Syntax errors before execution; Runtime errors crash mid-run; Logical errors run silently yet produce wrong answers.",
      },
      {
        name: "Linear Search vs Binary Search",
        syntax: "Linear: Scan index 0..n-1 | Binary: Halve sorted range mid=(low+high)/2",
        description:
          "Binary search requires a pre-sorted array and inspects at most log2(N) + 1 elements (~20 checks for 1 million items).",
      },
      {
        name: "Top-Down Modular vs Bottom-Up Design",
        syntax: "Top-Down: Split main problem into sub-functions | Bottom-Up: Build primitives up",
        description:
          "Top-down modularization breaks huge systems into testable, reusable sub-modules.",
      },
    ],
    overview:
      "Strong programmers design and dry-run algorithms with standard flowcharts, trace tables, and Big-O complexity awareness before touching a keyboard.",
    keyPrinciples: [
      "Every valid algorithm MUST satisfy Finiteness—it must terminate after a finite number of steps for all valid inputs (no infinite loops!).",
      "Flowcharts use Oval for Start/Stop, Parallelogram for Input/Output, Rectangle for Processing, Diamond for Decision, and Circle for On-page Connectors.",
      "A Dry Run trace table catches off-by-one (< vs <=) and uninitialized accumulator (sum = 0) bugs instantly.",
      "Binary Search O(log n) only works on SORTED datasets; unsorted data requires Linear Search O(n).",
    ],
    concepts: [
      {
        name: "Standard ISO Flowchart Shapes",
        formula: "Oval=Start/End | Parallelogram=Input/Print | Rect=Process | Diamond=Branch",
        explanation:
          "A Decision Diamond has 1 incoming flow arrow and 2 labeled outgoing arrows (Yes/True and No/False).",
        examNote: "NEB Class 11 frequently asks to draw a flowchart and write an algorithm/pseudocode for factorial, prime check, Fibonacci, or greatest of 3 numbers.",
      },
      {
        name: "Dry Run & Trace Table Technique",
        formula: "Columns: [Step | i | sum | cond (i<=n)] -> Verify final output row",
        explanation:
          "Systematically tracking variable values across every loop iteration proves correctness without a compiler.",
      },
      {
        name: "Logical vs Runtime Error Debugging",
        formula: "Off-by-1 error = Logical | Null dereference / Divide by 0 = Runtime",
        explanation:
          "Logical errors are the hardest bugs because the executable compiles and exits with status 0 while printing subtly wrong numbers.",
      },
      {
        name: "Bubble Sort Pass Complexity",
        formula: "Swaps adjacent out-of-order pairs -> (N-1) passes -> O(N^2) worst case",
        explanation:
          "Each full pass bubbles the largest unsorted element to its final rightmost index.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Binary Search Mid: mid = low + (high - low) / 2; Linear Search Avg: (N+1)/2 comparisons",
      complexityAndProtocols: "Asymptotic Order: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)",
      realWorldApplications: "Database query search plans, compiler optimization, robotics pathfinding, and competitive programming.",
    },
    architectureAndEdgeNotes:
      "When writing Binary Search in C/Java/C++, compute mid = low + (high - low) / 2 rather than (low + high) / 2 to avoid signed 32-bit integer overflow when low + high exceeds 2^31 - 1.",
    commonMistakes: [
      "Using a Rectangle instead of a Parallelogram for READ/INPUT or PRINT/DISPLAY in NEB flowcharts.",
      "Forgetting to initialize sum = 0 or fact = 1 before entering a loop (leading to garbage memory values).",
      "Calling a Runtime crash (like 10 / 0) a Syntax error: division by zero compiles fine and fails during execution.",
    ],
    quickFacts: [
      "The word 'Algorithm' derives from 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi.",
      "A Parallelogram represents both Input (READ/SCAN) and Output (PRINT/DISPLAY) in flowcharts.",
      "Big-O notation measures worst-case upper-bound growth rate as input size N approaches infinity.",
      "For N = 1,024 sorted elements, Binary Search finds any item in at most 11 comparisons (2^10 = 1024).",
      "Pseudocode has no strict compiler syntax—clarity of control flow and indentation is what counts.",
    ],
  },
  {
    id: "c-basics-control-flow",
    name: "C Programming I: Tokens, Operators & Control Flow",
    domain: "C Programming & Pointers",
    gradeLevel: "Class 11",
    subtitle: "Data types, operator precedence, printf/scanf, if-else, switch & loops",
    heroSyntax: "for(init; cond; update) { ... }  |  do { ... } while(cond);",
    image: "/images/computer-science/c-basics-control-flow.svg",
    whatIsIt:
      "C is a foundational procedural, compiled systems language featuring explicit static typing, low-level bitwise/relational operators, formatted I/O (<stdio.h>), and structured selection/iteration control constructs.",
    whereApplied:
      "Operating system kernels (Linux), embedded firmware, compilers, high-performance numerical engines, and Class 11 NEB C Programming board exams.",
    purpose:
      "To translate algorithms cleanly into fast machine code using predictable branching (if-else, switch) and looping (for, while, do-while) primitives.",
    keyMetrics: [
      { label: "Compiler Pipeline", value: "Preproc -> Compile -> Assem -> Link" },
      { label: "Primary Type Sizes", value: "char:1B · int:4B · float:4B · double:8B" },
      { label: "Entry vs Exit Loop", value: "for/while (Entry) vs do-while (Exit >=1x)" },
      { label: "Format Specifiers", value: "%d int · %f float · %c char · %s str" },
      { label: "Precedence Rule", value: "() > !/++ > */% > +- > < > == > && > || > =" },
      { label: "Switch Allowed Types", value: "Integral / char constants only" },
    ],
    howItWorks: [
      "Preprocessing (#include, #define): Macro substitution and header file inclusion run before compilation begins.",
      "Variable Declaration & Memory Allocation: Compiler reserves exact byte widths on the stack for int, float, char, or double variables.",
      "Expression Evaluation & Promotion: Operators follow strict precedence and associativity rules (e.g., 5 / 2 gives integer 2 unless cast to (float)5 / 2 = 2.5).",
      "Conditional Branching: if-else handles range/float conditions, while switch jumps directly to matching integral/char case labels (falling through without break).",
      "Loop Iteration & Jump Control: for/while test the condition BEFORE entering the body (0+ iterations), whereas do-while checks AFTER the body (guaranteed >= 1 iteration).",
    ],
    types: [
      {
        name: "if-else vs switch-case Selection",
        syntax: "switch(ch) { case 'a': ... break; default: ... }",
        description:
          "if-else evaluates any Boolean/float/range expression; switch only compares exact integer or character constants.",
      },
      {
        name: "for vs while vs do-while Loops",
        syntax: "Entry-controlled: for, while  |  Exit-controlled: do { } while(cond);",
        description:
          "Use for when iteration count is known, while when stopping depends on sentinel conditions, and do-while for menu prompts running at least once.",
      },
      {
        name: "break vs continue Statements",
        syntax: "break exits loop/switch  |  continue skips to next iteration check",
        description:
          "break terminates the innermost enclosing loop completely; continue jumps immediately to the loop's update/condition check.",
      },
      {
        name: "Pre-Increment (++i) vs Post-Increment (i++)",
        syntax: "y = ++x (increment first, then use) | y = x++ (use old x, then increment)",
        description:
          "Critical in C MCQ dry-runs: inside expressions, ++x returns the new value while x++ returns the original value before incrementing.",
      },
    ],
    overview:
      "C combines hardware-close operators, formatted I/O, and clean selection/iteration blocks—forming the backbone of structured procedural programming.",
    keyPrinciples: [
      "In C, 0 evaluates to FALSE and ANY non-zero integer (including negative numbers like -5) evaluates to TRUE.",
      "Integer division truncates toward zero: 7 / 2 == 3 in C unless one operand is floating-point (7.0 / 2 == 3.5).",
      "Always include break after each switch case unless intentional fall-through is desired.",
      "Modulo (%) operator ONLY works on integer types—using % on float or double triggers a compile error.",
    ],
    concepts: [
      {
        name: "C Compilation Stages",
        formula: "source.c -> [cpp] source.i -> [cc1] source.s -> [as] source.o -> [ld] a.out",
        explanation:
          "Linker resolves external standard library symbols like printf() from libc into the final binary executable.",
        examNote: "NEB Class 11 Group C regularly asks full C programs for primes, Fibonacci, factorials, pattern loops, or switch-case calculators.",
      },
      {
        name: "Short-Circuit Logical Operators (&&, ||)",
        formula: "(A && B): skips B if A==0  |  (A || B): skips B if A!=0",
        explanation:
          "Prevents null-pointer dereferences or division by zero in guards like if (den != 0 && num / den > 2).",
      },
      {
        name: "Bitwise vs Logical Operators",
        formula: "Bitwise: & | ^ ~ << >>   vs   Logical: && || !",
        explanation:
          "5 & 3 evaluates bit-by-bit (0101 & 0011 = 0001 = 1), whereas 5 && 3 yields Boolean 1 (true).",
      },
      {
        name: "Ternary Conditional Operator",
        formula: "max = (a > b) ? a : b;",
        explanation:
          "Compact expression-level if-else returning a value directly usable in assignments.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "int n; scanf(\"%d\", &n); printf(\"Val=%d\\n\", n); // Note '&' address-of in scanf!",
      complexityAndProtocols: "32 ANSI C89 Keywords (auto, break, case, char, const, continue, default, do, double, else...)",
      realWorldApplications: "Embedded Arduino/AVR C, Linux system utilities, algorithm competitive coding, and hardware drivers.",
    },
    architectureAndEdgeNotes:
      "Watch out for the classic 'dangling semicolon' trap: `for(i=0; i<5; i++);` has an empty loop body, so the statement on the next line runs only ONCE with i = 5!",
    commonMistakes: [
      "Forgetting '&' before scalar variables in scanf(\"%d\", &n), causing undefined crash/segfault.",
      "Writing if (x = 5) instead of if (x == 5): assignment returns 5 (always true!) and overwrites x.",
      "Omitting semicolon after do { ... } while(cond);.",
    ],
    quickFacts: [
      "Dennis Ritchie developed C at Bell Labs in 1972 alongside Unix.",
      "Every valid C program starts execution from main().",
      "switch(expr) does NOT accept float or double values in C.",
      "EOF is a standard negative integer constant (-1) defined in <stdio.h>.",
      "do-while executes at least 1 time even if the condition starts false.",
    ],
  },
  {
    id: "c-arrays-strings-functions",
    name: "C Programming II: Arrays, Strings & Recursion",
    domain: "C Programming & Pointers",
    gradeLevel: "Class 11 & 12",
    subtitle: "1D/2D arrays, null-terminated char strings, functions, storage classes & recursion",
    heroSyntax: "char str[] = \"NEB\"; // 4 bytes: 'N','E','B','\\0'  |  fact(n) = n * fact(n-1)",
    image: "/images/computer-science/c-arrays-strings-functions.svg",
    whatIsIt:
      "Arrays group homogeneous elements in contiguous RAM indexed from 0, Strings terminate character arrays with '\\0', and Functions modularize logic with pass-by-value parameters, storage classes, and recursive call stacks.",
    whereApplied:
      "Matrix algebra, sorting/searching (Bubble/Selection/Binary Search), text parsing, and NEB Class 11 & 12 Group C programming solutions.",
    purpose:
      "To manage collections of data cleanly without variable explosion and decompose huge programs into reusable, testable sub-functions.",
    keyMetrics: [
      { label: "Array Base Index", value: "0 to N - 1 (contiguous RAM)" },
      { label: "2D Row-Major Address", value: "Base + (i*Cols + j) * sizeof(T)" },
      { label: "String Terminator", value: "Null char '\\0' (ASCII 0)" },
      { label: "<string.h> Core", value: "strlen, strcpy, strcat, strcmp, strrev" },
      { label: "4 Storage Classes", value: "auto, static, extern, register" },
      { label: "Recursion Requirement", value: "Base Case + Self-Reducing Step" },
    ],
    howItWorks: [
      "Contiguous Array Layout: Declaring int a[5] reserves 5 × 4 = 20 consecutive bytes; element a[i] sits directly at *(a + i) in O(1) access time.",
      "Null-Terminated Strings: Functions like strlen() and printf(\"%s\") scan bytes sequentially until encountering '\\0' (so \"Nepal\" needs at least char s[6]).",
      "Function Call & Stack Frame: Calling a function pushes return address and local auto parameters onto the Call Stack; returning pops that frame.",
      "Storage Class Lifetime: auto variables vanish when the function exits, whereas static local variables initialize once and preserve values across calls.",
      "Recursion Unwinding: Recursive calls push nested frames onto the stack until hitting the base case (e.g., n <= 1), then multiply/combine results back up.",
    ],
    types: [
      {
        name: "1D & 2D Arrays (Matrices)",
        syntax: "int mat[3][3]; // Row-major contiguous memory",
        description:
          "1D arrays store vectors/lists; 2D arrays store row-column matrices for addition, transpose, and multiplication.",
      },
      {
        name: "String Handling (<string.h>)",
        syntax: "strlen(s) | strcpy(dst, src) | strcmp(s1, s2) == 0 if equal",
        description:
          "strcmp returns 0 on exact match, < 0 if s1 < s2 lexicographically, and > 0 if s1 > s2.",
      },
      {
        name: "User-Defined Functions (4 Categories)",
        syntax: "Prototype -> Definition -> Call (Arguments / Return Type)",
        description:
          "Classified by whether they accept arguments and whether they return a value to the caller.",
      },
      {
        name: "Call by Value vs Array Decay",
        syntax: "Scalar args copy value | Arrays pass base address &arr[0] automatically",
        description:
          "Modifying a scalar parameter inside a function leaves caller unchanged; modifying an array parameter modifies caller's original array!",
      },
    ],
    overview:
      "Arrays provide O(1) indexed contiguous storage, '\\0'-terminated char arrays power C text processing, and functions/recursion structure reusable algorithms on the call stack.",
    keyPrinciples: [
      "Array name without brackets (e.g., arr) evaluates to the constant memory address &arr[0].",
      "strlen(\"Hi\") returns 2, whereas sizeof(\"Hi\") returns 3 (because sizeof counts the hidden '\\0' null byte!).",
      "A static local variable inside a function retains its value across repeated calls and defaults to 0 (unlike uninitialized auto garbage).",
      "Every recursive function MUST have a reachable base case or it triggers Stack Overflow.",
    ],
    concepts: [
      {
        name: "Linear vs Binary Search Complexity",
        formula: "Linear O(n) unsorted  |  Binary Search O(log n) sorted only",
        explanation:
          "Binary search halves the sorted array interval each step using mid = low + (high - low) / 2.",
        examNote: "NEB Class 12 frequently asks matrix multiplication, palindrome check without library functions, or recursive factorial/Fibonacci.",
      },
      {
        name: "Recursive Stack Execution",
        formula: "fact(n): if(n<=1) return 1; return n * fact(n-1);",
        explanation:
          "Iteration (loops) uses O(1) memory; recursion trades extra O(n) stack frames for clean divide-and-conquer logic.",
      },
      {
        name: "Storage Classes Table",
        formula: "auto (stack, garbage) | static (data seg, 0) | extern (global link) | register (CPU)",
        explanation:
          "Controls scope, storage location, default initial value, and lifetime across files/calls.",
      },
      {
        name: "Buffer-Safe String Input (fgets vs gets)",
        formula: "fgets(buf, sizeof(buf), stdin)  // Never use unsafe gets()!",
        explanation:
          "scanf(\"%s\") stops at whitespace; fgets reads full lines safely bounded by buffer capacity.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "if (strcmp(a, b) == 0) { ... }  |  void sum(int arr[], int n);",
      complexityAndProtocols: "Random Access arr[i]: O(1) | Bubble Sort: O(n^2) | Recursion Stack Space: O(depth)",
      realWorldApplications: "Image pixel matrices, embedded lookup tables, lexical parsers, and fast sorting libraries.",
    },
    architectureAndEdgeNotes:
      "You CANNOT compare two C strings using `if (s1 == s2)`—that compares two memory pointer addresses instead of characters! Always use `strcmp(s1, s2) == 0`.",
    commonMistakes: [
      "Accessing arr[n] on an n-element array (valid indices run 0 to n-1; arr[n] corrupts adjacent stack memory).",
      "Assigning strings after declaration with s1 = \"hello\"; use strcpy(s1, \"hello\") instead.",
      "Forgetting the null byte '\\0' slot when sizing char buffers (e.g., char pin[4] cannot safely hold \"1234\").",
    ],
    quickFacts: [
      "strlen() counts characters before '\\0' and excludes '\\0' itself.",
      "Uninitialized local auto variables hold unpredictable garbage memory values.",
      "Static and global variables automatically initialize to 0.",
      "In a 2D array int m[3][4], total size = 3 * 4 * 4 = 48 bytes.",
      "Passing a 2D array to a function requires specifying at least the column count: void fn(int a[][4]).",
    ],
  },
  {
    id: "c-structures-unions",
    name: "C Structures, Unions & Dynamic Memory",
    domain: "C Programming & Pointers",
    gradeLevel: "Class 12",
    subtitle: "struct vs union memory layout, typedef, arrow (->) operator & malloc/calloc/free",
    heroSyntax: "sizeof(struct) >= sum(members)  |  sizeof(union) == max(members)",
    image: "/images/computer-science/c-structures-unions.svg",
    whatIsIt:
      "Structures (struct) bundle heterogeneous data fields into a single composite record with distinct memory per member, whereas Unions overlay all members onto the exact same shared RAM address, complemented by heap dynamic allocation.",
    whereApplied:
      "Database records, student marksheets, linked lists, OS device packets, and NEB Class 12 C Programming Group B/C questions.",
    purpose:
      "To model real-world multi-field entities cleanly in C and allocate flexible heap memory at runtime without hardcoding fixed array limits.",
    keyMetrics: [
      { label: "struct Size", value: ">= Sum of member sizes (+ padding)" },
      { label: "union Size", value: "Size of LARGEST single member" },
      { label: "Member Access", value: "s.field (val) vs ptr->field (ptr)" },
      { label: "malloc vs calloc", value: "1 arg garbage vs 2 args zero-init" },
      { label: "Heap Cleanup", value: "free(ptr); ptr = NULL;" },
      { label: "Self-Referential", value: "struct Node *next; (Linked Lists)" },
    ],
    howItWorks: [
      "Composite Type Definition: struct Student { int id; char name[40]; float gpa; }; defines a blueprint consuming separate RAM offsets per field.",
      "Union Memory Overlay: In union Data { int i; float f; char s[8]; }; all fields start at offset 0 (8 bytes total), so writing one overwrites the previous field.",
      "Dot vs Arrow Dereference: Structure variables use dot syntax (st.gpa), while pointers to structures use arrow syntax (p->gpa, shorthand for (*p).gpa).",
      "Heap Allocation (<stdlib.h>): malloc(n * sizeof(T)) allocates contiguous heap bytes; calloc(n, sizeof(T)) allocates and zeroes every byte; realloc() resizes safely.",
      "Manual Deallocation: Calling free(ptr) releases heap blocks back to the allocator to prevent memory leaks in long-running programs.",
    ],
    types: [
      {
        name: "Structure (struct) vs Union (union)",
        syntax: "struct: ALL fields coexist | union: ONE field active at a time",
        description:
          "Use struct for complete records (Employee, Student); use union in embedded protocols/variants to minimize RAM footprint.",
      },
      {
        name: "Array of Structures & Nested Structures",
        syntax: "struct Student cls[50]; // cls[i].dob.year",
        description:
          "Stores tabular record collections sortable by GPA/name or serializable directly to binary files.",
      },
      {
        name: "typedef Aliasing & enum",
        syntax: "typedef struct { int x, y; } Point;  |  enum Day { SUN, MON };",
        description:
          "typedef eliminates repetitive 'struct' prefixes; enum maps readable constant names to integers starting at 0.",
      },
      {
        name: "Dynamic Heap Functions (malloc, calloc, realloc, free)",
        syntax: "int *p = (int*) malloc(n * sizeof(int));",
        description:
          "Allocates memory dynamically from the Heap at runtime rather than fixed compile-time Stack sizes.",
      },
    ],
    overview:
      "C structures unify mixed data fields into records, unions pack mutually exclusive fields tightly, and dynamic heap allocation powers scalable structures like linked lists and trees.",
    keyPrinciples: [
      "Always check if (ptr == NULL) after malloc/calloc before dereferencing, in case system RAM is exhausted.",
      "In a union, only the most recently written member holds valid data—reading another member interprets raw overlapping bits.",
      "Use p->member whenever accessing a struct through a pointer; p.member triggers a compile error.",
      "Always free(ptr) dynamically allocated blocks and reset ptr = NULL to avoid memory leaks and dangling pointers.",
    ],
    concepts: [
      {
        name: "struct vs union Size Comparison",
        formula: "struct { char c; int i; double d; } (~16B w/ align) vs union { ... } (8B)",
        explanation:
          "Structures allocate independent aligned slots for every field; unions allocate only max(sizeof(field_k)).",
        examNote: "Distinguishing struct vs union (syntax, memory size, simultaneous access) is a staple 5-mark NEB Class 12 question.",
      },
      {
        name: "Passing Structures to Functions",
        formula: "void print(struct Emp e) [copy]  vs  void update(struct Emp *e) [in-place]",
        explanation:
          "Passing large structures by pointer (*e) avoids copying hundreds of bytes onto the stack and permits modifying original fields.",
      },
      {
        name: "malloc vs calloc vs realloc",
        formula: "malloc(bytes) [uninitialized] | calloc(count, size) [0-filled] | realloc(p, newBytes)",
        explanation:
          "calloc avoids garbage values by zeroing allocated memory; realloc expands or shrinks existing blocks.",
      },
      {
        name: "Self-Referential Structures",
        formula: "struct Node { int data; struct Node *next; };",
        explanation:
          "Allows a struct to hold a pointer to another instance of its own type—the foundation of Linked Lists, Stacks, Queues, and Trees.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "p = (struct S*)calloc(n, sizeof(struct S)); p[i].marks = 95; free(p);",
      complexityAndProtocols: "Stack allocation O(1) auto-freed on return | Heap allocation O(1) manual free() required",
      realWorldApplications: "Binary network packet parsers, OS file descriptors, linked data structures, and database record engines.",
    },
    architectureAndEdgeNotes:
      "Compiler structure padding inserts hidden alignment bytes so 4-byte ints sit on 4-byte boundaries—so sizeof(struct) can be slightly larger than the naive sum of field sizes.",
    commonMistakes: [
      "Forgetting the trailing semicolon ';' at the end of a struct or union definition closing brace `};`.",
      "Using malloc(n) instead of malloc(n * sizeof(int))—allocating 5 bytes instead of 5 integers!",
      "Comparing two structs with `if (s1 == s2)` (invalid in C; compare individual fields instead).",
    ],
    quickFacts: [
      "Member alignment padding keeps CPU memory reads aligned to word boundaries.",
      "A struct CAN be copied directly by assignment: s2 = s1; copies all fields including inner arrays.",
      "Heap memory persists across function returns until free() or program termination.",
      "Writing to a freed pointer is undefined 'Use-After-Free' behavior.",
      "Arrow operator ptr->x is exact syntactic sugar for (*ptr).x.",
    ],
  },
  {
    id: "c-pointers-file-handling",
    name: "C Pointers & Sequential/Random File Handling",
    domain: "C Programming & Pointers",
    gradeLevel: "Class 12",
    subtitle: "Pointer arithmetic, call by reference, FILE *, fopen modes, fprintf/fread & fseek",
    heroSyntax: "int *p = &x; *p = 10; | FILE *fp = fopen(\"data.txt\", \"r+\");",
    image: CS_IMAGES.cPointers,
    whatIsIt:
      "Pointers store physical/virtual memory addresses of variables and functions for direct indirection, while C File Handling (<stdio.h>) uses FILE * streams to persist structured text or binary records onto non-volatile disk storage.",
    whereApplied:
      "In-place swap/sort routines, hardware registers, student/employee disk databases, and NEB Class 12 high-weightage Group C C-programming problems.",
    purpose:
      "To enable zero-copy call-by-reference mutation, dynamic data structures, and permanent disk storage that survives program termination.",
    keyMetrics: [
      { label: "Pointer Operators", value: "& (Address-of) · * (Dereference)" },
      { label: "Pointer Step Math", value: "p + 1 advances by sizeof(*p) bytes" },
      { label: "fopen Text Modes", value: "\"r\", \"w\" (trunc), \"a\" (append), \"r+\"" },
      { label: "Binary Modes", value: "\"rb\", \"wb\", \"ab\" + fread/fwrite" },
      { label: "Random Seek Origin", value: "SEEK_SET (0), SEEK_CUR (1), SEEK_END (2)" },
      { label: "Stream Cleanup", value: "fclose(fp) flushes buffer to disk" },
    ],
    howItWorks: [
      "Address Binding & Indirection: int x = 25; int *p = &x; binds p to x's address; writing *p = 99 updates x directly in place.",
      "Call by Reference: Passing &a, &b into swap(int *x, int *y) lets the callee mutate the caller's original variables—allowing functions to return multiple results.",
      "Stream Opening (fopen): fopen(\"emp.dat\", \"ab\") requests an OS file descriptor wrapped in a buffered FILE * handle, returning NULL if opening fails.",
      "Text vs Binary I/O: fprintf/fscanf format human-readable ASCII characters; fwrite/fread dump raw struct RAM bytes directly onto disk rapidly.",
      "Random Access & Closing: fseek(fp, offset, SEEK_SET) jumps directly to record k without reading prior bytes; ftell(fp) gives current byte cursor; fclose(fp) flushes buffers.",
    ],
    types: [
      {
        name: "Null, Void (Generic) & Wild Pointers",
        syntax: "int *p = NULL;  |  void *vp = &x; (must cast before *)",
        description:
          "NULL pointer safely indicates no target; void* holds any type's address generically; uninitialized 'wild' pointers cause segfaults.",
      },
      {
        name: "Pointer Arithmetic (p + k)",
        syntax: "*(arr + i) == arr[i]",
        description:
          "Adding 1 to an int* jumps 4 bytes forward to the next integer, whereas adding 1 to a char* jumps 1 byte forward.",
      },
      {
        name: "Text Files (.txt) vs Binary Files (.dat)",
        syntax: "Text: fprintf/fscanf/fgets  |  Binary: fwrite/fread/fseek",
        description:
          "Binary files take less space (an integer is fixed 4 bytes vs variable digits) and require no ASCII-to-binary parsing.",
      },
      {
        name: "fopen Access Modes (r, w, a, r+, w+, a+)",
        syntax: "\"r\" fails if missing | \"w\" ERASES existing file | \"a\" appends at end",
        description:
          "Adding '+' enables both reading and writing on the same stream; adding 'b' forces binary byte mode without newline translation.",
      },
    ],
    overview:
      "Pointers unlock direct memory efficiency and multi-value function mutation, while C FILE streams provide both human-readable text logs and fast random-access binary record persistence.",
    keyPrinciples: [
      "Always check `if (fp == NULL)` immediately after calling `fopen()` before calling `fprintf`/`fread`.",
      "Opening an existing non-empty file in \"w\" mode immediately erases all prior contents to 0 bytes!",
      "Every pointer on a 64-bit machine takes 8 bytes (32-bit takes 4 bytes), regardless of whether it points to char, int, or double.",
      "Always call `fclose(fp)` before exiting, or buffered OS writes may be lost before flushing to disk.",
    ],
    concepts: [
      {
        name: "Call by Value vs Call by Reference (Swap)",
        formula: "void swap(int *a, int *b) { int t=*a; *a=*b; *b=t; }",
        explanation:
          "Essential pattern enabling a C function to modify multiple caller variables simultaneously.",
        examNote: "NEB Class 12 Group C asks full file-handling programs almost every year (store N student/employee records and filter/search/append).",
      },
      {
        name: "Random Access File Navigation",
        formula: "fseek(fp, k * sizeof(struct Emp), SEEK_SET); ftell(fp); rewind(fp);",
        explanation:
          "Reads or updates the k-th fixed-size binary record directly in O(1) seek time.",
      },
      {
        name: "fread & fwrite Block Syntax",
        formula: "fwrite(&rec, sizeof(rec), 1, fp);  |  while(fread(&rec, sizeof(rec), 1, fp) == 1)",
        explanation:
          "fread returns the exact number of elements successfully read; returning 0 signals EOF or error cleanly without double-reading the last line.",
      },
      {
        name: "Pointer to Pointer (**pp) & Function Pointers",
        formula: "int **pp = &p; // Holds address of pointer p",
        explanation:
          "Allows dynamically allocating 2D ragged matrices or passing callback comparators like qsort().",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "FILE *fp = fopen(\"stu.dat\", \"rb+\"); fseek(fp, -sizeof(s), SEEK_CUR); fwrite(&s, sizeof(s), 1, fp); fclose(fp);",
      complexityAndProtocols: "Sequential EOF Loop: O(n) | Random fseek(fp, idx * recSize, SEEK_SET): O(1) seek",
      realWorldApplications: "Database storage engines, config/log writers, embedded flash loggers, and compiler file streams.",
    },
    architectureAndEdgeNotes:
      "Avoid looping with `while(!feof(fp))` before reading! `feof(fp)` only turns true AFTER a read attempt fails past EOF, causing the last record to print twice. Loop directly on `while(fread(...) == 1)` or `while(fscanf(...) != EOF)`.",
    commonMistakes: [
      "Opening a file in \"w\" mode when trying to add a new record instead of \"a\" (append), wiping out previous records.",
      "Dereferencing a NULL or uninitialized wild pointer (*p without p = &x).",
      "Assuming sizeof(int*) is smaller than sizeof(double*): all pointer variables hold an address of identical system word size.",
    ],
    quickFacts: [
      "stdin, stdout, and stderr are the three pre-opened FILE * streams in every C program.",
      "rewind(fp) resets the file cursor directly to byte 0 and clears error flags.",
      "remove(\"old.txt\") and rename(\"a.txt\", \"b.txt\") manage files directly from <stdio.h>.",
      "fputc() writes one character; fgetc() returns int (not char!) so it can hold EOF (-1).",
      "Pointer subtraction (p2 - p1) returns the number of elements—not bytes—between two pointers in the same array.",
    ],
  },
  {
    id: "oop-classes-polymorphism",
    name: "Object-Oriented Programming (OOP) Principles",
    domain: "OOP & Software Engineering",
    gradeLevel: "Class 12",
    subtitle: "Classes, objects, encapsulation, inheritance, polymorphism, constructors & abstraction",
    heroSyntax: "Class = Blueprint (Data + Methods) -> Object = Runtime Instance",
    image: CS_IMAGES.oopSdlc,
    whatIsIt:
      "Object-Oriented Programming (OOP) organizes software around reusable 'Objects' bundling state (attributes) and behavior (methods) into classes—leveraging Encapsulation, Abstraction, Inheritance, and Polymorphism to tame large-scale software complexity.",
    whereApplied:
      "C++, Java, Python, TypeScript/C#, GUI toolkits, game engines, enterprise backends, and NEB Class 12 OOP Concepts chapter.",
    purpose:
      "To improve modularity, code reuse, maintainability, and data security compared to flat global-variable procedural programs.",
    keyMetrics: [
      { label: "4 Pillars of OOP", value: "Encapsulation, Abstraction, Inheritance, Polymorphism" },
      { label: "Access Specifiers", value: "private, protected, public" },
      { label: "Compile-Time Poly", value: "Function & Operator Overloading" },
      { label: "Runtime Poly", value: "Virtual Method Overriding" },
      { label: "Constructor Rule", value: "Same name as class, NO return type" },
      { label: "Destructor Syntax", value: "~ClassName() (C++ resource cleanup)" },
    ],
    howItWorks: [
      "Class Blueprint & Instantiation: Define member variables (usually private) and member functions (public API), then instantiate concrete objects in memory.",
      "Encapsulation & Data Hiding: Restrict direct external tampering by hiding sensitive fields as private/protected and exposing validated getters/setters.",
      "Abstraction: Present clean high-level public interfaces (e.g., Car.brake()) while hiding messy internal implementation details.",
      "Inheritance Hierarchy: Derived subclasses inherit attributes and methods from Base superclasses (Single, Multilevel, Multiple, Hierarchical, Hybrid) using 'is-a' relationships.",
      "Polymorphic Dispatch: One shared method name behaves differently across input signatures (Overloading) or subclass implementations (Overriding).",
    ],
    types: [
      {
        name: "Procedural (POP) vs Object-Oriented (OOP)",
        syntax: "POP: Top-down functions + open data | OOP: Bottom-up objects + encapsulated data",
        description:
          "POP (C) focuses on action sequences while OOP (C++/Java) binds data tightly with the functions permitted to manipulate it.",
      },
      {
        name: "Types of Inheritance",
        syntax: "Single (A->B) | Multilevel (A->B->C) | Multiple (A,B->C) | Hierarchical (A->B,C)",
        description:
          "Allows specialized child classes to reuse and extend battle-tested parent logic without copying code.",
      },
      {
        name: "Static (Compile-Time) vs Dynamic (Runtime) Polymorphism",
        syntax: "Overloading (same name, diff params) vs Overriding (derived virtual method)",
        description:
          "Overloading resolves at compile time; Overriding resolves at runtime via vtable dispatch based on the actual object type.",
      },
      {
        name: "Constructors & Destructors",
        syntax: "Default, Parameterized, Copy Constructors | ~Destructor()",
        description:
          "Constructors auto-initialize new objects upon creation; destructors auto-release files, sockets, or memory upon destruction.",
      },
    ],
    overview:
      "OOP models real-world entities cleanly via four core pillars—protecting invariants via encapsulation and unlocking extensible code reuse through inheritance and polymorphism.",
    keyPrinciples: [
      "A Class is a logical compile-time template occupying zero object memory until an Object instance is created.",
      "Private members are accessible ONLY inside the class itself (and C++ friends); Protected members extend access to derived subclasses.",
      "Constructors have the exact same name as their class and NEVER specify a return type (not even void).",
      "Polymorphism literally means 'many forms'—enabling generic interfaces that adapt automatically per object type.",
    ],
    concepts: [
      {
        name: "Encapsulation vs Abstraction",
        formula: "Encapsulation = Wrapping + Hiding (HOW)  |  Abstraction = Essential Interface (WHAT)",
        explanation:
          "Encapsulation bundles data & guards it privately; Abstraction exposes only necessary capabilities to external callers.",
        examNote: "NEB Class 12 Group B tests POP vs OOP differences, 4 OOP features, and types of Inheritance/Polymorphism.",
      },
      {
        name: "Method Overloading vs Overriding",
        formula: "Overload: Same class, diff args | Override: Child class, identical signature",
        explanation:
          "area(r) vs area(l, b) is overloading; Shape.draw() overridden by Circle.draw() is overriding.",
      },
      {
        name: "Diamond Problem in Multiple Inheritance",
        formula: "A -> B, A -> C, (B,C) -> D (ambiguous copy of A resolved via virtual base / interfaces)",
        explanation:
          "Java solves this by disallowing multiple class inheritance and offering multiple Interfaces; C++ uses virtual inheritance.",
      },
      {
        name: "Composition ('has-a') vs Inheritance ('is-a')",
        formula: "Dog IS-A Animal (Inheritance)  |  Car HAS-A Engine (Composition)",
        explanation:
          "Good architecture uses inheritance for true specialization and composition for modular reusable parts.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "class Student { private: int roll; public: Student(int r): roll(r){} virtual void show(); };",
      complexityAndProtocols: "C++ virtual dispatch via vptr/vtable O(1); Friend functions bypass private barrier intentionally",
      realWorldApplications: "Unreal/Unity game entities, Android Java/Kotlin SDKs, enterprise Spring Boot services, and GUI widgets.",
    },
    architectureAndEdgeNotes:
      "Do not confuse Encapsulation (data hiding + bundling) with Inheritance—inheritance exposes reusability across hierarchies, while encapsulation guards internal invariants.",
    commonMistakes: [
      "Adding a `void` return type to a constructor: constructors must have NO return type.",
      "Confusing Method Overloading (different parameters) with Overriding (same parameters in subclass).",
      "Saying Objects are templates and Classes are instances: Class is the blueprint; Object is the concrete instance.",
    ],
    quickFacts: [
      "Simula 67 and Smalltalk pioneered OOP; Bjarne Stroustrup created C++ ('C with Classes') in 1979.",
      "Private members are NOT directly accessible even by derived child classes.",
      "An Abstract Class contains at least one pure virtual/abstract method and cannot be instantiated directly.",
      "The `this` pointer/reference inside a method always refers to the invoking object.",
      "Destructors cannot take arguments or be overloaded in C++.",
    ],
  },
  {
    id: "sdlc-software-engineering",
    name: "System Development Life Cycle (SDLC) & Testing",
    domain: "OOP & Software Engineering",
    gradeLevel: "Class 12",
    subtitle: "Feasibility, Waterfall vs Agile/Spiral, DFD/Flowchart tools & Black/White-box Testing",
    heroSyntax: "Planning -> Analysis -> Design -> Coding -> Testing -> Deployment -> Maintenance",
    image: "/images/computer-science/sdlc-software-engineering.svg",
    whatIsIt:
      "Software Engineering applies disciplined engineering methodologies—System Development Life Cycle (SDLC), structured modeling diagrams (DFD, ER, Flowchart), process models, and verification/validation testing—to deliver reliable software on time and within budget.",
    whereApplied:
      "Enterprise IT projects, national digital governance platforms, mobile product teams, and NEB Class 12 Software Engineering Concepts.",
    purpose:
      "To catch ambiguous requirements early (where fixes cost 10x–100x less than post-release bugs) and maintain predictable engineering quality.",
    keyMetrics: [
      { label: "7 SDLC Phases", value: "Plan, Analysis, Design, Build, Test, Deploy, Maint." },
      { label: "6 Feasibility Tests", value: "Technical, Economic, Operational, Legal, Sched." },
      { label: "Verification vs Validation", value: "Build product right vs Build right product" },
      { label: "Testing Levels", value: "Unit -> Integration -> System -> UAT" },
      { label: "DFD Symbols", value: "Process, Data Flow, Store, External Entity" },
      { label: "Cost of Maintenance", value: "~60–70% of total software lifecycle cost" },
    ],
    howItWorks: [
      "Problem Definition & Feasibility Study: Analysts evaluate Technical, Economic (ROI/Payback), Operational, Schedule, and Legal feasibility before committing resources.",
      "System Analysis & SRS: Interview stakeholders and document exact functional/non-functional rules in a Software Requirements Specification (SRS) plus Context/Level-1 DFDs.",
      "Architectural & UI Design: Draft modular blueprints, database ER schemas, pseudo-code, and wireframes.",
      "Development & Version Control: Programmers build modules incrementally using Git branching, code reviews, and CI pipelines.",
      "Multi-Tier Testing & Cutover: Execute Unit, Integration, System, and User Acceptance Tests (UAT), then deploy via Direct, Parallel, Pilot, or Phased changeover.",
    ],
    types: [
      {
        name: "Waterfall vs Prototyping vs Spiral vs Agile",
        syntax: "Waterfall (Sequential linear) | Agile (2-week Sprints) | Spiral (Risk-driven)",
        description:
          "Waterfall suits fixed, stable specs; Prototyping clarifies unclear UI early; Spiral prioritizes risk analysis; Agile adapts rapidly via iterative sprints.",
      },
      {
        name: "Black-Box vs White-Box Testing",
        syntax: "Black-Box: Inputs/Outputs only (no code) | White-Box: Internal paths/branches",
        description:
          "Black-box validates functional behavior without reading source code; White-box checks loops, branch coverage, and internal logic.",
      },
      {
        name: "System Conversion Strategies",
        syntax: "Direct (Cut-over) | Parallel (Both run) | Pilot (1 branch) | Phased (Module-by-module)",
        description:
          "Parallel conversion is safest (zero downtime if new app fails) though double cost; Direct is cheapest yet riskiest.",
      },
      {
        name: "Software Maintenance Categories",
        syntax: "Corrective (Bugs) · Adaptive (New OS/Env) · Perfective (Features) · Preventive",
        description:
          "Software maintenance spans years post-launch, consuming the largest share of lifetime budget.",
      },
    ],
    overview:
      "SDLC structures chaotic software ideas into measurable phases—using feasibility gates, DFDs, iterative Agile/Spiral models, and layered testing before rollout.",
    keyPrinciples: [
      "Fixing a requirement bug during Analysis costs ~100x less than fixing it after production launch.",
      "Context Diagram (Level-0 DFD) shows the entire system as ONE single process bubble interacting with external entities.",
      "Alpha testing occurs in-house with developers/QA; Beta testing occurs with real external end-users before general release.",
      "Documentation (User Manuals + Developer Technical Docs) is mandatory for long-term maintenance.",
    ],
    concepts: [
      {
        name: "Data Flow Diagram (DFD) Rules",
        formula: "Data CANNOT jump directly from External Entity -> Data Store (needs Process)",
        explanation:
          "DFDs model how data transforms across processes (circles/rounded boxes), stores (open bars), and external entities (squares).",
        examNote: "NEB Class 12 frequently asks to compare Waterfall vs Agile/Prototyping and Black-box vs White-box testing.",
      },
      {
        name: "TELOS Feasibility Framework",
        formula: "Technical · Economic (Cost-Benefit) · Legal · Operational · Schedule",
        explanation:
          "A project failing ANY feasibility pillar is redesigned, scoped down, or rejected before coding starts.",
      },
      {
        name: "Coupling & Cohesion Design Goals",
        formula: "Aim for HIGH Cohesion (focused module) + LOW Coupling (minimal interdependence)",
        explanation:
          "Low coupling lets teams update one module safely without breaking unrelated components.",
      },
      {
        name: "Verification vs Validation",
        formula: "Verification: Static/Specs ('Are we building it right?') | Validation: Dynamic/UAT ('Right product?')",
        explanation:
          "Both static code reviews and dynamic execution tests work together to guarantee quality.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "ROI = (Net Benefits / Total Cost) * 100% | Cyclomatic Complexity V(G) = E - N + 2",
      complexityAndProtocols: "Test Pyramid: Many fast Unit Tests > Fewer Integration Tests > Focused E2E/UAT",
      realWorldApplications: "Scrum sprint delivery, CI/CD automated GitHub Actions testing, banking ERP rollouts, and SRS specs.",
    },
    architectureAndEdgeNotes:
      "A Flowchart shows procedural control/branching steps (`if/loop` arrows), whereas a Data Flow Diagram (DFD) shows WHERE data moves and transforms—never put `if-else` diamonds or loops inside a DFD!",
    commonMistakes: [
      "Confusing Flowcharts (control flow) with DFDs (data flow).",
      "Saying Waterfall welcomes constant late-stage requirement changes (it strongly resists mid-project changes).",
      "Thinking High Coupling is good: software engineers want LOW Coupling and HIGH Cohesion.",
    ],
    quickFacts: [
      "System Analyst bridges business stakeholders and technical programmers.",
      "SRS stands for Software Requirements Specification.",
      "CASE tools (Computer-Aided Software Engineering) automate UML/DFD modeling and code generation.",
      "Regression testing reruns existing tests after bug fixes to confirm nothing broke.",
      "Agile Manifesto (2001) values working software and customer collaboration over rigid paper contracts.",
    ],
  },
  {
    id: "emerging-ai-cloud-cyberlaw",
    name: "AI, Cloud, IoT, Big Data & Nepal Cyber Law",
    domain: "AI, Cloud & Cyber Law",
    gradeLevel: "Class 11 & 12",
    subtitle: "Machine Learning, IaaS/PaaS/SaaS, IoT, Blockchain, Digital Ethics & ETA 2063",
    heroSyntax: "Cloud: IaaS < PaaS < SaaS  |  Nepal Cyber Law: Electronic Transaction Act 2063 (2008)",
    image: CS_IMAGES.aiCloudCyber,
    whatIsIt:
      "Contemporary computing encompasses Artificial Intelligence, on-demand Cloud service layers, connected Internet of Things (IoT) sensors, Big Data analytics, and legal/ethical governance frameworks including Nepal's Electronic Transaction Act (ETA 2063).",
    whereApplied:
      "Smart agriculture/healthcare IoT, generative & predictive AI models, AWS/GCP cloud hosting, e-governance, and NEB Class 11 & 12 Contemporary Tech & Cyber Law.",
    purpose:
      "To harness intelligent automation, elastic global infrastructure, and real-time telemetry responsibly while safeguarding privacy, intellectual property, and digital forensics.",
    keyMetrics: [
      { label: "Cloud Service Models", value: "IaaS, PaaS, SaaS (Public/Private/Hybrid)" },
      { label: "Big Data 5 V's", value: "Volume, Velocity, Variety, Veracity, Value" },
      { label: "ML Learning Types", value: "Supervised, Unsupervised, Reinforcement" },
      { label: "Nepal Cyber Law", value: "Electronic Transaction Act 2063 BS" },
      { label: "AI Turing Test", value: "Indistinguishable human conversation" },
      { label: "CIA Security Triad", value: "Confidentiality, Integrity, Availability" },
    ],
    howItWorks: [
      "AI & Machine Learning Pipeline: Ingest labeled/unlabeled datasets, train statistical neural weights to minimize prediction loss, and infer on unseen inputs.",
      "Cloud Virtualization & Elasticity: Hypervisors slice physical server racks into auto-scaling virtual machines (IaaS), managed app runtimes (PaaS), or instant web apps (SaaS).",
      "IoT Sensor-to-Cloud Loop: Low-power microcontrollers read physical temperature/soil/pulse telemetry, transmit via MQTT/Wi-Fi gateways, and trigger automated actuators.",
      "Big Data Distributed Processing: Frameworks shard petabyte streams across clusters to analyze structured SQL and unstructured video/log feeds.",
      "Cyber Law & Digital Forensics: Legal statutes validate digital signatures and prosecute phishing, ransomware, unauthorized access, and identity theft.",
    ],
    types: [
      {
        name: "IaaS vs PaaS vs SaaS Cloud Models",
        syntax: "IaaS (AWS EC2 VMs) -> PaaS (App Engine/Vercel) -> SaaS (Gmail/Docs)",
        description:
          "Moving from IaaS to SaaS shifts OS patching, runtime, and scaling responsibility progressively onto the cloud provider.",
      },
      {
        name: "Supervised vs Unsupervised vs Reinforcement ML",
        syntax: "Supervised (Labeled) | Unsupervised (Clustering) | RL (Reward feedback)",
        description:
          "Supervised learning predicts prices/diagnoses from labeled examples; Unsupervised discovers hidden customer clusters; RL trains game/robotics policies.",
      },
      {
        name: "IoT & Edge Computing",
        syntax: "Sensors -> Edge Gateway -> Cloud Analytics -> Actuators",
        description:
          "Edge computing processes urgent sensor alerts locally right beside the device to slash latency and bandwidth use.",
      },
      {
        name: "Cybercrimes & Malware Taxonomy",
        syntax: "Phishing · Ransomware · Trojan · Worm · DDoS · Social Engineering",
        description:
          "Worms self-replicate across networks independently; Trojans disguise themselves as useful apps; Ransomware encrypts files for extortion.",
      },
    ],
    overview:
      "Modern CS connects AI inference, scalable cloud infrastructure, IoT physical telemetry, and Big Data insights inside ethical and legal boundaries like Nepal's ETA 2063.",
    keyPrinciples: [
      "Confidentiality (only authorized readers), Integrity (no unauthorized tampering), and Availability (system uptime) define the CIA Security Triad.",
      "Cloud elasticity scales resources up or down automatically with traffic demand using pay-as-you-go billing.",
      "Nepal's Electronic Transaction Act (ETA 2063 BS) grants legal validity to electronic records, digital signatures, and defines cybercrime penalties.",
      "Plagiarism, software piracy, and unlicensed data scraping violate Intellectual Property Rights (Copyright, Patent, Trademark).",
    ],
    concepts: [
      {
        name: "Nepal Electronic Transaction Act (ETA 2063)",
        formula: "Digital Signature Recognition + Certifying Authority + Cybercrime Tribunal",
        explanation:
          "Enacted in 2063 BS (amended 2064) to legalize e-commerce/e-governance transactions and penalize hacking, data destruction, and online fraud.",
        examNote: "NEB Class 11 & 12 almost always test Cloud types (IaaS/PaaS/SaaS), Big Data V's, or ETA 2063 objectives.",
      },
      {
        name: "Artificial Intelligence vs Machine Learning vs Deep Learning",
        formula: "AI (Broad umbrella) > Machine Learning (Data-driven) > Deep Learning (Multi-layer Neural Nets)",
        explanation:
          "Deep learning excels on unstructured images, speech, and natural language using stacked neural layers.",
      },
      {
        name: "Blockchain & Distributed Ledger",
        formula: "Block_n stores Hash(Block_(n-1)) -> Tamper-evident immutable chain",
        explanation:
          "Cryptographic hash linking prevents any past transaction block from being silently altered without breaking the entire chain.",
      },
      {
        name: "E-Governance Models (G2C, G2B, G2G, G2E)",
        formula: "G2C (Citizens: Nagarik App) · G2B (Tax/Reg) · G2G (Inter-ministry) · G2E",
        explanation:
          "Digitizes public citizen services transparently while curbing paperwork queues.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "5 V's = Volume + Velocity + Variety + Veracity + Value; Cloud = On-demand + Broad Network + Pooling + Elastic + Measured",
      complexityAndProtocols: "MQTT / CoAP (Lightweight IoT) · OAuth 2.0 / MFA (Zero-Trust Auth) · SHA-256 Hashing",
      realWorldApplications: "Nagarik App e-governance, smart irrigation IoT, cloud AI APIs, telemedicine, and secure digital banking.",
    },
    architectureAndEdgeNotes:
      "Do not confuse a Computer Virus (needs a host file and human action to run/spread) with a Worm (standalone self-replicating malware spreading automatically over network ports).",
    commonMistakes: [
      "Thinking SaaS requires users to manage OS patches: in SaaS (like Gmail), the provider manages hardware, OS, runtime, and app.",
      "Confusing Public Cloud (shared AWS/Azure) with Private Cloud (dedicated single-organization data center).",
      "Ignoring Digital Footprint & Social Engineering: phishing tricks humans directly rather than breaking AES encryption math.",
    ],
    quickFacts: [
      "John McCarthy coined the term 'Artificial Intelligence' at the 1956 Dartmouth Conference.",
      "Two-Factor Authentication (2FA) pairs Something You Know (password) with Something You Have/Are (OTP/biometric).",
      "GDPR and national privacy laws enforce informed consent and minimal personal data retention.",
      "Blockchain consensus prevents double-spending without a central bank intermediary.",
      "e-Waste contains toxic lead/mercury/cadmium and requires certified recycling rather than open burning.",
    ],
  },
  {
    id: "cyber-security-cryptography-law",
    name: "Information Security, Cryptography & Cyber Ethics (ETA 2063)",
    domain: "AI, Cloud & Cyber Law",
    gradeLevel: "Class 11",
    subtitle: "CIA Triad, Symmetric/Asymmetric encryption, hashing, digital signatures, malware & ETA 2063",
    heroSyntax: "Ciphertext = Encrypt(Plaintext, Key)  |  Signature = Encrypt(SHA256(Msg), PrivateKey)",
    image: CS_IMAGES.cybersecurityCrypto,
    whatIsIt:
      "Information Security & Cyber Ethics safeguards digital confidentiality, integrity, and availability using cryptographic ciphers, hashing, multi-factor authentication, malware defense, and statutory frameworks such as Nepal's Electronic Transaction Act (ETA 2063).",
    whereApplied:
      "NEB Class 11 Unit 8 (Information Security & Cyber Law), HTTPS/TLS banking security, enterprise SOC incident response, and digital forensics.",
    purpose:
      "To protect sensitive personal, financial, and national data from unauthorized disclosure or tampering while defining legal accountability in cyberspace.",
    keyMetrics: [
      { label: "CIA Security Triad", value: "Confidentiality, Integrity, Availability" },
      { label: "Symmetric Cipher", value: "AES-256 (1 shared secret key)" },
      { label: "Asymmetric Ciphers", value: "RSA / ECC (Public + Private pair)" },
      { label: "Cryptographic Hash", value: "SHA-256 (256-bit one-way digest)" },
      { label: "Nepal Cyber Law", value: "ETA 2063 B.S. (2006 A.D.)" },
      { label: "Auth Factors (MFA)", value: "Knowledge + Possession + Biometric" },
    ],
    howItWorks: [
      "Symmetric Encryption (AES): Both sender and receiver share an identical secret key to scramble and unscramble bulk data rapidly at gigabit throughput.",
      "Asymmetric Public-Key Cryptography (RSA): Public key is distributed openly to encrypt messages or verify signatures; ONLY the owner's secret Private key can decrypt or sign.",
      "One-Way Cryptographic Hashing (SHA-256): Maps any file or password into a fixed 256-bit fingerprint; changing even 1 bit completely alters the hash (Avalanche Effect) and cannot be reversed.",
      "Digital Signatures & Non-Repudiation: Sender hashes a document and signs the hash with their Private key; anyone can verify authenticity and zero tampering using the sender's Public key.",
      "Defense-in-Depth & Legal Enforcement: Firewalls, EDR anti-malware, MFA, encrypted backups, and cybercrime statutes (Nepal ETA 2063) deter technical and social-engineering attacks.",
    ],
    types: [
      {
        name: "Symmetric vs Asymmetric Encryption",
        syntax: "Symmetric: AES/DES (Fast, 1 key) | Asymmetric: RSA/ECC (Key pair, Digital Sig)",
        description:
          "Symmetric solves bulk speed; Asymmetric solves secure key exchange and digital authentication over untrusted networks.",
      },
      {
        name: "Malware Taxonomy (Virus, Worm, Trojan, Ransomware, Spyware)",
        syntax: "Virus (Needs host file) | Worm (Self-spreads) | Ransomware (Encrypts files)",
        description:
          "Keyloggers capture keystrokes silently; Rootkits hide privileged attacker backdoors inside the OS kernel.",
      },
      {
        name: "Social Engineering & Web Attacks",
        syntax: "Phishing · Spear-Phishing · Baiting · Man-in-the-Middle (MitM) · DDoS",
        description:
          "Phishing lures victims via spoofed emails/SMS links; DDoS floods servers with botnet traffic to break Availability.",
      },
      {
        name: "Intellectual Property Rights (IPR)",
        syntax: "Copyright (Code/Books) · Patent (Inventions) · Trademark (Brand Logos)",
        description:
          "Protects original creators legally against software piracy, plagiarism, and counterfeit branding.",
      },
    ],
    overview:
      "Cybersecurity pairs mathematical cryptography (AES, RSA, SHA-256) and layered network defenses with ethical digital citizenship and Nepal's Electronic Transaction Act (ETA 2063).",
    keyPrinciples: [
      "CIA Triad: Encryption protects Confidentiality; Hashing/HMAC protects Integrity; Backups & Redundancy protect Availability.",
      "Never store user passwords in plaintext or reversible encryption—store salted one-way password hashes (bcrypt/Argon2/SHA-256).",
      "Digital Signatures guarantee Authentication (who signed it), Integrity (unchanged), and Non-repudiation (signer cannot deny signing).",
      "Cyber Ethics mandates respecting privacy, avoiding plagiarism, verifying news before sharing, and responsibly recycling toxic e-waste.",
    ],
    concepts: [
      {
        name: "Nepal Electronic Transaction Act (ETA 2063)",
        formula: "Sections on Digital Signatures + Office of Controller + IT Tribunal",
        explanation:
          "Grants legal equivalence to electronic contracts/signatures in Nepal and criminalizes hacking, unauthorized access, identity theft, and cyber harassment.",
        examNote: "NEB Class 11 reliably tests the CIA Triad, Virus vs Worm vs Trojan differences, and main provisions of Nepal's ETA 2063.",
      },
      {
        name: "Public-Private Key Digital Signature Flow",
        formula: "Sign with Sender PRIVATE Key -> Verify with Sender PUBLIC Key",
        explanation:
          "Opposite of encryption! To keep data secret you encrypt with Receiver's PUBLIC key; to prove who sent it you sign with Sender's PRIVATE key.",
      },
      {
        name: "3-2-1 Backup Strategy vs Ransomware",
        formula: "3 Copies · 2 Different Media · 1 Offline/Air-gapped Offsite Copy",
        explanation:
          "Immutable offline backups let organizations restore clean systems without paying cyber extortionists.",
      },
      {
        name: "Digital Footprint & Cyberbullying Prevention",
        formula: "Active Footprint (Posts/Forms) + Passive Footprint (IP/Cookies/Trackers)",
        explanation:
          "Every online interaction leaves persistent metadata; strict privacy settings and strong unique passphrases minimize exposure.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Encryption: E_k(P) = C, D_k(C) = P; Brute-Force Key Space = 2^(key_bits) guesses",
      complexityAndProtocols: "SHA-256 Collision Resistance (~2^128 ops); TLS 1.3 Certificate Chain via Trusted CA",
      realWorldApplications: "Online banking OTP + TLS, Nagarik App digital identity, hospital HIPAA/patient privacy, and forensic audits.",
    },
    architectureAndEdgeNotes:
      "Compression shrinks data size (reversible without a key); Encoding like Base64/ASCII changes format for transport (NOT security!); Encryption scrambles data requiring a secret key; Hashing is ONE-WAY and cannot be decrypted back!",
    commonMistakes: [
      "Saying Hashing can be 'decrypted' back to the original password: hashes (MD5/SHA-256) are strictly one-way digests.",
      "Confusing Encoding (Base64/UTF-8) with Encryption: anyone can decode Base64 without any secret key.",
      "Thinking an antivirus alone stops Phishing: human verification of sender domains and MFA stop credential theft.",
    ],
    quickFacts: [
      "The Controller of Certification (OCC) in Nepal oversees licensed digital signature Certifying Authorities under ETA 2063.",
      "AES-128/256 replaced older 56-bit DES after brute-force hardware broke DES.",
      "RSA stands for Rivest–Shamir–Adleman (1977), relying on the difficulty of factoring huge prime products.",
      "Zero-Day vulnerability means a software flaw unknown to the vendor with no patch released yet.",
      "Software Piracy includes unauthorized copying, cracking license keys, or exceeding seat licenses.",
    ],
  },
];
