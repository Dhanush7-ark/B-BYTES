export type ExhibitionWingId = "clients" | "programming" | "database" | "blockchain";

export interface ExhibitionWing {
  id: ExhibitionWingId;
  name: string;
  subtitle: string;
  /** Distance s along corridor centerline (0 .. CORRIDOR_LENGTH) */
  corridorS: number;
}

export interface ArtworkData {
  id: string;
  title: string;
  artist: string;
  year: string;
  medium: string;
  wing: ExhibitionWingId;
  description: string;
  /** Optional PNG/JPG logo asset rendered untouched on white museum mat */
  logoSrc?: string;
  /** Optional full-bleed custom artwork replacement URL */
  imageUrl?: string;
  /** 3D position on left or right curved wall */
  position: [number, number, number];
  /** Y rotation facing inward perpendicular to curved wall */
  rotationY: number;
  /** Frame dimensions [width, height] */
  size: [number, number];
  /** Distance s along corridor centerline */
  corridorS: number;
  side: "left" | "right";
}

export const CORRIDOR_Z_START = 12.0;
export const CORRIDOR_LENGTH = 92.0;
export const CORRIDOR_HALF_WIDTH = 4.3;
export const CORRIDOR_WALL_HEIGHT = 4.35;
export const CORRIDOR_VAULT_RISE = 1.35;

const CURVE_FREQ = 0.082;
const CURVE_AMP = 3.5;

/**
 * Evaluates the smooth S-curved museum corridor centerline & local basis at distance `s` (0..CORRIDOR_LENGTH).
 */
export function getCorridorFrame(s: number) {
  const z = CORRIDOR_Z_START - s;
  const x = Math.sin(s * CURVE_FREQ) * CURVE_AMP;

  // Derivative with respect to s: dx/ds, dz/ds = -1
  const dx = CURVE_AMP * CURVE_FREQ * Math.cos(s * CURVE_FREQ);
  const dz = -1;
  const len = Math.hypot(dx, dz);

  // Unit forward tangent (pointing deeper into gallery)
  const fx = dx / len;
  const fz = dz / len;

  // Unit rightward normal (forward x UP): (-fz, fx) = (1/len, dx/len)
  const rx = -fz;
  const rz = fx;

  return {
    x,
    z,
    fx,
    fz,
    rx,
    rz,
  };
}

export const EXHIBITION_WINGS: ExhibitionWing[] = [
  {
    id: "clients",
    name: "Clients & Recognitions",
    subtitle: "NSDC · Skill India · APSSDC · APSCHE · Startup India · MSME · ISO",
    corridorS: 6,
  },
  {
    id: "programming",
    name: "Programming",
    subtitle: "React · Android · Solidity · Node.js · Vue · Angular · Python · Swift",
    corridorS: 23,
  },
  {
    id: "database",
    name: "Database & Cloud",
    subtitle: "MongoDB · AWS · Lambda · PostgreSQL · Supabase · Kubernetes · MySQL",
    corridorS: 48,
  },
  {
    id: "blockchain",
    name: "Blockchain",
    subtitle: "Polkadot · Polygon · Arbitrum · Solana · TRON · Avalanche · Ethereum · BNB",
    corridorS: 69,
  },
];

interface RawExhibitSpec {
  id: string;
  title: string;
  wing: ExhibitionWingId;
  medium: string;
  description: string;
  logoSrc?: string;
}

