import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Eye,
  FileText,
  Film,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Palette,
  Phone,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

type ProjectCategory = "social" | "logo" | "branding" | "packaging" | "video";

type PortfolioProject = {
  id: string;
  title: string;
  service: string;
  category: ProjectCategory;
  year: string;
  tools: string;
  summary: string;
  deliverables: string[];
  visual: ProjectCategory;
};

const portfolioProjects: PortfolioProject[] = [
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
    title: "Botanica Skincare Co.",
    service: "Packaging Design",
    category: "packaging",
    year: "2025",
    tools: "Illustrator, 3D Mockups, Box Dielines, Foil Specs",
    summary:
      "Striking retail packaging with tactile bottle labels, custom structural box dielines, pouch graphics, and an unboxing experience built for retail shelves.",
    deliverables: ["Product Box Dielines", "Bottle & Jar Labels", "Pouch Graphics", "3D Mockups"],
    visual: "packaging",
  },
  {
    id: "05",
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
    id: "06",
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

const careerTimeline = [
  {
    role: "Graphic & Social Designer",
    company: "Creative Studio & Agencies",
    year: "2021",
    description:
      "Crafted high-converting social media campaigns, vector logos, and brand visuals for fast-growing lifestyle, food, and tech brands.",
  },
  {
    role: "Brand & Packaging Lead",
    company: "Identity & Retail Systems",
    year: "2023",
    description:
      "Led end-to-end brand identity systems, custom packaging dielines, bottle & box labels, and editorial design guidelines.",
  },
  {
    role: "Creative Designer & AI Video Creator",
    company: "Freelance & Studio",
    year: "NOW",
    description:
      "Combining graphic design mastery with AI video generation—producing generative brand reels, product motion ads, and complete visual worlds.",
  },
];

const techStackSpheres = [
  { label: "Ps", name: "Photoshop", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "0s", accent: false },
  { label: "Ai", name: "Illustrator", size: "h-28 w-28 sm:h-32 sm:w-32", delay: "0.4s", accent: true },
  { label: "Ae", name: "After Effects", size: "h-20 w-20 sm:h-24 sm:w-24", delay: "0.8s", accent: false },
  { label: "Pr", name: "Premiere Pro", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "1.2s", accent: false },
  { label: "Figma", name: "Figma", size: "h-28 w-28 sm:h-32 sm:w-32", delay: "0.3s", accent: false },
  { label: "Runway", name: "Runway AI", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "0.9s", accent: true },
  { label: "Kling", name: "Kling AI", size: "h-20 w-20 sm:h-24 sm:w-24", delay: "1.4s", accent: false },
  { label: "MJ", name: "Midjourney", size: "h-24 w-24 sm:h-28 sm:w-28", delay: "0.6s", accent: false },
  { label: "Id", name: "InDesign", size: "h-20 w-20 sm:h-24 sm:w-24", delay: "1.1s", accent: false },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjeev — Graphic Designer & AI Video Creator" },
      {
        name: "description",
        content:
          "Sanjeev is a creative graphic designer and AI video creator specializing in Social Media, Logo Design, Branding, Packaging, and AI Video Production.",
      },
      { property: "og:title", content: "Sanjeev — Graphic Designer & AI Video Creator" },
      {
        property: "og:description",
        content:
          "Creative graphic design and AI video production by Sanjeev: Social Media Posts, Logos, Branding Systems, Packaging, and AI Reels.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [showLoader, setShowLoader] = useState(true);
  const [loaderPercent, setLoaderPercent] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [expandedService, setExpandedService] = useState<"design" | "ai-video">("design");
  const [workFilter, setWorkFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [activePose, setActivePose] = useState<"front" | "left" | "right" | "down">("front");
  const [scrollP, setScrollP] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const lastMouseTimeRef = useRef<number>(0);

  const roles = ["GRAPHIC DESIGNER", "AI VIDEO CREATOR"];

  // Subtle idle head-turn glances when mouse is still (using real rendered character poses)
  useEffect(() => {
    const glanceInterval = window.setInterval(() => {
      if (Date.now() - lastMouseTimeRef.current < 2200) return;
      const poses: Array<"front" | "left" | "right" | "down"> = [
        "front",
        "left",
        "front",
        "right",
        "down",
        "front",
      ];
      setActivePose((prev) => {
        const idx = poses.indexOf(prev);
        return poses[(idx + 1) % poses.length];
      });
    }, 2400);
    return () => window.clearInterval(glanceInterval);
  }, []);

  // Track viewport size for responsive scroll choreography
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Smooth scroll progress across Hero -> About Me -> What I Do (like GSAP ScrollTrigger)
  useEffect(() => {
    let targetP = 0;
    let currentP = 0;
    let rafId = 0;

    const computeTarget = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetP = Math.max(-0.05, Math.min(1.3, raw));
    };

    const tick = () => {
      currentP += (targetP - currentP) * 0.12;
      setScrollP(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    computeTarget();
    window.addEventListener("scroll", computeTarget, { passive: true });
    window.addEventListener("resize", computeTarget);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", computeTarget);
      window.removeEventListener("resize", computeTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Fast intro preloader matching the reference video (00:00 - 00:02)
  useEffect(() => {
    const stepTimer = window.setInterval(() => {
      setLoaderPercent((prev) => {
        if (prev >= 100) {
          window.clearInterval(stepTimer);
          return 100;
        }
        return Math.min(100, prev + 10);
      });
    }, 65);

    const hideTimer = window.setTimeout(() => {
      setShowLoader(false);
    }, 1150);

    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Cycle hero role label smoothly ("GRAPHIC DESIGNER" <-> "AI VIDEO CREATOR")
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [roles.length]);

  // Global mouse parallax + natural pose switching across Hero
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    lastMouseTimeRef.current = Date.now();
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setMouseTilt({ x: nx * 16, y: ny * -12 });

    if (ny > 0.18) {
      setActivePose("down");
    } else if (nx < -0.14) {
      setActivePose("left");
    } else if (nx > 0.14) {
      setActivePose("right");
    } else {
      setActivePose("front");
    }
  };

  // Helper for piecewise linear interpolation
  const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

  // Compute continuous 3D character transform across Hero (0) -> About (0.5) -> What I Do (0.9) -> Exit (1.15)
  const clampedP = Math.max(0, scrollP);
  const charX = isDesktop
    ? clampedP < 0.48
      ? lerp(0, -23, clampedP / 0.48)
      : lerp(-23, -5, (clampedP - 0.48) / 0.42)
    : 0;
  const charY = isDesktop
    ? clampedP > 0.96
      ? lerp(0, -18, (clampedP - 0.96) / 0.22)
      : lerp(0, 2, Math.min(1, clampedP / 0.5))
    : clampedP < 0.45
      ? lerp(-4, -22, clampedP / 0.45)
      : clampedP > 0.95
        ? lerp(-22, -40, (clampedP - 0.95) / 0.22)
        : -22;
  const charScale = isDesktop
    ? clampedP < 0.48
      ? lerp(1.06, 0.94, clampedP / 0.48)
      : lerp(0.94, 0.84, (clampedP - 0.48) / 0.42)
    : clampedP < 0.45
      ? lerp(0.86, 0.62, clampedP / 0.45)
      : 0.6;
  const charRotateY = isDesktop
    ? (clampedP < 0.48
        ? lerp(0, 14, clampedP / 0.48)
        : lerp(14, -8, (clampedP - 0.48) / 0.42)) + mouseTilt.x
    : mouseTilt.x * 0.6;
  // Portrait fades out cleanly after About Me (p = 0.55 -> 0.72) so it never overlaps What I Do
  const charOpacity =
    clampedP <= 0.55 ? 1 : Math.max(0, 1 - (clampedP - 0.55) / 0.16);
  const displayPose = clampedP >= 0.24 ? "right" : activePose;

  // Hero text fades smoothly on scroll
  const heroTextOpacity = Math.max(0, 1 - clampedP / 0.24);
  const heroTextShift = clampedP * -40;

  const filteredProjects =
    workFilter === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === workFilter);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0b080c] text-[#f5f4f8] selection:bg-[#c084fc] selection:text-[#0b080c]">
      {/* ================= PRELOADER OVERLAY (Matches 00:00 - 00:02 of reference) ================= */}
      {showLoader && (
        <div
          onClick={() => setShowLoader(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#eae8ed] text-[#111015] transition-opacity duration-500"
        >
          <div className="relative flex w-full items-center overflow-hidden py-8">
            <div className="animate-marquee flex whitespace-nowrap text-3xl font-semibold tracking-tight uppercase sm:text-5xl md:text-6xl">
              <span className="mx-6">A CREATIVE DESIGNER</span>
              <span className="mx-4 text-[#8b5cf6]">•</span>
              <span className="mx-6">AI VIDEO CREATOR</span>
              <span className="mx-4 text-[#8b5cf6]">•</span>
              <span className="mx-6">A CREATIVE DESIGNER</span>
              <span className="mx-4 text-[#8b5cf6]">•</span>
              <span className="mx-6">AI VIDEO CREATOR</span>
              <span className="mx-4 text-[#8b5cf6]">•</span>
            </div>

            {/* Central dark pill */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#111015] px-7 py-3 text-xs font-semibold tracking-[0.2em] text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-9 sm:py-3.5 sm:text-sm">
              <div className="flex items-center gap-3">
                <span>LOADING {loaderPercent}%</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#c084fc] shadow-[0_0_12px_#c084fc]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TOP MINIMAL NAVBAR ================= */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#0b080c]/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="font-display text-sm font-semibold tracking-tight text-white transition-colors hover:text-[#c084fc]">
            sanjeev.design
          </a>

          <a
            href="mailto:sanjeevsanju281@gmail.com"
            className="hidden font-mono text-xs text-white/60 transition-colors hover:text-[#c084fc] md:inline-block"
          >
            sanjeevsanju281@gmail.com
          </a>

          <nav className="hidden items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-white/80 sm:flex">
            <a href="#about" className="transition-colors hover:text-[#c084fc]">
              About
            </a>
            <a href="#work" className="transition-colors hover:text-[#c084fc]">
              Work
            </a>
            <a href="#contact" className="transition-colors hover:text-[#c084fc]">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white sm:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0b080c]/95 px-5 py-4 sm:hidden">
            <div className="flex flex-col gap-3 text-xs font-medium tracking-[0.2em] uppercase text-white/85">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#c084fc]">
                About
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#c084fc]">
                What I Do
              </a>
              <a href="#work" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#c084fc]">
                Work
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#c084fc]">
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= FIXED BOTTOM-LEFT SOCIAL RAIL ================= */}
      <aside className="fixed bottom-8 left-6 z-30 hidden flex-col items-center gap-5 lg:flex">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="text-white/55 transition-all hover:-translate-y-0.5 hover:text-[#c084fc]"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-white/55 transition-all hover:-translate-y-0.5 hover:text-[#c084fc]"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href="mailto:sanjeevsanju281@gmail.com"
          aria-label="Email"
          className="text-white/55 transition-all hover:-translate-y-0.5 hover:text-[#c084fc]"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href="tel:+919876543210"
          aria-label="Phone"
          className="text-white/55 transition-all hover:-translate-y-0.5 hover:text-[#c084fc]"
        >
          <Phone className="h-4 w-4" />
        </a>
      </aside>

      {/* ================= FIXED BOTTOM-RIGHT RESUME PILL ================= */}
      <button
        type="button"
        onClick={() => setResumeOpen(true)}
        className="fixed bottom-8 right-6 z-30 hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 font-mono text-[10px] tracking-[0.22em] uppercase text-white/75 backdrop-blur-md transition-all hover:border-[#c084fc]/60 hover:bg-[#c084fc]/15 hover:text-white lg:inline-flex"
      >
        <span>RESUME</span>
        <FileText className="h-3.5 w-3.5 text-[#c084fc]" />
      </button>

      <main id="top" onMouseMove={handleStageMouseMove}>
        {/* ================= SCROLL-CHOREOGRAPHED 3D CHARACTER STAGE (Hero -> About -> What I Do) ================= */}
        <div ref={stageRef} className="relative">
          {/* Continuous Fixed Character Layer */}
          {charOpacity > 0.01 && (
            <div
              aria-hidden="true"
              style={{
                opacity: charOpacity,
                transform: `translate3d(${charX}vw, ${charY}vh, 0) scale(${charScale})`,
              }}
              className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center will-change-transform"
            >
              {/* Dynamic Purple Ambient Rim Glow */}
              <div
                style={{
                  transform: `translate3d(${mouseTilt.x * 1.6}px, ${mouseTilt.y * -1.6}px, 0)`,
                }}
                className="animate-pulse-violet absolute h-[340px] w-[340px] rounded-full bg-[#7e22ce]/40 blur-[110px] sm:h-[460px] sm:w-[460px]"
              />

              {/* Breathing + Cursor-Tracking 3D Character Portrait (Hero -> About Me only) */}
              <div
                style={{
                  transform: `perspective(1000px) rotateY(${charRotateY}deg) rotateX(${mouseTilt.y}deg)`,
                  transformStyle: "preserve-3d",
                  transition: "transform 160ms ease-out",
                }}
                className="relative flex items-center justify-center"
              >
                <div className="animate-float-character relative h-[320px] w-[320px] sm:h-[410px] sm:w-[410px] lg:h-[470px] lg:w-[470px]">
                  {[
                    { key: "front" as const, src: "/char-front.jpg" },
                    { key: "left" as const, src: "/char-left.jpg" },
                    { key: "right" as const, src: "/char-right.jpg" },
                    { key: "down" as const, src: "/char-down.jpg" },
                  ].map((pose) => (
                    <img
                      key={pose.key}
                      src={pose.src}
                      alt={`Sanjeev 3D Character (${pose.key})`}
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 [mask-image:radial-gradient(ellipse_66%_72%_at_50%_46%,black_44%,rgba(0,0,0,0.55)_63%,transparent_84%)] ${
                        displayPose === pose.key ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= 01. HERO SECTION ================= */}
          <section className="relative z-20 flex min-h-screen items-center justify-center px-5 pt-20 pb-16 sm:px-8 lg:px-16">
            <div
              style={{
                opacity: heroTextOpacity,
                transform: `translateY(${heroTextShift}px)`,
              }}
              className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-8 pt-64 lg:grid-cols-12 lg:items-center lg:pt-0"
            >
              {/* Left Intro */}
              <div className="text-center lg:col-span-4 lg:text-left">
                <p className="font-display text-lg font-medium text-[#c084fc] sm:text-xl">Hello! I&apos;m</p>
                <h1 className="font-display mt-1 text-4xl font-bold tracking-tight uppercase text-white sm:text-5xl lg:text-6xl">
                  SANJEEV
                </h1>
                <p className="mt-3 text-sm text-white/55 lg:max-w-xs">
                  Visual storytelling through high-impact graphic design &amp; generative AI video.
                </p>
              </div>

              {/* Center Spacer (Occupied by Fixed 3D Character) */}
              <div className="hidden lg:col-span-4 lg:block" />

              {/* Right Animated Role */}
              <div className="text-center lg:col-span-4 lg:text-right">
                <p className="font-display text-lg font-medium text-[#c084fc] sm:text-xl">A Creative</p>
                <div className="relative mt-1 h-16 overflow-hidden sm:h-20">
                  <p
                    aria-hidden="true"
                    className="font-display pointer-events-none select-none text-2xl font-bold uppercase tracking-tight text-white/15 blur-[1px] sm:text-3xl lg:text-4xl"
                  >
                    {roles[(roleIndex + 1) % roles.length]}
                  </p>
                  <p
                    key={roles[roleIndex]}
                    className="font-display -mt-5 text-2xl font-bold uppercase tracking-tight text-white transition-all duration-500 sm:text-3xl lg:text-4xl"
                  >
                    {roles[roleIndex]}
                  </p>
                </div>
              </div>
            </div>

            {/* Scroll Cue */}
            <a
              href="#about"
              style={{ opacity: heroTextOpacity }}
              className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-mono tracking-[0.25em] uppercase text-white/45 transition-colors hover:text-[#c084fc]"
            >
              <span>Scroll</span>
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </a>
          </section>

          {/* ================= 02. ABOUT ME SECTION ================= */}
          <section id="about" className="relative z-20 flex min-h-screen items-center border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16">
            <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 pt-52 lg:grid-cols-12 lg:pt-0">
              {/* Left Spacer (Character glides here on scroll!) */}
              <div className="hidden lg:col-span-5 lg:block" />

              {/* About Copy on Right */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#c084fc]">
                  ABOUT ME
                </p>
                <h2 className="font-display mt-5 text-2xl font-medium leading-snug text-white/95 sm:text-3xl lg:text-4xl">
                  I&apos;m a creative graphic designer &amp; AI video creator with a passion for blending visual
                  craft with modern storytelling. Driven by curiosity, I turn ideas into scroll-stopping social
                  media, iconic logos, packaging, and AI-powered motion.
                </h2>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <span className="font-display text-2xl font-bold text-white sm:text-3xl">4+</span>
                    <p className="mt-1 text-xs text-white/50">Years Experience</p>
                  </div>
                  <div>
                    <span className="font-display text-2xl font-bold text-[#c084fc] sm:text-3xl">120+</span>
                    <p className="mt-1 text-xs text-white/50">Brand &amp; Social Projects</p>
                  </div>
                  <div>
                    <span className="font-display text-2xl font-bold text-white sm:text-3xl">AI+</span>
                    <p className="mt-1 text-xs text-white/50">Generative Video Reels</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= 03. WHAT I DO SECTION ================= */}
          <section id="services" className="relative z-20 flex min-h-screen items-center border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16">
            <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Giant Title */}
              <div className="lg:col-span-3">
                <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight uppercase text-white sm:text-6xl lg:text-7xl">
                  WHAT <br />I <span className="text-[#c084fc]">DO</span>
                </h2>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
                  From static brand identities to generative AI motion films—click a discipline to explore tools
                  &amp; deliverables.
                </p>
              </div>

              {/* Center Desk & iMac Character (Only in What I Do) */}
              <div className="relative flex items-center justify-center overflow-visible lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#9333ea]/30 blur-[100px]"
                />
                <img
                  src="/char-desk.png"
                  alt="Sanjeev working at studio desk"
                  className="animate-float-character relative h-auto w-[480px] max-w-none drop-shadow-[0_28px_65px_rgba(0,0,0,0.85)] sm:w-[640px] lg:w-[760px] xl:w-[860px]"
                />
              </div>

              {/* Right Corner-Bracket Dashed Cards (Matches 00:16 - 00:20 of reference) */}
              <div className="space-y-6 lg:col-span-5">
              {/* Card 1: DESIGN */}
              <div
                onClick={() => setExpandedService("design")}
                className={`group relative cursor-pointer border border-dashed p-6 transition-all duration-300 sm:p-8 ${
                  expandedService === "design"
                    ? "border-[#c084fc]/60 bg-[#150f1e]/90 shadow-[0_0_50px_rgba(192,132,252,0.12)]"
                    : "border-white/20 bg-white/[0.02] hover:border-white/40"
                }`}
              >
                {/* Corner Brackets */}
                <span className="pointer-events-none absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-white/70" />
                <span className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-white/70" />
                <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-white/70" />
                <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-white/70" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Palette className="h-5 w-5 text-[#c084fc]" />
                    <h3 className="font-display text-2xl font-bold tracking-tight uppercase text-white">
                      DESIGN
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-white/60 transition-transform duration-300 ${
                      expandedService === "design" ? "rotate-180 text-[#c084fc]" : ""
                    }`}
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Crafting high-converting social media posts, timeless vector logos, cohesive brand systems, and
                  shelf-ready product packaging.
                </p>

                {expandedService === "design" && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-mono text-[11px] tracking-wider uppercase text-white/45">
                      Skillset &amp; tools
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Photoshop",
                        "Illustrator",
                        "Figma",
                        "InDesign",
                        "Social Media",
                        "Logo Design",
                        "Branding",
                        "Packaging",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: AI VIDEO CREATOR */}
              <div
                onClick={() => setExpandedService("ai-video")}
                className={`group relative cursor-pointer border border-dashed p-6 transition-all duration-300 sm:p-8 ${
                  expandedService === "ai-video"
                    ? "border-[#c084fc]/60 bg-[#150f1e]/90 shadow-[0_0_50px_rgba(192,132,252,0.12)]"
                    : "border-white/20 bg-white/[0.02] hover:border-white/40"
                }`}
              >
                <span className="pointer-events-none absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-white/70" />
                <span className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-white/70" />
                <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-white/70" />
                <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-white/70" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Video className="h-5 w-5 text-[#c084fc]" />
                    <h3 className="font-display text-2xl font-bold tracking-tight uppercase text-white">
                      AI VIDEO CREATOR
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-white/60 transition-transform duration-300 ${
                      expandedService === "ai-video" ? "rotate-180 text-[#c084fc]" : ""
                    }`}
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  AI-powered video production: generative brand reels, product promo films, realistic motion ads,
                  and dynamic short-form edits.
                </p>

                {expandedService === "ai-video" && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-mono text-[11px] tracking-wider uppercase text-white/45">
                      Skillset &amp; tools
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Runway Gen-3",
                        "Kling AI",
                        "Midjourney",
                        "After Effects",
                        "Premiere Pro",
                        "AI Avatars",
                        "Motion Ads",
                        "Sound Sync",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* ================= 04. MY CAREER & EXPERIENCE (Matches 00:21 - 00:22) ================= */}
        <section className="relative border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="font-display text-center text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              My career &amp; <br />
              <span className="text-[#c084fc]">experience</span>
            </h2>

            <div className="relative mt-16 space-y-12 md:space-y-16">
              {/* Center Glowing Timeline Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#c084fc]/60 to-transparent md:left-1/2 md:-translate-x-1/2"
              />

              {careerTimeline.map((item, idx) => (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 items-start gap-4 pl-10 md:grid-cols-12 md:items-center md:gap-8 md:pl-0"
                >
                  {/* Role & Company */}
                  <div className="md:col-span-5 md:text-right">
                    <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{item.role}</h3>
                    <p className="mt-1 text-xs font-medium text-[#c084fc]">{item.company}</p>
                  </div>

                  {/* Year + Glowing Node */}
                  <div className="flex items-center gap-3 md:col-span-2 md:justify-center">
                    <span
                      className={`absolute left-[11px] h-3 w-3 rounded-full md:static ${
                        idx === careerTimeline.length - 1
                          ? "bg-[#c084fc] shadow-[0_0_20px_#c084fc]"
                          : "border-2 border-[#c084fc] bg-[#0b080c]"
                      }`}
                    />
                    <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {item.year}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-white/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 05. MY WORK SECTION (Matches 00:23 - 00:29) ================= */}
        <section id="work" className="relative border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                My <span className="text-[#c084fc]">Work</span>
              </h2>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all" as const, label: "All" },
                  { key: "social" as const, label: "Social Media" },
                  { key: "logo" as const, label: "Logo" },
                  { key: "branding" as const, label: "Branding" },
                  { key: "packaging" as const, label: "Packaging" },
                  { key: "video" as const, label: "AI Video" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setWorkFilter(tab.key)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                      workFilter === tab.key
                        ? "border-[#c084fc] bg-[#c084fc] font-semibold text-[#0b080c]"
                        : "border-white/15 bg-white/[0.03] text-white/70 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleek Divided Grid */}
            <div className="mt-12 grid grid-cols-1 border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex cursor-pointer flex-col justify-between border-b border-white/10 p-6 transition-colors hover:bg-white/[0.03] md:border-r md:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-display text-4xl font-bold text-white/85 transition-colors group-hover:text-[#c084fc]">
                        {project.id}
                      </span>
                      <div className="text-right">
                        <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
                        <p className="text-xs text-white/50">{project.service}</p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                        Tools and features
                      </p>
                      <p className="mt-1 text-xs text-white/75">{project.tools}</p>
                    </div>
                  </div>

                  {/* Visual Card Preview */}
                  <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#130d1a]">
                    <ProjectCardVisual project={project} />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0b080c]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#c084fc] px-4 py-2 font-mono text-xs font-semibold uppercase text-[#0b080c]">
                        <Eye className="h-3.5 w-3.5" />
                        View Project
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 06. MY TECHSTACK (Matches 00:30 - 00:37) ================= */}
        <section className="relative overflow-hidden border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7e22ce]/25 blur-[140px]"
          />

          <div className="relative z-10 mx-auto max-w-[1100px] text-center">
            <h2 className="font-display text-3xl font-semibold tracking-wider uppercase text-white sm:text-5xl">
              MY <span className="text-[#c084fc]">TECHSTACK</span>
            </h2>
            <p className="mt-3 text-sm text-white/55">
              Design &amp; AI Video tools I use to bring concepts to life
            </p>

            {/* Floating Glossy 3D Spheres */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
              {techStackSpheres.map((tool) => (
                <div
                  key={tool.label}
                  style={{ animation: `float-orb 6s ease-in-out infinite`, animationDelay: tool.delay }}
                  title={tool.name}
                  className={`group relative flex ${tool.size} cursor-default flex-col items-center justify-center rounded-full border transition-transform duration-300 hover:scale-110 ${
                    tool.accent
                      ? "border-[#c084fc]/50 bg-[radial-gradient(circle_at_30%_30%,#f3e8ff,#c084fc_45%,#581c87_100%)] text-[#0b080c] shadow-[0_20px_50px_rgba(192,132,252,0.35)]"
                      : "border-white/25 bg-[radial-gradient(circle_at_30%_30%,#ffffff,#d4d4d8_55%,#52525b_100%)] text-[#111015] shadow-[0_20px_45px_rgba(0,0,0,0.65)]"
                  }`}
                >
                  <span className="font-display text-lg font-bold tracking-tight sm:text-xl">{tool.label}</span>
                  <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider opacity-70">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 07. CONTACT & FOOTER (Matches 00:38 - 00:39) ================= */}
        <footer id="contact" className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-4xl font-bold tracking-tight uppercase text-white sm:text-6xl">
              CONTACT
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
              {/* Column 1: Email & Phone */}
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/45">Email</p>
                  <a
                    href="mailto:sanjeevsanju281@gmail.com"
                    className="mt-1.5 block text-base font-medium text-white transition-colors hover:text-[#c084fc]"
                  >
                    sanjeevsanju281@gmail.com
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/45">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="mt-1.5 block text-base font-medium text-white transition-colors hover:text-[#c084fc]"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Column 2: Social Links */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-white/45">Social</p>
                <div className="mt-3 divide-y divide-white/10">
                  {[
                    { label: "Instagram", href: "https://instagram.com" },
                    { label: "Behance", href: "https://behance.net" },
                    { label: "LinkedIn", href: "https://linkedin.com" },
                    { label: "GitHub", href: "https://github.com/sansanjee" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-white/85 transition-colors hover:text-[#c084fc]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Column 3: Attribution */}
              <div className="flex flex-col justify-between md:items-end md:text-right">
                <div>
                  <p className="text-sm text-white/55">Designed and Developed</p>
                  <p className="font-display mt-1 text-base font-semibold text-[#c084fc]">by Sanjeev</p>
                </div>
                <p className="mt-6 font-mono text-xs text-white/40">© 2026 Sanjeev</p>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#120d18] p-6 shadow-[0_24px_80px_rgba(126,34,206,0.35)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-white/70 transition-colors hover:border-[#c084fc] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs uppercase tracking-widest text-[#c084fc]">
              {selectedProject.id} / {selectedProject.service} · {selectedProject.year}
            </span>
            <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              {selectedProject.title}
            </h3>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b080c]">
              <ProjectCardVisual project={selectedProject} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/70">{selectedProject.summary}</p>

            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">Deliverables</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#c084fc]/35 bg-[#c084fc]/10 px-3 py-1 text-xs text-[#e9d5ff]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= RESUME MODAL ================= */}
      {resumeOpen && (
        <div
          onClick={() => setResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#120d18] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setResumeOpen(false)}
              aria-label="Close resume"
              className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-white/70 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-xs uppercase tracking-widest text-[#c084fc]">Resume Summary</p>
            <h3 className="font-display mt-2 text-2xl font-bold text-white">Sanjeev</h3>
            <p className="text-sm text-white/60">Creative Graphic Designer &amp; AI Video Creator</p>
            <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-white/75">
              <p>
                <strong className="text-white">Core Focus:</strong> Social Media Campaigns, Logo Design, Branding
                Systems, Packaging Dielines, and AI Video Production.
              </p>
              <p>
                <strong className="text-white">Toolkit:</strong> Adobe Photoshop, Illustrator, After Effects,
                Premiere Pro, InDesign, Figma, Runway Gen-3, Kling AI, Midjourney.
              </p>
              <p>
                <strong className="text-white">Contact:</strong> sanjeevsanju281@gmail.com
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <a
                href="mailto:sanjeevsanju281@gmail.com?subject=Project%20Inquiry%20-%20Sanjeev"
                className="inline-flex items-center gap-2 rounded-full bg-[#c084fc] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0b080c] transition-transform hover:scale-105"
              >
                Hire Me <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCardVisual({ project }: { project: PortfolioProject }) {
  if (project.visual === "video") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1b1029] via-[#120c1a] to-[#0b080c] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c084fc]/40 bg-[#c084fc]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#e9d5ff]">
            <Sparkles className="h-3 w-3" />
            AI Video
          </span>
          <span className="font-mono text-[10px] text-white/50">4K · 60FPS</span>
        </div>
        <div className="my-auto flex flex-col items-center justify-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c084fc] text-[#0b080c] shadow-[0_0_25px_rgba(192,132,252,0.5)]">
            <Film className="h-5 w-5" />
          </div>
          <span className="font-display text-xs uppercase tracking-widest text-white/80">
            Generative Motion Reel
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-[#c084fc]" />
          </div>
          <div className="flex justify-between font-mono text-[9px] text-white/45">
            <span>00:14 / 00:30</span>
            <span>AI SYNC</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === "social") {
    return (
      <div className="relative flex h-full w-full items-center justify-center gap-3 bg-gradient-to-br from-[#1d112b] to-[#0b080c] p-5">
        <div className="h-32 w-24 -rotate-6 rounded-xl border border-white/15 bg-white/5 p-3 shadow-lg">
          <span className="font-mono text-[9px] text-[#c084fc]">FEED 01</span>
          <p className="font-display mt-3 text-sm font-bold leading-tight text-white">BOLD MOTION</p>
        </div>
        <div className="h-36 w-28 rotate-3 rounded-xl border border-[#c084fc]/50 bg-[#c084fc]/20 p-3 shadow-[0_0_30px_rgba(192,132,252,0.2)]">
          <span className="font-mono text-[9px] text-white/80">CAROUSEL</span>
          <p className="font-display mt-4 text-base font-bold leading-tight text-white">STOP THE SCROLL</p>
        </div>
      </div>
    );
  }

  if (project.visual === "logo") {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#15101d] to-[#0b080c] p-5">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#c084fc]/40 bg-[#c084fc]/10 shadow-[0_0_40px_rgba(192,132,252,0.18)]">
          <div className="h-12 w-12 rotate-45 border-4 border-[#c084fc]" />
        </div>
      </div>
    );
  }

  if (project.visual === "branding") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#181122] to-[#0b080c] p-5">
        <div className="flex gap-2">
          <span className="h-6 w-6 rounded-full bg-[#c084fc]" />
          <span className="h-6 w-6 rounded-full bg-white" />
          <span className="h-6 w-6 rounded-full border border-white/25 bg-[#120d18]" />
        </div>
        <div>
          <p className="font-display text-2xl font-bold tracking-tight text-white">Aa Bb Cc</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            Visual Identity System
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191024] to-[#0b080c] p-5">
      <div className="flex h-32 w-28 flex-col justify-between rounded-xl border border-white/20 bg-white/5 p-3">
        <Layers3 className="h-4 w-4 text-[#c084fc]" />
        <div>
          <p className="font-display text-xs font-bold uppercase text-white">Botanica</p>
          <p className="font-mono text-[9px] text-white/50">Box Dieline</p>
        </div>
      </div>
    </div>
  );
}
