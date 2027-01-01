export type TechStackSphere = {
  label: string;
  name: string;
  size: string;
  delay: string;
  accent: boolean;
};

export const techStackSpheres: TechStackSphere[] = [
  { label: "Ps", name: "Photoshop", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "0s", accent: false },
  { label: "Ai", name: "Illustrator", size: "h-28 w-28 sm:h-32 sm:w-32", delay: "0.4s", accent: true },
  { label: "Id", name: "InDesign", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "0.8s", accent: false },
  { label: "CapCut", name: "CapCut", size: "h-28 w-28 sm:h-32 sm:w-32", delay: "0.3s", accent: true },
  { label: "Kling", name: "Kling AI", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "1.0s", accent: false },
];