const RAW_EXHIBITS: RawExhibitSpec[] = [
  // ─── ZONE 1: CLIENTS & RECOGNITIONS (8 — 4 Left, 4 Right) ─────────────
  {
    id: "client-nsdc",
    title: "NSDC",
    wing: "clients",
    medium: "National Skill Development Corporation",
    logoSrc: "/clients/nsdc.png",
    description: "Strategic national skill transformation & digital workforce development partner.",
  },
  {
    id: "client-skill-india",
    title: "Skill India",
    wing: "clients",
    medium: "Kaushal Bharat · Kushal Bharat",
    logoSrc: "/clients/skill-india.png",
    description: "Empowering next-generation technical talent across emerging engineering domains.",
  },
  {
    id: "client-apssdc",
    title: "Skill AP · APSSDC",
    wing: "clients",
    medium: "AP State Skill Development Corp",
    logoSrc: "/clients/apssdc.png",
    description: "State-wide industry technology programs and institutional innovation initiatives.",
  },
  {
    id: "client-startup-india",
    title: "#startupindia",
    wing: "clients",
    medium: "DPIIT Recognized Innovation",
    logoSrc: "/clients/startup-india.png",
    description: "Recognized deep-tech venture building sovereign AI, 3D web, and cloud platforms.",
  },
  {
    id: "client-apsche",
    title: "APSCHE",
    wing: "clients",
    medium: "AP State Council of Higher Education",
    logoSrc: "/clients/apsche.png",
    description: "Academic digital transformation and higher-education engineering partnerships.",
  },
  {
    id: "client-msme",
    title: "Ministry of MSME",
    wing: "clients",
    medium: "Government of India Registered",
    logoSrc: "/clients/msme.png",
    description: "Certified enterprise engineering partner registered under Ministry of MSME, Govt. of India.",
  },
  {
    id: "client-iso",
    title: "ISO 9001:2015",
    wing: "clients",
    medium: "Certified Quality Management",
    logoSrc: "/clients/iso-9001.png",
    description: "Internationally certified quality standards across software delivery and security.",
  },
  {
    id: "client-bounty-bytes",
    title: "Bounty Bytes",
    wing: "clients",
    medium: "AI Studios · Core Identity",
    logoSrc: "/logo.png",
    description: "Flagship engineering studio crafting 3D interactive web, AI, cloud, and Web3 systems.",
  },

  // ─── ZONE 2: PROGRAMMING (12 — 6 Left, 6 Right) ───────────────────────
  { id: "react", title: "React", wing: "programming", medium: "Frontend Architecture", description: "Declarative component trees powering ultra-responsive interactive web platforms." },
  { id: "android", title: "Android", wing: "programming", medium: "Native Mobile OS", description: "High-performance native Android applications engineered for scale." },
  { id: "solidity", title: "Solidity", wing: "programming", medium: "EVM Smart Contracts", description: "Audited, gas-optimized smart contract engineering for decentralized protocols." },
  { id: "nodejs", title: "Node.js", wing: "programming", medium: "Server Runtime", description: "Event-driven asynchronous backend services and real-time APIs." },
  { id: "vuejs", title: "Vue.js", wing: "programming", medium: "Reactive Interfaces", description: "Clean, progressive reactive web frontends with fine-grained state control." },
  { id: "angular", title: "Angular", wing: "programming", medium: "Enterprise Web", description: "Structured TypeScript SPA architecture built for enterprise workflows." },
  { id: "html5", title: "HTML5", wing: "programming", medium: "Modern Web Core", description: "Semantic, accessible, standards-compliant modern web foundations." },
  { id: "python", title: "Python", wing: "programming", medium: "AI & Backend Core", description: "Machine learning inference pipelines, automation, and backend intelligence." },
  { id: "kotlin", title: "Kotlin", wing: "programming", medium: "Modern Android & Multiplatform", description: "Expressive, type-safe mobile and cross-platform application engineering." },
  { id: "swift", title: "Swift", wing: "programming", medium: "iOS & macOS Native", description: "Fluid 120fps native applications engineered for the Apple ecosystem." },
  { id: "react-native", title: "React Native", wing: "programming", medium: "Cross-Platform Mobile", description: "Unified native mobile experiences across iOS and Android." },
  { id: "expo", title: "Expo", wing: "programming", medium: "Universal App Platform", description: "Rapid cross-device native builds and over-the-air mobile delivery." },

  // ─── ZONE 3: DATABASE & CLOUD (10 — 5 Left, 5 Right) ──────────────────
  { id: "mongodb", title: "MongoDB", wing: "database", medium: "Document Database", description: "Distributed NoSQL document clusters designed for flexible high-speed data." },
  { id: "npm", title: "npm", wing: "database", medium: "JavaScript Package Ecosystem", description: "Modular package management and automated CI/CD build registries." },
  { id: "aws", title: "AWS", wing: "database", medium: "Cloud Infrastructure", description: "Global multi-region cloud compute, storage, and edge networking." },
  { id: "lambda", title: "AWS Lambda", wing: "database", medium: "Serverless Compute", description: "Event-driven serverless functions scaling instantaneously on demand." },
  { id: "postgresql", title: "PostgreSQL", wing: "database", medium: "Relational Database", description: "ACID-compliant relational storage with rich indexing and JSONB support." },
  { id: "supabase", title: "Supabase", wing: "database", medium: "Realtime Backend", description: "Realtime Postgres subscriptions, row-level security, and edge auth." },
  { id: "kubernetes", title: "Kubernetes", wing: "database", medium: "Container Orchestration", description: "Self-healing containerized microservice clusters and zero-downtime deploys." },
  { id: "mysql", title: "MySQL", wing: "database", medium: "Structured SQL Engine", description: "Proven high-throughput relational database administration and tuning." },
  { id: "terraform", title: "Terraform", wing: "database", medium: "Infrastructure as Code", description: "Declarative, version-controlled cloud provisioning across environments." },
  { id: "dynamodb", title: "AWS Database", wing: "database", medium: "Managed Cloud Storage", description: "Single-digit millisecond distributed cloud database and data-warehouse engines." },

  // ─── ZONE 4: BLOCKCHAIN (10 — 5 Left, 5 Right) ────────────────────────
  { id: "substrate", title: "Polkadot / Web3", wing: "blockchain", medium: "Cross-Chain Protocol", description: "Interoperable multi-chain architecture and shared decentralized security." },
  { id: "polygon", title: "Polygon", wing: "blockchain", medium: "ZK & PoS Layer 2", description: "Scalable Ethereum Layer-2 networks with fast finality and low gas fees." },
  { id: "arbitrum", title: "Arbitrum", wing: "blockchain", medium: "Optimistic Rollup", description: "High-throughput EVM-equivalent Layer-2 smart contract execution." },
  { id: "solana", title: "Solana", wing: "blockchain", medium: "High-Speed Layer 1", description: "Sub-second parallelized blockchain runtime built for consumer scale." },
  { id: "tron", title: "TRON", wing: "blockchain", medium: "Decentralized Network", description: "High-volume decentralized settlement and payment rail integration." },
  { id: "avalanche", title: "Avalanche", wing: "blockchain", medium: "Custom Subnets", description: "Sovereign application subnets with near-instant finality." },
  { id: "ethereum", title: "Ethereum", wing: "blockchain", medium: "EVM Settlement Layer", description: "Institutional-grade decentralized applications and DeFi protocols." },
  { id: "chainlink", title: "Web3 Mesh", wing: "blockchain", medium: "Decentralized Oracles", description: "Tamper-proof off-chain data feeds and cross-chain verification." },
  { id: "eos", title: "EOS", wing: "blockchain", medium: "WebAssembly Chain", description: "High-concurrency deterministic WebAssembly smart contracts." },
  { id: "bnb", title: "BNB Chain", wing: "blockchain", medium: "EVM Smart Chain", description: "Low-latency EVM ecosystem powering Web3 apps and digital assets." },
];

