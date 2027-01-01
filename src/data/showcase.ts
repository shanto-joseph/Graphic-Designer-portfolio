export const showcaseLogos = [
  { name: "Protosphere", sub: "DESIGN LABS", mark: "dots" },
  { name: "Thelma Watson", sub: "ART & ILLUSTRATION", mark: "wave" },
  { name: "Impact Creative", sub: "BRAND STUDIO", mark: "grid" },
  { name: "SCALER", sub: "GRAPHIC MOTION", mark: "box" },
  { name: "PIXEL FORGE", sub: "VISUALS", mark: "hex" },
  { name: "VIOLETA KUBIK", sub: "DESIGN STUDIO", mark: "prism" },
];

export type ShowcaseCard = {
  title: string;
  tag: string;
  bg: string;
  orb1: string;
  orb2: string;
  image?: string;
};

export const showcaseRow1: ShowcaseCard[] = [
  {
    title: "Golden Sphere Study",
    tag: "3D Motion",
    bg: "from-[#f59e0b] via-[#fbbf24] to-[#78350f]",
    orb1: "bg-[#fef3c7]",
    orb2: "bg-[#d97706]",
  },
  {
    title: "Solar Flare Fluid",
    tag: "AI Video",
    bg: "from-[#fb923c] via-[#f8fafc] to-[#ea580c]",
    orb1: "bg-[#fdba74]",
    orb2: "bg-[#f97316]",
  },
  {
    title: "Cobalt Coral Reef",
    tag: "Generative",
    bg: "from-[#38bdf8] via-[#2563eb] to-[#1e1b4b]",
    orb1: "bg-[#93c5fd]",
    orb2: "bg-[#1d4ed8]",
  },
  {
    title: "Neon Citrus Drop",
    tag: "Branding",
    bg: "from-[#bef264] via-[#fde047] to-[#65a30d]",
    orb1: "bg-[#fef08a]",
    orb2: "bg-[#84cc16]",
  },
  {
    title: "Violet Velvet",
    tag: "Editorial",
    bg: "from-[#c084fc] via-[#7e22ce] to-[#2e1065]",
    orb1: "bg-[#e9d5ff]",
    orb2: "bg-[#9333ea]",
  },
];

export const showcaseRow2: ShowcaseCard[] = [
  {
    title: "Glacier Mint",
    tag: "Social Ad",
    image: "https://res.cloudinary.com/scszz2vx/image/upload/v1798785467/ad_poster.jpg",
    bg: "from-[#67e8f9] via-[#0284c7] to-[#0f172a]",
    orb1: "bg-[#cffafe]",
    orb2: "bg-[#0369a1]",
  },
  {
    title: "Orchid Bloom 3D",
    tag: "AI Reel",
    bg: "from-[#f0abfc] via-[#fde047] to-[#a855f7]",
    orb1: "bg-[#fae8ff]",
    orb2: "bg-[#c026d3]",
  },
  {
    title: "Pastel Cloudscape",
    tag: "Identity",
    bg: "from-[#fecdd3] via-[#f1f5f9] to-[#fb7185]",
    orb1: "bg-[#fff1f2]",
    orb2: "bg-[#f43f5e]",
  },
  {
    title: "Amber Splash",
    tag: "Product Film",
    bg: "from-[#fdba74] via-[#f97316] to-[#431407]",
    orb1: "bg-[#ffedd5]",
    orb2: "bg-[#ea580c]",
  },
  {
    title: "Electric Cyan",
    tag: "Logo Motion",
    bg: "from-[#a5f3fc] via-[#6366f1] to-[#1e1b4b]",
    orb1: "bg-[#e0e7ff]",
    orb2: "bg-[#4f46e5]",
  },
];
