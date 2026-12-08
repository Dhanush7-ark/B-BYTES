import React from "react";

export type TechCategory = "Programming" | "Database" | "Blockchain";

export interface TechGalleryItem {
  id: string;
  name: string;
  category: TechCategory;
  accent: string;
  subtitle: string;
  icon: React.ReactNode;
}

export const TECH_CATEGORIES: TechCategory[] = [
  "Programming",
  "Database",
  "Blockchain",
];

export const TECH_GALLERY_ITEMS: TechGalleryItem[] = [
  // ─── PROGRAMMING (12) ─────────────────────────────────────────────────
  {
    id: "react",
    name: "React",
    category: "Programming",
    accent: "#61DAFB",
    subtitle: "UI Architecture",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="5.2" fill="#61DAFB" />
        <ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61DAFB" strokeWidth="2.8" />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="9.5"
          stroke="#61DAFB"
          strokeWidth="2.8"
          transform="rotate(60 32 32)"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="9.5"
          stroke="#61DAFB"
          strokeWidth="2.8"
          transform="rotate(120 32 32)"
        />
      </svg>
    ),
  },
  {
    id: "android",
    name: "Android",
    category: "Programming",
    accent: "#A4C639",
    subtitle: "Mobile Native",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M21 15L17 9M43 15L47 9" stroke="#A4C639" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M16 27C16 18.7 23.2 13 32 13C40.8 13 48 18.7 48 27H16Z" fill="#A4C639" />
        <circle cx="25" cy="21" r="2" fill="#0B1105" />
        <circle cx="39" cy="21" r="2" fill="#0B1105" />
        <rect x="16" y="29" width="32" height="20" rx="3" fill="#A4C639" />
        <rect x="9" y="29" width="5" height="15" rx="2.5" fill="#A4C639" />
        <rect x="50" y="29" width="5" height="15" rx="2.5" fill="#A4C639" />
        <rect x="22" y="49" width="6" height="8" rx="3" fill="#A4C639" />
        <rect x="36" y="49" width="6" height="8" rx="3" fill="#A4C639" />
      </svg>
    ),
  },
  {
    id: "solidity",
    name: "Solidity",
    category: "Programming",
    accent: "#C8D0E0",
    subtitle: "Smart Contracts",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M40 8L28 28H16L28 8H40Z" fill="#9CA3AF" />
        <path d="M28 28L40 8L52 28H28Z" fill="#E5E7EB" />
        <path d="M16 28L28 48L40 28H16Z" fill="#6B7280" />
        <path d="M24 56L36 36H48L36 56H24Z" fill="#D1D5DB" />
        <path d="M36 36L24 56L12 36H36Z" fill="#9CA3AF" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Programming",
    accent: "#68A063",
    subtitle: "Server Runtime",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M32 6L54 18.5V43.5L32 56L10 43.5V18.5L32 6Z"
          stroke="#68A063"
          strokeWidth="4"
          fill="#101B0E"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#8CC84B"
          fontSize="20"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: "vuejs",
    name: "Vue.js",
    category: "Programming",
    accent: "#42B883",
    subtitle: "Reactive Frontend",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M8 12H23L32 28L41 12H56L32 54L8 12Z" fill="#42B883" />
        <path d="M18 12H26.5L32 21.5L37.5 12H46L32 36.5L18 12Z" fill="#35495E" />
      </svg>
    ),
  },
  {
    id: "angular",
    name: "Angular",
    category: "Programming",
    accent: "#DD0031",
    subtitle: "Enterprise SPA",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M32 7L54 15L50.5 44.5L32 56L13.5 44.5L10 15L32 7Z" fill="#DD0031" />
        <path d="M32 7V56L50.5 44.5L54 15L32 7Z" fill="#C3002F" />
        <path d="M32 14L19 43H24L26.8 36H37.2L40 43H45L32 14ZM28.6 31.5L32 23L35.4 31.5H28.6Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Programming",
    accent: "#E34F26",
    subtitle: "Web Standards",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M11 9H53L49 49L32 55L15 49L11 9Z" fill="#E34F26" />
        <path d="M32 13V51.2L45.5 46.5L48.7 13H32Z" fill="#EF652A" />
        <path
          d="M19.5 19H44.5L43.8 25.5H26.3L26.9 31.5H43.2L41.8 45L32 48L22.2 45L21.5 37.5H27.8L28.2 41L32 42.2L35.8 41L36.3 36.8H21L19.5 19Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    category: "Programming",
    accent: "#FFD43B",
    subtitle: "AI & Backend",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M31.5 10C22 10 22.8 14.2 22.8 14.2V19H32V21H17.5C17.5 21 11 20.3 11 30.2C11 40.1 16.7 39.7 16.7 39.7H20.5V34.6C20.5 34.6 20.3 29 26 29H36.5C36.5 29 41.5 29.1 41.5 24.2V15.2C41.5 15.2 42.3 10 31.5 10ZM26.5 13.5C27.6 13.5 28.5 14.4 28.5 15.5C28.5 16.6 27.6 17.5 26.5 17.5C25.4 17.5 24.5 16.6 24.5 15.5C24.5 14.4 25.4 13.5 26.5 13.5Z"
          fill="#3776AB"
        />
        <path
          d="M32.5 54C42 54 41.2 49.8 41.2 49.8V45H32V43H46.5C46.5 43 53 43.7 53 33.8C53 23.9 47.3 24.3 47.3 24.3H43.5V29.4C43.5 29.4 43.7 35 38 35H27.5C27.5 35 22.5 34.9 22.5 39.8V48.8C22.5 48.8 21.7 54 32.5 54ZM37.5 50.5C36.4 50.5 35.5 49.6 35.5 48.5C35.5 47.4 36.4 46.5 37.5 46.5C38.6 46.5 39.5 47.4 39.5 48.5C39.5 49.6 38.6 50.5 37.5 50.5Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: "kotlin",
    name: "Kotlin",
    category: "Programming",
    accent: "#7F52FF",
    subtitle: "Cross-Platform",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="kotlinGrad" x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0095D5" />
            <stop offset="50%" stopColor="#7F52FF" />
            <stop offset="100%" stopColor="#E44857" />
          </linearGradient>
        </defs>
        <path d="M10 10H54L32 32L54 54H10V10Z" fill="url(#kotlinGrad)" />
      </svg>
    ),
  },
  {
    id: "swift",
    name: "Swift",
    category: "Programming",
    accent: "#F05138",
    subtitle: "Apple Ecosystem",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M52 44.5C54 37.5 51.5 27.5 43.5 19.5C47 26.5 46.5 33 44.5 36.5C38.5 31 30.5 23 23 14C27.5 22.5 32.5 29 36.5 33C29.5 28.5 21 22 14 14.5C19 23.5 26 31.5 33.5 37C26.5 38 19 35.5 11.5 29C15.5 38.5 25 46.5 37 46.5C42.5 46.5 46.5 45 49 43.5C51.5 46 53 48.5 54 50.5C55 48.5 54 46 52 44.5Z"
          fill="#F05138"
        />
      </svg>
    ),
  },
  {
    id: "react-native",
    name: "React Native",
    category: "Programming",
    accent: "#5CE1E6",
    subtitle: "Mobile Hybrid",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="5" fill="#5CE1E6" />
        <ellipse cx="32" cy="32" rx="24" ry="9" stroke="#5CE1E6" strokeWidth="2.6" />
        <ellipse
          cx="32"
          cy="32"
          rx="24"
          ry="9"
          stroke="#5CE1E6"
          strokeWidth="2.6"
          transform="rotate(60 32 32)"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="24"
          ry="9"
          stroke="#5CE1E6"
          strokeWidth="2.6"
          transform="rotate(120 32 32)"
        />
      </svg>
    ),
  },
  {
    id: "expo",
    name: "Expo / 3D Core",
    category: "Programming",
    accent: "#E5E7EB",
    subtitle: "Universal Apps",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M14 50L28 14H35L24 44L33 49L14 50Z" fill="#E5E7EB" />
        <path d="M35 14L47 48H39L32 28L35 14Z" fill="#9CA3AF" />
        <circle cx="46" cy="32" r="5" fill="#FFFFFF" />
      </svg>
    ),
  },

  // ─── DATABASE & CLOUD (10) ────────────────────────────────────────────
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    accent: "#47A248",
    subtitle: "NoSQL Document",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M32 7C32 7 46 21 46 35C46 45.5 39 51.5 33.2 54.5V59H30.8V54.5C25 51.5 18 45.5 18 35C18 21 32 7 32 7Z"
          fill="#47A248"
        />
        <path d="M32 7V54.5C39 51.5 46 45.5 46 35C46 21 32 7 32 7Z" fill="#3F9140" />
        <path d="M32 23V54" stroke="#C8E6C9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "npm",
    name: "npm",
    category: "Database",
    accent: "#CB3837",
    subtitle: "Package Registry",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <rect x="6" y="21" width="52" height="20" rx="2" fill="#CB3837" />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="900"
          fontFamily="monospace"
        >
          npm
        </text>
      </svg>
    ),
  },
  {
    id: "aws",
    name: "AWS",
    category: "Database",
    accent: "#FF9900",
    subtitle: "Cloud Infrastructure",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <text
          x="32"
          y="34"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="20"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          aws
        </text>
        <path
          d="M14 41C23 47 41 47 50 40"
          stroke="#FF9900"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M46 38L51.5 39.8L49 45" stroke="#FF9900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "lambda",
    name: "AWS Lambda",
    category: "Database",
    accent: "#FF9900",
    subtitle: "Serverless Compute",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="22" stroke="#FF9900" strokeWidth="3.5" />
        <path
          d="M26 19H31L40 45H34.5L30.5 32.5L24.5 45H19L28 27L26 19Z"
          fill="#FF9900"
        />
      </svg>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    accent: "#336791",
    subtitle: "Relational SQL",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M21 15C14 15 11 22 13 31C15 39 20 43 24 42V50C24 53 28 54 30 51L33 43H39C46 43 52 36 52 27C52 17 44 12 36 14C32 12 25 15 21 15Z"
          fill="#336791"
          stroke="#E5E7EB"
          strokeWidth="2"
        />
        <circle cx="25" cy="25" r="2" fill="#FFFFFF" />
        <circle cx="38" cy="25" r="2" fill="#FFFFFF" />
        <path d="M31 28V40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Database",
    accent: "#3ECF8E",
    subtitle: "Realtime Postgres",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M35 8L15 36H32L29 56L49 28H32L35 8Z" fill="#3ECF8E" />
      </svg>
    ),
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "Database",
    accent: "#326CE5",
    subtitle: "Container Orchestration",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M32 7L51 16L56 36L43 53H21L8 36L13 16L32 7Z"
          fill="#326CE5"
        />
        <circle cx="32" cy="32" r="9" stroke="#FFFFFF" strokeWidth="2.5" />
        <path
          d="M32 14V23M32 41V50M16 25L24 29M40 35L48 39M48 25L40 29M24 35L16 39"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Database",
    accent: "#00758F",
    subtitle: "Structured Storage",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M16 33C19 20 30 14 40 16C45 17 48 22 44 26C39 24 33 25 29 29C34 29 39 32 41 37C35 35 28 36 22 39L16 33Z"
          fill="#00758F"
        />
        <text
          x="32"
          y="50"
          textAnchor="middle"
          fill="#F29111"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          MySQL
        </text>
      </svg>
    ),
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "Database",
    accent: "#7B42BC",
    subtitle: "IaC Automation",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M12 14L26 22V38L12 30V14Z" fill="#7B42BC" />
        <path d="M28 23L42 31V47L28 39V23Z" fill="#7B42BC" />
        <path d="M28 41L42 49V57L28 49V41Z" fill="#5C4EE5" />
        <path d="M44 31L56 24V40L44 47V31Z" fill="#5C4EE5" />
      </svg>
    ),
  },
  {
    id: "redshift",
    name: "DynamoDB / AWS DB",
    category: "Database",
    accent: "#E25444",
    subtitle: "Distributed Data",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M12 18L24 12V52L12 46V18Z" fill="#B5382B" />
        <path d="M24 12L36 18V46L24 52V12Z" fill="#E25444" />
        <path d="M36 18L50 13V51L36 46V18Z" fill="#C94133" />
      </svg>
    ),
  },

  // ─── BLOCKCHAIN (10) ──────────────────────────────────────────────────
  {
    id: "polkadot",
    name: "Web3 / Substrate",
    category: "Blockchain",
    accent: "#E6007A",
    subtitle: "Interoperable Mesh",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="subGrad" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5F6D" />
            <stop offset="100%" stopColor="#9B51E0" />
          </linearGradient>
        </defs>
        <path
          d="M32 8V22M32 42V56M8 32H22M42 32H56M15 15L25 25M39 39L49 49M49 15L39 25M25 39L15 49"
          stroke="url(#subGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "polygon",
    name: "Polygon",
    category: "Blockchain",
    accent: "#8247E5",
    subtitle: "ZK Layer 2",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M23 19L32 24V34L23 39L14 34V24L23 19Z"
          stroke="#8247E5"
          strokeWidth="4.5"
        />
        <path
          d="M41 25L50 30V40L41 45L32 40V30L41 25Z"
          stroke="#A879FF"
          strokeWidth="4.5"
        />
      </svg>
    ),
  },
  {
    id: "arbitrum",
    name: "Arbitrum",
    category: "Blockchain",
    accent: "#28A0F0",
    subtitle: "Optimistic Rollup",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M32 7L53 19.5V44.5L32 57L11 44.5V19.5L32 7Z" fill="#213147" stroke="#28A0F0" strokeWidth="3.5" />
        <path d="M23 44L32 20L41 44" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M35 32L42 44" stroke="#28A0F0" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "solana",
    name: "Solana",
    category: "Blockchain",
    accent: "#14F195",
    subtitle: "High-Throughput L1",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="solGrad" x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9945FF" />
            <stop offset="100%" stopColor="#14F195" />
          </linearGradient>
        </defs>
        <path d="M16 16H50L44 23H10L16 16Z" fill="url(#solGrad)" />
        <path d="M10 28.5H44L50 35.5H16L10 28.5Z" fill="url(#solGrad)" />
        <path d="M16 41H50L44 48H10L16 41Z" fill="url(#solGrad)" />
      </svg>
    ),
  },
  {
    id: "tron",
    name: "TRON",
    category: "Blockchain",
    accent: "#EB0029",
    subtitle: "Decentralized Web",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M12 13L53 22L28 54L12 13Z" stroke="#EB0029" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M12 13L35 28L28 54M35 28L53 22" stroke="#EB0029" strokeWidth="2.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "avalanche",
    name: "Avalanche",
    category: "Blockchain",
    accent: "#E84142",
    subtitle: "Subnets & DeFi",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="24" fill="#E84142" />
        <path d="M29 17L17 41H24L32 25L36 33H29L26 41H47L29 17Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "ethereum",
    name: "Ethereum",
    category: "Blockchain",
    accent: "#8C9EFF",
    subtitle: "EVM Settlement",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M32 8L17 33L32 42L47 33L32 8Z" fill="#C5CAE9" />
        <path d="M32 8V42L47 33L32 8Z" fill="#8C9EFF" />
        <path d="M32 45L17 36L32 56L47 36L32 45Z" fill="#9FA8DA" />
        <path d="M32 45V56L47 36L32 45Z" fill="#5C6BC0" />
      </svg>
    ),
  },
  {
    id: "chainlink",
    name: "Web3 Mesh / IOTA",
    category: "Blockchain",
    accent: "#E2E8F0",
    subtitle: "Oracle & Consensus",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <polygon points="32,8 52,20 52,44 32,56 12,44 12,20" stroke="#E2E8F0" strokeWidth="2.2" />
        <polygon points="32,8 52,44 12,44" stroke="#B2D234" strokeWidth="1.8" />
        <polygon points="32,56 52,20 12,20" stroke="#E2E8F0" strokeWidth="1.8" />
        <line x1="12" y1="20" x2="52" y2="44" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="52" y1="20" x2="12" y2="44" stroke="#94A3B8" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "eos",
    name: "EOS",
    category: "Blockchain",
    accent: "#FFFFFF",
    subtitle: "WebAssembly Contracts",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M32 8L19 26L14 45L32 56L50 45L45 26L32 8Z"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M32 8V56M19 26L32 56L45 26M19 26L45 26" stroke="#B2D234" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "bnb",
    name: "BNB Chain",
    category: "Blockchain",
    accent: "#F3BA2F",
    subtitle: "Smart Chain",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M32 10L41 19L32 28L23 19L32 10Z" fill="#F3BA2F" />
        <path d="M19 23L28 32L19 41L10 32L19 23Z" fill="#F3BA2F" />
        <path d="M45 23L54 32L45 41L36 32L45 23Z" fill="#F3BA2F" />
        <path d="M32 36L41 45L32 54L23 45L32 36Z" fill="#F3BA2F" />
        <path d="M32 25L39 32L32 39L25 32L32 25Z" fill="#F3BA2F" />
      </svg>
    ),
  },
];