// Mount 20 pairs (40 frames) along Left and Right curved walls from s = 7.5 to s = 85.5
export const GALLERY_ARTWORKS: ArtworkData[] = RAW_EXHIBITS.map((item, idx) => {
  const pairIndex = Math.floor(idx / 2);
  const side: "left" | "right" = idx % 2 === 0 ? "left" : "right";
  const corridorS = 7.5 + pairIndex * 4.1;

  const frame = getCorridorFrame(corridorS);
  const wallOffset = CORRIDOR_HALF_WIDTH - 0.08;

  const px =
    side === "left"
      ? frame.x - frame.rx * wallOffset
      : frame.x + frame.rx * wallOffset;
  const pz =
    side === "left"
      ? frame.z - frame.rz * wallOffset
      : frame.z + frame.rz * wallOffset;

  // Inward normal facing toward center of corridor
  const nx = side === "left" ? frame.rx : -frame.rx;
  const nz = side === "left" ? frame.rz : -frame.rz;
  const rotationY = Math.atan2(nx, nz);

  const isClient = item.wing === "clients";

  return {
    id: item.id,
    title: item.title,
    artist:
      item.wing === "clients"
        ? "CLIENT & RECOGNITION"
        : `${item.wing.toUpperCase()} TECHNOLOGY`,
    year: "2026",
    medium: item.medium,
    wing: item.wing,
    description: item.description,
    logoSrc: item.logoSrc,
    position: [px, 2.18, pz],
    rotationY,
    size: isClient ? [2.15, 1.85] : [1.85, 2.05],
    corridorS,
    side,
  };
});
