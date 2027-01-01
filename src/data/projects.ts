export type ProjectCategory = "social" | "logo" | "branding" | "video";

export type PortfolioProject = {
  id: string;
  title: string;
  service: string;
  category: ProjectCategory;
  year: string;
  tools: string;
  summary: string;
  deliverables: string[];
  visual: ProjectCategory;
  thumbUrl?: string;
  fullUrl?: string;
  galleryUrls?: string[];
  galleryAspect?: "landscape" | "portrait";
};

export const workFilterTabs: Array<{ key: "all" | ProjectCategory; label: string }> = [
  { key: "all", label: "All" },
  { key: "social", label: "Social Media" },
  { key: "logo", label: "Logo" },
  { key: "branding", label: "Branding" },
  { key: "video", label: "AI Video" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "01",
    title: "Aura Motion & Fitness",
    service: "Social Media Post Design",
    category: "social",
    year: "2026",
    tools: "Photoshop, Illustrator, Figma, Content Systems",
    summary:
      "High-energy social media campaigns, carousel sequences, promotional banners, and reel covers designed to stop the scroll and drive active engagement.",
    deliverables: ["Instagram Carousels", "Ad Creatives", "Reel Covers", "Story Templates"],
    visual: "social",
  },
  {
    id: "02",
    title: "Kuroki Studio Identity",
    service: "Logo Design",
    category: "logo",
    year: "2026",
    tools: "Illustrator, Vector Grid, Typography, Brand Marks",
    summary:
      "Minimalist geometric logo mark and custom wordmark engineered for scalability across digital avatars, packaging stamps, and architectural signage.",
    deliverables: ["Primary Logomark", "Monogram Badge", "Vector Guidelines", "Color Variations"],
    visual: "logo",
  },
  {
    id: "03",
    title: "Noir & Co. Roasters",
    service: "Branding Design",
    category: "branding",
    year: "2025",
    tools: "Illustrator, InDesign, Color Systems, Brand Books",
    summary:
      "Complete visual brand identity system combining bold editorial typography, bespoke color palettes, stationery sets, and digital touchpoints.",
    deliverables: ["Brand Guidelines", "Typography System", "Stationery Kit", "Social Brand Kit"],
    visual: "branding",
  },
  {
    id: "04",
    title: "Monolith AI Launch Film",
    service: "AI Video Creator",
    category: "video",
    year: "2026",
    tools: "Runway Gen-3, Kling AI, After Effects, Premiere Pro",
    summary:
      "AI-generated brand launch film featuring generative product scenes, dynamic motion transitions, and synced sound design for digital campaigns.",
    deliverables: ["AI Launch Reel", "Generative Scenes", "Motion Typography", "4K Social Cuts"],
    visual: "video",
  },
  {
    id: "05",
    title: "Haven AI Property Tour",
    service: "AI Video Creator",
    category: "video",
    year: "2025",
    tools: "Midjourney, Kling AI, After Effects, Sound Design",
    summary:
      "Cinematic AI-assisted architectural showcase reel combining photorealistic generative flythroughs, atmospheric lighting, and vertical ad cuts.",
    deliverables: ["AI Walkthrough Reel", "Vertical Ad Cuts", "Voiceover & SFX", "Color Grading"],
    visual: "video",
  },
];
