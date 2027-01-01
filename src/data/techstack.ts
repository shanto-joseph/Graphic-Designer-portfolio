export type TechStackItem = {
  label: string;
  name: string;
  role: string;
  brandColor: string;
  brandBg: string;
};

export const techStackItems: TechStackItem[] = [
  {
    label: "Ps",
    name: "Photoshop",
    role: "Photo & Poster Design",
    brandColor: "#31A8FF",
    brandBg: "rgba(49, 168, 255, 0.14)",
  },
  {
    label: "Ai",
    name: "Illustrator",
    role: "Vector & Branding",
    brandColor: "#FF9A00",
    brandBg: "rgba(255, 154, 0, 0.14)",
  },
  {
    label: "Id",
    name: "InDesign",
    role: "Editorial & Manuals",
    brandColor: "#FF3366",
    brandBg: "rgba(255, 51, 102, 0.14)",
  },
  {
    label: "CapCut",
    name: "CapCut",
    role: "Reels & Motion Edits",
    brandColor: "#F5F4F8",
    brandBg: "rgba(245, 244, 248, 0.12)",
  },
  {
    label: "Kling",
    name: "Kling AI",
    role: "Generative AI Video",
    brandColor: "#C084FC",
    brandBg: "rgba(192, 132, 252, 0.16)",
  },
];
