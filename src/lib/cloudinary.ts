import { createServerFn } from "@tanstack/react-start";

export type PosterCategory = "social" | "logo" | "branding" | "video";

export type CloudinaryPoster = {
  id: string;
  publicId: string;
  title: string;
  service: string;
  category: PosterCategory;
  year: string;
  tools: string;
  thumbUrl: string;
  fullUrl: string;
  width: number;
  height: number;
  createdAt: string;
};

type CloudinaryApiResource = {
  public_id: string;
  secure_url: string;
  format: string;
  width: number;
  height: number;
  created_at: string;
};

function formatTitle(publicId: string): string {
  const base = publicId.split("/").pop() || publicId;
  return base
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function inferCategory(publicId: string): { category: PosterCategory; service: string } {
  const lower = publicId.toLowerCase();
  if (lower.includes("video") || lower.includes("reel") || lower.includes("motion")) {
    return { category: "video", service: "AI Video Creator" };
  }
  if (lower.includes("logo") || lower.includes("mark")) {
    return { category: "logo", service: "Logo Design" };
  }
  if (lower.includes("brand") || lower.includes("typo") || lower.includes("campaing") || lower.includes("campaign")) {
    return { category: "branding", service: "Branding Design" };
  }
  return { category: "social", service: "Social Media Poster" };
}

function buildOptimizedUrl(secureUrl: string, transform: string): string {
  const marker = "/image/upload/";
  const idx = secureUrl.indexOf(marker);
  if (idx === -1) return secureUrl;
  return `${secureUrl.slice(0, idx + marker.length)}${transform}/${secureUrl.slice(idx + marker.length)}`;
}

function readEnvFileVar(key: string): string | undefined {
  if (process.env[key]) return process.env[key];
  try {
    // Fallback for `vite dev` where non-VITE_ keys in .env aren't auto-loaded into process.env
    const fs = require("node:fs") as typeof import("node:fs");
    const path = require("node:path") as typeof import("node:path");
    const envPath = path.resolve(process.cwd(), ".env");
    if (!fs.existsSync(envPath)) return undefined;
    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      if (trimmed.slice(0, eq).trim() === key) {
        return trimmed.slice(eq + 1).trim();
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export const getCloudinaryPosters = createServerFn({ method: "GET" }).handler(
  async (): Promise<CloudinaryPoster[]> => {
    const cloudName = readEnvFileVar("CLOUDINARY_CLOUD_NAME") || "scszz2vx";
    const apiKey = readEnvFileVar("CLOUDINARY_API_KEY");
    const apiSecret = readEnvFileVar("CLOUDINARY_API_SECRET");
    const folder = readEnvFileVar("CLOUDINARY_FOLDER") || "posters";

    if (!apiKey || !apiSecret) {
      return [];
    }

    const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/resources/by_asset_folder?asset_folder=${encodeURIComponent(
      folder,
    )}&max_results=100`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      console.error("Cloudinary fetch error:", response.status, await response.text());
      return [];
    }

    const data = (await response.json()) as { resources?: CloudinaryApiResource[] };
    const resources = (data.resources ?? []).slice().sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    return resources.map((res, index) => {
      const { category, service } = inferCategory(res.public_id);
      const year = res.created_at ? String(new Date(res.created_at).getFullYear()) : "2026";
      return {
        id: String(index + 1).padStart(2, "0"),
        publicId: res.public_id,
        title: formatTitle(res.public_id),
        service,
        category,
        year,
        tools: "Photoshop, Illustrator",
        thumbUrl: buildOptimizedUrl(res.secure_url, "f_auto,q_auto,w_900"),
        fullUrl: buildOptimizedUrl(res.secure_url, "f_auto,q_auto,w_1080"),
        width: res.width || 1080,
        height: res.height || 1350,
        createdAt: res.created_at,
      };
    });
  },
);
