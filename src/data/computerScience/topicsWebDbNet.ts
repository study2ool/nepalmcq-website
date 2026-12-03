import type { CsTopic } from "./types";
import { CS_IMAGES } from "../../assets/assetPaths";

export const CS_WEB_DB_NET_TOPICS: CsTopic[] = [
  {
    id: "dbms-relational-normalization",
    name: "DBMS Architecture, ER Model & Normalization",
    domain: "Database & Networking",
    gradeLevel: "Class 12",
    subtitle: "RDBMS keys (PK, FK, Candidate), ER cardinality, 1NF/2NF/3NF & ACID properties",
    heroSyntax: "1NF (Atomic) -> 2NF (No Partial Dep.) -> 3NF (No Transitive Dep.)",
    image: CS_IMAGES.dbmsNetwork,
    whatIsIt:
      "A Database Management System (DBMS) is specialized software for defining, storing, querying, and safeguarding structured relational tables—enforcing referential integrity, eliminating data anomalies via normalization, and guaranteeing reliable concurrent transactions.",
    whereApplied:
      "Banking ledgers, university student information systems, hospital records, e-commerce inventories, and Class 12 NEB Database Management Systems.",
    purpose:
      "To eliminate redundant data storage, prevent insertion/update/deletion anomalies, and ensure multi-user concurrent transactions remain atomic and consistent.",
    keyMetrics: [
      { label: "Relational Terms", value: "Relation=Table, Tuple=Row, Attr=Col" },
      { label: "Degree vs Cardinality", value: "Degree = #Cols | Cardinality = #Rows" },
      { label: "1NF Requirement", value: "Atomic values (no repeating groups)" },
      { label: "2NF Requirement", value: "1NF + No Partial Dependency on PK" },
      { label: "3NF Requirement", value: "2NF + No Transitive Dependency" },
      { label: "ACID Guarantees", value: "Atomicity, Consistency, Isolation, Durability" },
    ],
    howItWorks: [
      "ER Conceptual Modeling: Identify Entities (rectangles), Attributes (ovals), and Relationships (diamonds) with cardinality constraints (1:1, 1:N, M:N).",
      "Schema & Key Selection: Convert entities into relational tables, selecting minimal Candidate Keys as Primary Keys (NOT NULL + UNIQUE) and Foreign Keys to link tables.",
      "Normalization Pipeline (1NF -> 3NF): Split multi-valued cells (1NF), remove non-key dependencies on partial composite keys (2NF), and isolate non-key-to-non-key transitive chains (3NF).",
      "Referential Integrity Enforcement: Prevent orphaned Foreign Keys using ON DELETE CASCADE or RESTRICT rules across parent-child relations.",
      "Transaction Logging (ACID): Write-ahead logging ensures either all steps of a transfer commit permanently or roll back completely on failure.",
    ],
    types: [
      {
        name: "Database Models (Hierarchical, Network, Relational, NoSQL)",
        syntax: "Hierarchical (Tree) | Network (Graph) | RDBMS (Tables/SQL) | NoSQL (Docs)",
        description:
          "RDBMS (E.F. Codd) organizes data into mathematical relations linked by Primary/Foreign Keys; NoSQL stores flexible JSON/key-value documents.",
      },
      {
        name: "Database Keys (Super, Candidate, Primary, Alternate, Foreign)",
        syntax: "Candidate subset of Super Key -> 1 chosen as Primary Key; others = Alternate",
        description:
          "Primary Key uniquely identifies each tuple with zero NULLs; Foreign Key references a Primary Key in another (or same) table.",
      },
      {
        name: "Normal Forms (1NF, 2NF, 3NF, BCNF)",
        syntax: "3NF: Every non-prime attr depends solely on the key, the whole key, nothing but the key",
        description:
          "Step-by-step decomposition reducing insert, update, and delete anomalies across multi-entity tables.",
      },
      {
        name: "Centralized vs Distributed Database",
        syntax: "Single Server Host vs Replicated/Sharded Multi-Site Nodes",
        description:
          "Distributed DBMS replicates or fragments tables geographically for fault tolerance and low regional read latency.",
      },
    ],
    overview:
      "Well-normalized relational databases enforce strict integrity rules through Primary/Foreign Keys and ACID transactions—making data consistent, secure, and scalable.",
    keyPrinciples: [
      "Primary Key values MUST be unique and NEVER NULL; Foreign Keys MAY contain duplicates and NULLs (unless constrained).",
      "M:N (Many-to-Many) ER relationships always resolve into a third junction/bridge table holding Foreign Keys from both entities.",
      "2NF only applies when a table has a composite Primary Key; any 1NF table with a single-column PK is automatically in 2NF.",
      "Data Security relies on DBA authorization (GRANT/REVOKE), views, encryption, and periodic backups.",
    ],
    concepts: [
      {
        name: "Insertion, Update & Deletion Anomalies",
        formula: "Unnormalized table -> Duplication -> Inconsistent partial edits",
        explanation:
          "Storing DepartmentAddress inside every Student row causes update anomalies if the department moves and deletion anomalies if the last student graduates.",
        examNote: "NEB Class 12 frequently asks to convert an unnormalized Student/Order table into 1NF, 2NF, and 3NF step by step.",
      },
      {
        name: "Three-Schema Architecture & Data Independence",
        formula: "External (Views) <-> Conceptual (Logical Schema) <-> Internal (Physical Storage)",
        explanation:
          "Logical data independence shields user views when columns change; physical independence allows changing indexes/disks without altering apps.",
      },
      {
        name: "Entity-Relationship (ER) Symbols",
        formula: "Rectangle=Entity | Ellipse=Attribute | Diamond=Relation | Double Oval=Multivalued",
        explanation:
          "Standard Chen/Crow's Foot notation maps real-world business rules cleanly before SQL table creation.",
      },
      {
        name: "ACID Transaction Properties",
        formula: "Atomicity (All/None) · Consistency (Valid constraints) · Isolation · Durability",
        explanation:
          "Ensures bank fund transfers never deduct money from Account A without crediting Account B.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "FK REFERENCES Parent(PK) ON DELETE RESTRICT; Degree = Cols; Cardinality = Rows",
      complexityAndProtocols: "3NF preserves both functional dependencies and lossless-join decomposition",
      realWorldApplications: "MySQL, PostgreSQL, Oracle Database, banking core ledgers, and NEB exam record databases.",
    },
    architectureAndEdgeNotes:
      "Over-normalizing to 4NF/5NF can slow heavy read-analytics queries by requiring 8+ table joins; high-traffic analytics warehouses selectively denormalize for read speed while OLTP operational databases enforce 3NF.",
    commonMistakes: [
      "Saying Foreign Keys must be unique: Foreign Keys can repeat many times (e.g., 50 students referencing 1 DepartmentID).",
      "Confusing Table Degree (number of columns) with Cardinality (number of rows).",
      "Thinking 3NF eliminates all redundancy: Foreign Keys remain intentionally duplicated to join normalized tables.",
    ],
    quickFacts: [
      "Dr. E.F. Codd proposed the Relational Database Model in 1970.",
      "Data Dictionary (Metadata) stores schemas, data types, and table constraints inside the DBMS.",
      "DBA (Database Administrator) manages schema design, backups, tuning, and user privileges.",
      "Domain refers to the set of all permitted values for a given attribute column.",
      "A Composite Key combines 2 or more attributes together to achieve uniqueness.",
    ],
  },
  {
    id: "sql-queries-indexing",
    name: "Structured Query Language (SQL) & Joins",
    domain: "Database & Networking",
    gradeLevel: "Class 12",
    subtitle: "DDL, DML, DCL, TCL, SELECT execution order, GROUP BY/HAVING & Relational Joins",
    heroSyntax: "SELECT col, COUNT(*) FROM t WHERE ... GROUP BY col HAVING COUNT(*) > 1 ORDER BY ...",
    image: "/images/computer-science/sql-queries-indexing.svg",
    whatIsIt:
      "SQL (Structured Query Language) is the declarative ANSI/ISO language used to create relational schemas (DDL), manipulate records (DML), control permissions (DCL), manage transactions (TCL), and query multi-table insights.",
    whereApplied:
      "Backends of web apps, MySQL/PostgreSQL/SQLite engines, analytics dashboards, and NEB Class 12 SQL query writing problems.",
    purpose:
      "To state WHAT data set you want declaratively while letting the RDBMS query optimizer choose optimal B-Tree index scans and join algorithms.",
    keyMetrics: [
      { label: "DDL Commands", value: "CREATE, ALTER, DROP, TRUNCATE" },
      { label: "DML Commands", value: "SELECT, INSERT, UPDATE, DELETE" },
      { label: "DCL / TCL Commands", value: "GRANT, REVOKE / COMMIT, ROLLBACK" },
      { label: "Execution Order", value: "FROM->WHERE->GROUP BY->HAVING->SELECT" },
      { label: "DELETE vs TRUNCATE", value: "Row-wise DML vs Instant DDL reset" },
      { label: "B-Tree Index Speed", value: "O(log N) lookup vs O(N) scan" },
    ],
    howItWorks: [
      "Schema Creation (DDL): Define tables, data types (INT, VARCHAR, DATE), and constraints (PRIMARY KEY, NOT NULL, CHECK, FOREIGN KEY).",
      "Filtering & Joining (FROM / JOIN / WHERE): Combine related tables on matching PK=FK keys and filter individual rows before aggregation.",
      "Aggregation (GROUP BY / HAVING): Collapse matching rows into summary buckets using COUNT(), SUM(), AVG(), MAX(), MIN(), filtering groups via HAVING.",
      "Projection & Sorting (SELECT / DISTINCT / ORDER BY): Compute final output columns, eliminate duplicates, and sort ASC or DESC.",
      "Query Optimization & B-Tree Indexing: Balanced B-Tree indexes keep sorted pointers to disk blocks so WHERE lookups avoid slow full-table scans.",
    ],
    types: [
      {
        name: "DDL vs DML vs DCL vs TCL",
        syntax: "DDL=Structure (auto-commits) | DML=Rows (can ROLLBACK)",
        description:
          "DDL alters table definitions (CREATE/DROP/ALTER); DML reads/modifies tuple data (SELECT/INSERT/UPDATE/DELETE); DCL grants access.",
      },
      {
        name: "INNER, LEFT, RIGHT & FULL OUTER JOIN",
        syntax: "INNER: matching rows | LEFT: all left + NULL unmatched right",
        description:
          "INNER JOIN drops unmatched tuples; LEFT OUTER JOIN preserves every row from the left table even without a partner on the right.",
      },
      {
        name: "WHERE vs HAVING Clause",
        syntax: "WHERE filters raw rows | HAVING filters grouped aggregates",
        description:
          "You cannot write WHERE COUNT(*) > 5 because WHERE runs BEFORE GROUP BY; aggregate filters belong in HAVING.",
      },
      {
        name: "DELETE vs TRUNCATE vs DROP",
        syntax: "DELETE (keeps table, logs rows) | TRUNCATE (clears all rows) | DROP (deletes table)",
        description:
          "DROP removes both table data and schema definition completely from the database.",
      },
    ],
    overview:
      "SQL gives concise, declarative control over relational data—separating row filtering (WHERE) from aggregate group filtering (HAVING) and speeding lookups with B-Tree indexes.",
    keyPrinciples: [
      "SQL keywords are case-insensitive, while string literal comparisons may be case-sensitive depending on collation.",
      "In SQL, NULL means unknown/missing—always test with IS NULL or IS NOT NULL, NEVER '= NULL'.",
      "Pattern matching uses LIKE with '%' (zero or more chars) and '_' (exactly one char).",
      "Every UPDATE or DELETE without a WHERE clause modifies or erases EVERY row in the table!",
    ],
    concepts: [
      {
        name: "SQL Logical Evaluation Order",
        formula: "1. FROM/JOIN -> 2. WHERE -> 3. GROUP BY -> 4. HAVING -> 5. SELECT -> 6. ORDER BY",
        explanation:
          "Explains why column aliases created in SELECT cannot normally be referenced in WHERE, yet work inside ORDER BY.",
        examNote: "Writing CREATE TABLE, INSERT INTO, UPDATE ... SET ... WHERE, and SELECT ... ORDER BY queries is tested every year in NEB Class 12.",
      },
      {
        name: "Aggregate Functions & NULL Handling",
        formula: "COUNT(*) counts NULLs  |  COUNT(col), SUM(col), AVG(col) skip NULLs",
        explanation:
          "Knowing whether COUNT includes NULL rows avoids subtle reporting errors.",
      },
      {
        name: "Subqueries & Views",
        formula: "CREATE VIEW top_students AS SELECT ... WHERE marks >= 80;",
        explanation:
          "A View is a saved virtual table computed dynamically from a query, simplifying complex joins and restricting column visibility.",
      },
      {
        name: "B-Tree Indexing Trade-Offs",
        formula: "Fast SELECT O(log n) vs Slightly slower INSERT/UPDATE index maintenance",
        explanation:
          "Primary keys automatically get indexes; adding extra indexes speeds reads at the cost of extra disk space and write overhead.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "SELECT s.name, d.dname FROM student s INNER JOIN dept d ON s.dept_id = d.id WHERE s.gpa >= 3.5 ORDER BY s.gpa DESC;",
      complexityAndProtocols: "Indexed Point Query: O(log N) | Full Table Scan: O(N) | Hash Join: O(M + N)",
      realWorldApplications: "Student result queries, e-commerce order joins, financial reporting, and analytics warehouses.",
    },
    architectureAndEdgeNotes:
      "Always wrap multi-statement edits (like debit + credit) in BEGIN TRANSACTION ... COMMIT/ROLLBACK, and double-check your WHERE filter by running a SELECT first before executing DELETE!",
    commonMistakes: [
      "Writing WHERE name = NULL instead of WHERE name IS NULL (comparisons with NULL always evaluate to UNKNOWN/false).",
      "Using non-aggregated columns in SELECT that are missing from the GROUP BY clause.",
      "Forgetting single quotes around string and date literals ('Kathmandu', '2026-01-15').",
    ],
    quickFacts: [
      "BETWEEN a AND b in SQL is inclusive of both endpoints [a, b].",
      "IN ('Pokhara', 'Lalitpur') cleanly replaces chained OR conditions.",
      "Wildcard '_' matches one character; '%' matches zero or more characters.",
      "DISTINCT removes duplicate rows from the SELECT result set.",
      "SQLite stores an entire SQL database inside a single cross-platform file.",
    ],
  },
  {
    id: "networking-osi-tcpip",
    name: "Data Communication, Topologies & OSI/TCP-IP",
    domain: "Database & Networking",
    gradeLevel: "Class 12",
    subtitle: "Simplex/Duplex, Twisted Pair vs Optical Fiber, Star/Mesh topologies & 7-Layer OSI",
    heroSyntax: "Physical -> Data Link -> Network -> Transport -> Session -> Presentation -> Application",
    image: "/images/computer-science/networking-osi-tcpip.svg",
    whatIsIt:
      "Computer Networking interconnects autonomous computing devices across guided cables or wireless RF channels to share data, services, and peripherals using standardized layered protocol architectures (7-layer OSI and 4-layer TCP/IP).",
    whereApplied:
      "LAN campus networks, fiber-optic ISPs, Wi-Fi wireless hotspots, cloud backbones, and Class 12 NEB Data Communication & Networking.",
    purpose:
      "To achieve reliable, vendor-independent data transmission across heterogeneous hardware by encapsulating payloads cleanly at each protocol layer.",
    keyMetrics: [
      { label: "OSI Model Layers", value: "7 Layers (PDN -> TSPA)" },
      { label: "TCP/IP Layers", value: "4 Layers (Link, Internet, Transport, App)" },
      { label: "Mesh Cable Formula", value: "Links = N(N - 1) / 2" },
      { label: "Optical Fiber Core", value: "Total Internal Reflection (Zero EMI)" },
      { label: "TCP vs UDP", value: "Reliable 3-Way Handshake vs Fast Datagram" },
      { label: "UTP Ethernet", value: "RJ-45 Cat6 (1–10 Gbps up to 100 m)" },
    ],
    howItWorks: [
      "Transmission Modes: Signals travel one-way (Simplex: TV broadcast), alternating both ways (Half-Duplex: Walkie-talkie), or simultaneous two-way (Full-Duplex: Switched Ethernet/Phone).",
      "Physical Media Propagation: Copper (UTP/STP/Coaxial) conducts electrical pulses; Optical Fiber carries modulated light pulses immunely across kilometers; Radio/Microwave/Satellite carries EM waves.",
      "Layer Encapsulation (Top-Down): Application data gets Transport headers (TCP ports -> Segment), Network headers (IP -> Packet), and Data Link headers/trailers (MAC -> Frame) before bit transmission.",
      "Error Detection & Flow Control: CRC checksums at Layer 2 detect bit flips; TCP ACKs and sliding windows at Layer 4 retransmit dropped packets in order.",
      "Topology Routing: Switches forward Layer 2 frames locally via MAC tables inside Star LANs, while Routers forward Layer 3 IP packets across global WANs.",
    ],
    types: [
      {
        name: "Transmission Modes (Simplex, Half-Duplex, Full-Duplex)",
        syntax: "Simplex (1-way) | Half (2-way alternating) | Full (2-way simultaneous)",
        description:
          "Full-duplex modern switches eliminate CSMA/CD collisions by giving send and receive dedicated wire pairs.",
      },
      {
        name: "Guided Media (UTP, STP, Coaxial, Fiber Optic)",
        syntax: "Twisted Pair (RJ45) < Coaxial (BNC) < Optical Fiber (Single/Multi-mode)",
        description:
          "Twisting cancels crosstalk interference; single-mode fiber achieves tens of Tbps with minimal attenuation and complete immunity to EMI.",
      },
      {
        name: "Network Topologies (Bus, Star, Ring, Mesh, Hybrid)",
        syntax: "Star: Central Switch | Mesh: N(N-1)/2 links (highest fault tolerance)",
        description:
          "Star is easiest to troubleshoot and add nodes (single switch failure point); Mesh has redundant paths for core backbones.",
      },
      {
        name: "LAN, MAN & WAN Networks",
        syntax: "PAN (~10m) < LAN (Building) < MAN (City) < WAN (Global Internet)",
        description:
          "Classified by geographic span, ownership, and data transmission technologies.",
      },
    ],
    overview:
      "The 7-layer OSI reference model and practical 4-layer TCP/IP stack divide networking into modular layers—from physical photons/voltages up to application HTTP/SMTP APIs.",
    keyPrinciples: [
      "Physical (bits), Data Link (frames/MAC), Network (packets/IP), Transport (segments/TCP-UDP Ports), Session/Presentation/Application (HTTP/DNS/TLS).",
      "Optical fiber works by Total Internal Reflection inside a high-refractive-index glass core surrounded by lower-index cladding.",
      "TCP guarantees ordered, lossless delivery (Web, Email, File Transfer); UDP prioritizes ultra-low latency without retransmits (VoIP, Live Video, DNS).",
      "Twisted pairs cancel electromagnetic crosstalk by winding conductors in pairs at calibrated twist rates.",
    ],
    concepts: [
      {
        name: "7-Layer OSI Model & PDUs",
        formula: "7.App · 6.Pres · 5.Sess (Data) -> 4.Trans (Segment) -> 3.Net (Packet) -> 2.Link (Frame) -> 1.Phys (Bits)",
        explanation:
          "Each layer communicates logically with its peer layer on the remote machine while serving only the layer directly above it.",
        examNote: "NEB Class 12 routinely asks to explain all 7 OSI layers with their functions and hardware devices (Hub=L1, Switch=L2, Router=L3).",
      },
      {
        name: "Star vs Bus vs Mesh Topology Trade-Offs",
        formula: "Full Mesh Cables = N(N - 1)/2  |  Ports per node = N - 1",
        explanation:
          "For 6 nodes, full mesh needs 15 dedicated cables; Star needs only 6 cables to a central switch.",
      },
      {
        name: "TCP Three-Way Handshake",
        formula: "Client --SYN--> Server --SYN-ACK--> Client --ACK--> Connected",
        explanation:
          "Synchronizes initial sequence numbers on both ends before reliable byte streaming begins.",
      },
      {
        name: "Multiplexing (FDM, TDM, WDM)",
        formula: "FDM (Freq bands) | TDM (Time slots) | WDM (Laser colors in Fiber)",
        explanation:
          "Shares a single expensive backbone wire or optical strand simultaneously across hundreds of independent channels.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Bandwidth (Hz) vs Throughput (bps); Mesh Links = N(N-1)/2; Shannon Cap C = B log2(1 + SNR)",
      complexityAndProtocols: "Layers: Hub/Repeater (L1) · Switch/Bridge/NIC (L2) · Router (L3) · Gateway/Firewall (L4-L7)",
      realWorldApplications: "ISP GPON FTTH broadband in Nepal, campus Wi-Fi 6 LANs, cloud data centers, and undersea fiber cables.",
    },
    architectureAndEdgeNotes:
      "Bandwidth (analog Hz or link bit capacity) is the maximum theoretical pipe size, whereas Throughput is the actual achieved transfer rate in bps after protocol overhead and congestion.",
    commonMistakes: [
      "Placing Routers at Layer 2 or Switches at Layer 1: Hubs are L1 dumb repeaters, Switches are L2 MAC forwarders, and Routers are L3 IP forwarders.",
      "Confusing Bit Rate (bits/sec) with Baud Rate (signal symbol changes/sec).",
      "Saying Presentation layer handles routing: Presentation (Layer 6) handles encryption, compression, and encoding (UTF-8/JPEG/TLS).",
    ],
    quickFacts: [
      "Standard Ethernet RJ-45 UTP cable has 8 copper wires arranged as 4 twisted pairs.",
      "MAC address is a burn-in 48-bit (12 hex digit) Layer 2 physical identifier (e.g., 00:1A:2B:3C:4D:5E).",
      "Repeater regenerates attenuated Layer 1 signals past 100 m cable limits.",
      "A Bridge/Switch splits collision domains per port, unlike a Hub which shares one collision domain.",
      "Coaxial cables use a copper core, dielectric insulator, braided shield, and outer jacket.",
    ],
  },
  {
    id: "ip-addressing-routing-security",
    name: "IP Addressing, Subnetting, DNS & Network Security",
    domain: "Database & Networking",
    gradeLevel: "Class 12",
    subtitle: "IPv4 Classes A/B/C, CIDR subnetting, IPv6, DNS/DHCP/HTTPS & Firewalls",
    heroSyntax: "IPv4 = 32-bit (2^32) | IPv6 = 128-bit | Usable Hosts = 2^h - 2",
    image: "/images/computer-science/ip-addressing-routing-security.svg",
    whatIsIt:
      "IP Addressing and Application Protocols govern how every host gets a logical network address (IPv4/IPv6), resolves human domain names (DNS), discovers dynamic leases (DHCP), and secures traffic via TLS encryption and firewalls.",
    whereApplied:
      "Internet routing, corporate VLAN subnetting, HTTPS web encryption, DNS resolution, and Class 12 NEB IP/Networking examinations.",
    purpose:
      "To route packets unambiguously across billions of global hosts while guarding traffic against eavesdropping, spoofing, and unauthorized intrusion.",
    keyMetrics: [
      { label: "IPv4 vs IPv6 Width", value: "32-bit dotted dec vs 128-bit hex" },
      { label: "Class A / B / C First Octet", value: "A: 1-126 | B: 128-191 | C: 192-223" },
      { label: "Loopback IPv4 / IPv6", value: "127.0.0.1 / ::1" },
      { label: "Key Well-Known Ports", value: "HTTP:80 · HTTPS:443 · DNS:53 · SSH:22" },
      { label: "Private IPv4 Ranges", value: "10.x, 172.16-31.x, 192.168.x" },
      { label: "Subnet Host Formula", value: "Usable Hosts = 2^(32 - CIDR) - 2" },
    ],
    howItWorks: [
      "IPv4 Classful & CIDR Partitioning: Bitwise AND between an IPv4 address and its Subnet Mask separates the Network Prefix from the Host ID.",
      "DHCP Dynamic Lease (DORA): New devices broadcast Discover -> receive Offer -> send Request -> obtain Ack IP/Gateway/DNS automatically.",
      "DNS Name Resolution: Recursive resolver queries Root -> TLD (.np/.com) -> Authoritative nameserver to translate 'nepalmcq.edu.np' into an IP.",
      "NAT & Default Gateway Routing: Home/college routers translate private 192.168.x.x LAN addresses to a single public ISP IP using NAT/PAT.",
      "Cryptographic & Firewall Security: TLS/HTTPS encrypts payloads with asymmetric handshake + symmetric AES session keys while firewalls filter unauthorized ports.",
    ],
    types: [
      {
        name: "IPv4 Classful Ranges & Default Masks",
        syntax: "Class A (/8, 255.0.0.0) · Class B (/16, 255.255.0.0) · Class C (/24, 255.255.255.0)",
        description:
          "Class D (224–239) handles multicast and Class E (240–255) is experimental; 127.0.0.0/8 is reserved for local loopback testing.",
      },
      {
        name: "IPv4 vs IPv6 Architecture",
        syntax: "IPv4: 4.3B addresses (192.168.1.1) | IPv6: 3.4×10^38 (2001:db8::1)",
        description:
          "IPv6 eliminates address exhaustion, removes NAT complexity, embeds native IPsec support, and simplifies router headers.",
      },
      {
        name: "Symmetric vs Asymmetric Encryption",
        syntax: "Symmetric (AES: 1 shared secret key) | Asymmetric (RSA/ECC: Public + Private key)",
        description:
          "HTTPS uses asymmetric keys initially to verify server certificates and exchange a fast symmetric AES key for bulk encryption.",
      },
      {
        name: "Application Protocols (HTTP/HTTPS, FTP, SMTP, POP3/IMAP, DNS)",
        syntax: "SMTP sends mail (25/587) | IMAP syncs folders (143/993) | HTTP/S (80/443)",
        description:
          "Standard TCP/UDP port numbers route incoming server requests to the exact daemon service.",
      },
    ],
    overview:
      "Every online click triggers DHCP leasing, DNS translation, CIDR subnet routing, NAT translation, and TLS cryptographic handshakes seamlessly across Layer 3–7 protocols.",
    keyPrinciples: [
      "For any subnet, the ALL-0s host ID is the Network Address and ALL-1s host ID is the Broadcast Address—leaving 2^h - 2 usable host IPs.",
      "Private RFC 1918 IP addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) cannot be routed directly on the public Internet without NAT.",
      "Symmetric encryption encrypts bulk data 1000x faster than asymmetric RSA, but asymmetric keys solve secure key distribution.",
      "A Firewall enforces stateful packet/port rules; an IDS/IPS detects or actively blocks intrusion signatures.",
    ],
    concepts: [
      {
        name: "CIDR Subnetting Calculations",
        formula: "/26 Mask = 255.255.255.192 -> 6 host bits -> 2^6 - 2 = 62 usable hosts",
        explanation:
          "Borrowing k host bits from a Class C /24 creates 2^k smaller subnets, cutting broadcast congestion and conserving IPv4 space.",
        examNote: "Recognizing Class A/B/C IP ranges (especially 127.x loopback trap!) and matching port numbers are frequent NEB MCQs.",
      },
      {
        name: "DNS Hierarchy & Caching",
        formula: "Browser Cache -> OS Resolver -> ISP Recursive -> Root (.) -> .np -> Authoritative",
        explanation:
          "TTL (Time To Live) caches resolved A/AAAA records locally so repeat visits connect in sub-milliseconds.",
      },
      {
        name: "ARP (Address Resolution Protocol)",
        formula: "Known Layer-3 IP -> ARP Broadcast -> Target Layer-2 MAC Address",
        explanation:
          "Bridges logical IP addressing to physical Ethernet MAC frames on the local subnet.",
      },
      {
        name: "Digital Signatures & SSL/TLS Certificates",
        formula: "Hash(Msg) encrypted with Private Key = Signature (Authenticity + Integrity)",
        explanation:
          "Verifies that a message or website genuinely originated from the claimed owner and was never altered in transit.",
      },
    ],
    syntaxAndProtocols: {
      coreSyntaxAndFormulas: "Network ID = IP & SubnetMask; Broadcast = NetworkID | ~SubnetMask; Usable Hosts = 2^(32-prefix) - 2",
      complexityAndProtocols: "Ports: FTP(20/21), SSH(22), SMTP(25), DNS(53), DHCP(67/68), HTTP(80), POP3(110), IMAP(143), HTTPS(443)",
      realWorldApplications: "Enterprise VLANs, campus Wi-Fi captive portals, TLS 1.3 web banking, and VPN encrypted tunnels.",
    },
    architectureAndEdgeNotes:
      "An IP address starting with 127 (e.g., 127.0.0.1) is NOT a valid public Class A network IP—the entire 127.0.0.0/8 block is permanently reserved for internal host loopback testing!",
    commonMistakes: [
      "Assigning the Network Address (.0 in /24) or Broadcast Address (.255 in /24) to an end-user PC.",
      "Confusing SMTP (outbound email push) with POP3/IMAP (inbound mailbox retrieval).",
      "Assuming IPv4 octet values can exceed 255 (e.g., 192.168.256.1 is invalid since each octet is 8 bits: 0–255).",
    ],
    quickFacts: [
      "IPv6 uses 8 groups of 4 hexadecimal digits separated by colons (128 bits total).",
      "DHCP stands for Dynamic Host Configuration Protocol (DORA: Discover, Offer, Request, Ack).",
      "HTTPS wraps HTTP inside TLS encryption on TCP port 443.",
      "Ping uses ICMP Echo Request/Reply to measure RTT latency and reachability.",
      "Subnet mask 255.255.255.0 corresponds to /24 CIDR notation.",
    ],
  },
];
