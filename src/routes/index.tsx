import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Film,
  Linkedin,
  Mail,
  Menu,
  Palette,
  Play,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Character3D } from "@/components/Character3D";
import { careerTimeline } from "@/data/career";
import { profileData } from "@/data/profile";
import {
  portfolioProjects,
  workFilterTabs,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/projects";
import { showcaseLogos, showcaseRow1, showcaseRow2 } from "@/data/showcase";
import { techStackItems } from "@/data/techstack";
import { getCloudinaryPosters } from "@/lib/cloudinary";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjeev — Creative Graphic Designer & AI Video Creator" },
      {
        name: "description",
        content:
          "Portfolio of Sanjeev, a Creative Graphic Designer and AI Video Creator specializing in Social Media Posters, Logo Design, Company Branding, and AI Video Production.",
      },
      { property: "og:title", content: "Sanjeev — Creative Graphic Designer & AI Video Creator" },
      {
        property: "og:description",
        content:
          "Creative graphic design and AI video production by Sanjeev: Social Media Posters, Logos, Brand Manuals, and AI Reels.",
      },
    ],
  }),
  loader: () => getCloudinaryPosters(),
  component: HomePage,
});

function HomePage() {
  const {
    posters: cloudinaryPosters,
    logos: cloudinaryLogos,
    brandings: cloudinaryBrandings,
  } = Route.useLoaderData();
  const [showLoader, setShowLoader] = useState(true);
  const [loaderPercent, setLoaderPercent] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [expandedService, setExpandedService] = useState<"design" | "ai-video">("design");
  const [workFilter, setWorkFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const [scrollP, setScrollP] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const reelSectionRef = useRef<HTMLElement>(null);
  const logoRowRef = useRef<HTMLDivElement>(null);
  const galleryRow1Ref = useRef<HTMLDivElement>(null);
  const galleryRow2Ref = useRef<HTMLDivElement>(null);
  const workCarouselRef = useRef<HTMLDivElement>(null);
  const workPausedRef = useRef(false);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const brandScrollRef = useRef<HTMLDivElement>(null);
  const brandScrollPausedRef = useRef(false);

  const handleWorkMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = workCarouselRef.current;
    if (!el) return;
    workPausedRef.current = true;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleWorkMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = workCarouselRef.current;
    const drag = dragStateRef.current;
    if (!el || !drag.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - drag.startX;
    if (Math.abs(walk) > 5) drag.moved = true;
    el.scrollLeft = drag.scrollLeft - walk * 1.25;
  };

  const stopWorkDrag = () => {
    dragStateRef.current.isDown = false;
  };

  const handleWorkWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = workCarouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const atStart = el.scrollLeft <= 1 && delta < 0;
    const atEnd = el.scrollLeft >= maxScroll - 1 && delta > 0;

    if (!atStart && !atEnd) {
      e.preventDefault();
      el.scrollLeft += delta;
    }
  };

  // Smooth auto-scroll for My Work carousel (pauses on hover/drag)
  useEffect(() => {
    let rafId = 0;
    let carry = 0;

    const step = () => {
      const el = workCarouselRef.current;
      if (el && !workPausedRef.current && !dragStateRef.current.isDown) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 2) {
          carry += 0.65;
          if (carry >= 1) {
            const px = Math.floor(carry);
            carry -= px;
            el.scrollLeft += px;
            if (workFilter === "all" && el.scrollLeft >= el.scrollWidth / 2) {
              el.scrollLeft -= el.scrollWidth / 2;
            } else if (el.scrollLeft >= maxScroll - 1) {
              el.scrollLeft = 0;
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [workFilter]);

  // Smooth auto-scroll for Company Branding modal pages (pauses on hover/touch)
  useEffect(() => {
    if (!selectedProject?.galleryUrls?.length) return;
    brandScrollPausedRef.current = false;
    let rafId = 0;
    let carry = 0;

    const step = () => {
      const el = brandScrollRef.current;
      if (el && !brandScrollPausedRef.current) {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 4) {
          carry += 0.85;
          if (carry >= 1) {
            const px = Math.floor(carry);
            carry -= px;
            if (el.scrollTop + px >= maxScroll) {
              el.scrollTop = 0;
            } else {
              el.scrollTop += px;
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [selectedProject]);

  const roles = ["GRAPHIC DESIGNER", "AI VIDEO CREATOR"];

  // Track viewport size for responsive scroll choreography
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Smooth scroll progress across Hero -> About Me -> What I Do + Horizontal Scroll Parallax for Showcase Reel
  useEffect(() => {
    let targetP = 0;
    let currentP = 0;
    let targetReel = 0;
    let currentReel = 0;
    let rafId = 0;

    const computeTarget = () => {
      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = -rect.top / scrollable;
        targetP = Math.max(-0.05, Math.min(1.3, raw));
      }

      const reelEl = reelSectionRef.current;
      if (reelEl) {
        const r = reelEl.getBoundingClientRect();
        // Progress from when section enters bottom of viewport to when it leaves top
        targetReel = window.innerHeight - r.top;
      }
    };

    const tick = () => {
      currentP += (targetP - currentP) * 0.12;
      currentReel += (targetReel - currentReel) * 0.1;
      setScrollP(currentP);

      if (logoRowRef.current) {
        logoRowRef.current.style.transform = `translate3d(${-currentReel * 0.16}px, 0, 0)`;
      }
      if (galleryRow1Ref.current) {
        galleryRow1Ref.current.style.transform = `translate3d(${-220 + currentReel * 0.24}px, 0, 0)`;
      }
      if (galleryRow2Ref.current) {
        galleryRow2Ref.current.style.transform = `translate3d(${-40 - currentReel * 0.24}px, 0, 0)`;
      }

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

  // Global mouse tracking for real-time 3D character rotation
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseNorm({ x: nx, y: ny });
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
      ? lerp(-14, -26, clampedP / 0.45)
      : clampedP > 0.95
        ? lerp(-26, -42, (clampedP - 0.95) / 0.22)
        : -26;
  const charScale = isDesktop
    ? clampedP < 0.48
      ? lerp(1.06, 0.94, clampedP / 0.48)
      : lerp(0.94, 0.84, (clampedP - 0.48) / 0.42)
    : clampedP < 0.45
      ? lerp(0.76, 0.54, clampedP / 0.45)
      : 0.54;
  // Portrait fades out cleanly after About Me on desktop, and right after Hero on mobile so it never sits behind About Me text
  const charOpacity = isDesktop
    ? clampedP <= 0.55
      ? 1
      : Math.max(0, 1 - (clampedP - 0.55) / 0.16)
    : clampedP <= 0.16
      ? 1
      : Math.max(0, 1 - (clampedP - 0.16) / 0.14);
  const scrollYaw = isDesktop ? lerp(0, 0.45, Math.min(1, clampedP / 0.48)) : 0;

  // Hero text fades smoothly on scroll
  const heroTextOpacity = Math.max(0, 1 - clampedP / 0.24);
  const heroTextShift = clampedP * -40;

  const mappedCloudinary: PortfolioProject[] = [
    ...cloudinaryBrandings.map((brand) => ({
      id: brand.id,
      title: brand.title,
      service: brand.service,
      category: brand.category,
      year: brand.year,
      tools: brand.tools,
      summary: `${brand.title} — Complete Brand Manual`,
      deliverables: ["Logo Guidelines", "Brand Manual", "Visual Identity"],
      visual: brand.category,
      thumbUrl: brand.coverUrl,
      fullUrl: brand.pages[0] || brand.coverUrl,
      galleryUrls: brand.pages,
      galleryAspect: brand.aspect,
    })),
    ...cloudinaryPosters.map((item) => ({
      id: item.id,
      title: item.title,
      service: item.service,
      category: item.category,
      year: item.year,
      tools: item.tools,
      summary: `${item.service} created by Sanjeev.`,
      deliverables: ["1080×1350 Poster", "Print & Social Ready"],
      visual: item.category,
      thumbUrl: item.thumbUrl,
      fullUrl: item.fullUrl,
    })),
    ...cloudinaryLogos.map((item) => ({
      id: item.id,
      title: item.title,
      service: item.service,
      category: item.category,
      year: item.year,
      tools: item.tools,
      summary: `${item.service} created by Sanjeev.`,
      deliverables: ["Vector Logo", "Brand Identity"],
      visual: item.category,
      thumbUrl: item.thumbUrl,
      fullUrl: item.fullUrl,
    })),
  ].map((item, idx) => ({ ...item, id: String(idx + 1).padStart(2, "0") }));

  const activeProjects: PortfolioProject[] =
    mappedCloudinary.length > 0 ? mappedCloudinary : portfolioProjects;

  const filteredProjects =
    workFilter === "all"
      ? activeProjects
      : activeProjects.filter((p) => p.category === workFilter);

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
          <div className="border-t border-white/10 bg-[#0b080c]/95 px-5 py-5 backdrop-blur-lg sm:hidden">
            <div className="flex flex-col gap-3 text-xs font-medium tracking-[0.2em] uppercase text-white/85">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#c084fc]">
                About
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#c084fc]">
                What I Do
              </a>
              <a href="#work" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#c084fc]">
                Work
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#c084fc]">
                Contact
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-[#c084fc]/50 bg-[#c084fc]/15 px-4 py-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white"
              >
                <span>Resume</span>
                <FileText className="h-3.5 w-3.5 text-[#c084fc]" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================= FIXED BOTTOM-LEFT SOCIAL RAIL ================= */}
      <aside className="fixed bottom-8 left-6 z-30 hidden flex-col items-center gap-5 lg:flex">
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
          {/* Continuous Fixed Character Layer (stays mounted to avoid reloading GLB on scroll) */}
          <div
            aria-hidden="true"
            style={{
              opacity: charOpacity,
              visibility: charOpacity > 0.01 ? "visible" : "hidden",
              transform: `translate3d(${charX}vw, ${charY}vh, 0) scale(${charScale})`,
            }}
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center will-change-transform"
          >
            {/* Dynamic Purple Ambient Rim Glow */}
            <div
              style={{
                transform: `translate3d(${mouseNorm.x * 16}px, ${mouseNorm.y * 12}px, 0)`,
              }}
              className="absolute h-[340px] w-[340px] rounded-full bg-[#7e22ce]/40 blur-[110px] sm:h-[460px] sm:w-[460px]"
            />

            {/* Real-Time 3D GLB Character (Hero -> About Me) */}
            <div className="relative flex items-center justify-center">
              <Character3D
                mouseX={mouseNorm.x}
                mouseY={mouseNorm.y}
                scrollYaw={scrollYaw}
                className="h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px]"
              />
            </div>
          </div>

          {/* ================= 01. HERO SECTION ================= */}
          <section className="relative z-20 flex min-h-screen items-center justify-center px-5 pt-20 pb-16 sm:px-8 lg:px-16">
            <div
              style={{
                opacity: heroTextOpacity,
                transform: `translateY(${heroTextShift}px)`,
              }}
              className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-5 pt-72 pb-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-0 lg:pb-0"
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
          <section id="about" className="relative z-20 flex min-h-screen items-center border-t border-white/5 px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
            <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-8 pt-6 text-center lg:grid-cols-12 lg:gap-12 lg:pt-0 lg:text-left">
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
                  media, iconic logos, brand systems, and AI-powered motion.
                </h2>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <span className="font-display text-2xl font-bold text-white sm:text-3xl">1+</span>
                    <p className="mt-1 text-xs text-white/50">Year Experience</p>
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
          <section id="services" className="relative z-20 flex min-h-screen items-center border-t border-white/5 px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
            <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Giant Title */}
              <div className="text-center lg:col-span-3 lg:text-left">
                <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight uppercase text-white sm:text-6xl lg:text-7xl">
                  WHAT <br />I <span className="text-[#c084fc]">DO</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/60 lg:mx-0 lg:mt-5">
                  From static brand identities to generative AI motion films—click a discipline to explore tools
                  &amp; deliverables.
                </p>
              </div>

              {/* Center Desk & iMac Character + Floating Tool Logos */}
              <div className="relative flex items-center justify-center overflow-visible py-4 lg:col-span-4 lg:py-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#9333ea]/30 blur-[100px]"
                />
                <div className="relative flex items-center justify-center">
                  <img
                    src="https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto/v1798805317/site_char_desk.png"
                    alt="Sanjeev working at studio desk"
                    className="relative h-auto w-[330px] max-w-none drop-shadow-[0_28px_65px_rgba(0,0,0,0.85)] sm:w-[540px] lg:w-[760px] xl:w-[860px]"
                  />

                  {/* Floating Photoshop Logo (Cleanly above character's cap, zero overlap) */}
                  <div
                    style={{ animation: "float-orb 5.2s ease-in-out infinite", animationDelay: "0s" }}
                    title="Adobe Photoshop"
                    className="pointer-events-none absolute -top-[9%] left-[29%] z-20 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#31A8FF] bg-[#001E36]/95 shadow-[0_8px_24px_rgba(49,168,255,0.45)] backdrop-blur-md sm:-top-[7%] sm:h-10 sm:w-10 sm:rounded-xl lg:h-11 lg:w-11"
                  >
                    <span className="font-display text-[11px] font-extrabold tracking-tight text-[#31A8FF] sm:text-sm lg:text-base">
                      Ps
                    </span>
                  </div>

                  {/* Floating Illustrator Logo (Cleanly above iMac, zero overlap) */}
                  <div
                    style={{ animation: "float-orb 5.8s ease-in-out infinite", animationDelay: "0.7s" }}
                    title="Adobe Illustrator"
                    className="pointer-events-none absolute -top-[2%] left-[58%] z-20 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#FF9A00] bg-[#330000]/95 shadow-[0_8px_24px_rgba(255,154,0,0.45)] backdrop-blur-md sm:-top-[1%] sm:h-10 sm:w-10 sm:rounded-xl lg:h-11 lg:w-11"
                  >
                    <span className="font-display text-[11px] font-extrabold tracking-tight text-[#FF9A00] sm:text-sm lg:text-base">
                      Ai
                    </span>
                  </div>

                  {/* Floating InDesign Logo (Beside character on left, zero overlap) */}
                  <div
                    style={{ animation: "float-orb 6.2s ease-in-out infinite", animationDelay: "1.2s" }}
                    title="Adobe InDesign"
                    className="pointer-events-none absolute left-[18%] top-[34%] z-20 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#FF3366] bg-[#49021F]/95 shadow-[0_8px_24px_rgba(255,51,102,0.45)] backdrop-blur-md sm:left-[20%] sm:top-[36%] sm:h-10 sm:w-10 sm:rounded-xl lg:h-11 lg:w-11"
                  >
                    <span className="font-display text-[11px] font-extrabold tracking-tight text-[#FF3366] sm:text-sm lg:text-base">
                      Id
                    </span>
                  </div>

                  {/* Floating CapCut Logo (Under iMac/desk in open space, zero overlap) */}
                  <div
                    style={{ animation: "float-orb 5.5s ease-in-out infinite", animationDelay: "0.4s" }}
                    title="CapCut"
                    className="pointer-events-none absolute left-[62%] top-[68%] z-20 flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg shadow-[0_8px_24px_rgba(255,255,255,0.22)] sm:top-[67%] sm:h-10 sm:w-10 sm:rounded-xl lg:h-11 lg:w-11"
                  >
                    <img
                      src="https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto/v1798805319/site_capcut_logo.png"
                      alt="CapCut"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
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
                  editorial visuals.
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
                        "Editorial",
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

        {/* ================= SCROLL-DRIVEN LOGO & VISUAL SHOWCASE REEL (Above Career & Experience) ================= */}
        <section
          ref={reelSectionRef}
          className="relative overflow-hidden border-t border-white/5 bg-[#0b080c] py-16 sm:py-24"
        >
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0b080c] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0b080c] to-transparent sm:w-28"
          />

          {/* Top Row: Monochrome Brand & Studio Logos (scrolls left) */}
          <div
            ref={logoRowRef}
            className="flex w-max items-center gap-12 px-6 will-change-transform sm:gap-16"
          >
            {[...showcaseLogos, ...showcaseLogos].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 opacity-80 transition-opacity hover:opacity-100"
              >
                <LogoMark type={logo.mark} />
                <div>
                  <p className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                    {logo.name}
                  </p>
                  <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/45">
                    {logo.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Middle Row: Real Cloudinary Posters (scrolls right) */}
          <div
            ref={galleryRow1Ref}
            className="mt-10 flex w-max items-center gap-4 will-change-transform sm:gap-5"
          >
            {(cloudinaryPosters.length > 0
              ? cloudinaryPosters.filter((_, i) => i % 2 === 0)
              : [...showcaseRow1, ...showcaseRow1.slice(0, 2)]
            ).map((item, idx) =>
              "thumbUrl" in item ? (
                <div
                  key={`reel-r1-${item.publicId}-${idx}`}
                  className="group relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#120d18] shadow-xl sm:w-56"
                >
                  <img
                    src={item.thumbUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  key={`row1-${idx}`}
                  className={`group relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${item.bg} p-4 shadow-xl sm:h-52 sm:w-[340px]`}
                >
                  <div
                    className={`absolute -left-6 -top-6 h-36 w-36 rounded-full ${item.orb1} opacity-80 blur-md transition-transform duration-500 group-hover:scale-110`}
                  />
                  <div
                    className={`absolute -bottom-8 right-4 h-40 w-40 rounded-full ${item.orb2} opacity-90 shadow-inner transition-transform duration-500 group-hover:-translate-x-2`}
                  />
                </div>
              ),
            )}
          </div>

          {/* Bottom Row: Real Cloudinary Posters (scrolls left, opposite direction) */}
          <div
            ref={galleryRow2Ref}
            className="mt-4 flex w-max items-center gap-4 will-change-transform sm:mt-5 sm:gap-5"
          >
            {(cloudinaryPosters.length > 0
              ? cloudinaryPosters.filter((_, i) => i % 2 === 1)
              : [...showcaseRow2, ...showcaseRow2.slice(0, 2)]
            ).map((item, idx) =>
              "thumbUrl" in item ? (
                <div
                  key={`reel-r2-${item.publicId}-${idx}`}
                  className="group relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#120d18] shadow-xl sm:w-56"
                >
                  <img
                    src={item.thumbUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  key={`row2-${idx}`}
                  className={`group relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${item.bg} p-4 shadow-xl sm:h-52 sm:w-[340px]`}
                >
                  {"image" in item && item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div
                        className={`absolute left-8 top-6 h-28 w-28 rounded-full ${item.orb1} opacity-85 blur-[2px] transition-transform duration-500 group-hover:scale-110`}
                      />
                      <div
                        className={`absolute -bottom-6 -right-4 h-36 w-36 rounded-full ${item.orb2} opacity-90 transition-transform duration-500 group-hover:translate-x-2`}
                      />
                    </>
                  )}
                </div>
              ),
            )}
          </div>
        </section>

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

        {/* ================= 05. MY WORK CAROUSEL SECTION ================= */}
        <section id="work" className="relative border-t border-white/5 px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1360px]">
            {/* Header Row: Giant Title + Filter Chips */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-display bg-gradient-to-b from-white via-white to-[#c084fc] bg-clip-text text-5xl font-extrabold tracking-tight uppercase text-transparent sm:text-6xl lg:text-7xl">
                  MY WORK
                </h2>
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {workFilterTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setWorkFilter(tab.key);
                      if (workCarouselRef.current) {
                        workCarouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
                      }
                    }}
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

            {/* Horizontal Auto-Scroll + Mouse Wheel + Drag-to-Scroll Carousel */}
            <div
              ref={workCarouselRef}
              onWheel={handleWorkWheel}
              onMouseEnter={() => {
                workPausedRef.current = true;
              }}
              onMouseDown={handleWorkMouseDown}
              onMouseMove={handleWorkMouseMove}
              onMouseUp={stopWorkDrag}
              onMouseLeave={() => {
                stopWorkDrag();
                workPausedRef.current = false;
              }}
              className="no-scrollbar mt-10 flex cursor-grab select-none gap-5 overflow-x-auto pb-4 active:cursor-grabbing sm:gap-6"
            >
              {(workFilter === "all"
                ? [...filteredProjects, ...filteredProjects]
                : filteredProjects
              ).map((project, idx) => (
                <article
                  key={`${project.id}-${idx}`}
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    setSelectedProject(project);
                  }}
                  className="group relative aspect-[4/5] w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#120d18] transition-all duration-300 hover:border-[#c084fc]/60 sm:w-[300px] lg:w-[340px]"
                >
                  {/* Visual Background */}
                  <div className="absolute inset-0">
                    <ProjectCardVisual project={project} />
                  </div>

                  {/* Dark Bottom Readability Gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b080c] via-[#0b080c]/30 to-black/25"
                  />

                  {/* Top-Left Large Outlined Number (01, 02, 03...) */}
                  <span className="outline-number font-display pointer-events-none absolute left-5 top-4 select-none text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {project.id}
                  </span>

                  {/* Bottom-Left Label & Pill Button */}
                  <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                    {project.category === "branding" ? (
                      <>
                        <p className="font-mono text-[11px] font-medium text-[#c084fc]">
                          {project.service}
                        </p>
                        <h3 className="font-display mt-0.5 text-xl font-extrabold uppercase tracking-tight text-white">
                          {project.title}
                        </h3>
                      </>
                    ) : (
                      <p className="font-mono text-[11px] font-medium text-[#c084fc]">
                        {project.category === "logo" ? "Logo Design" : "Social Media Poster"}
                      </p>
                    )}

                    <div className="mt-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0b080c] shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#c084fc]">
                        <span>View project</span>
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0b080c] text-white">
                          <Play className="h-2.5 w-2.5 fill-current" />
                        </span>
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

            {/* Trending Glassmorphic Bento Tool Cards (Desktop & Mobile) */}
            <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:grid-cols-5 lg:gap-5">
              {techStackItems.map((tool, idx) => (
                <div
                  key={tool.label}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#c084fc]/50 hover:bg-white/[0.06] sm:p-5 ${
                    idx === techStackItems.length - 1 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  {/* Subtle corner glow on hover */}
                  <div
                    aria-hidden="true"
                    style={{ background: tool.brandBg }}
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex items-center gap-3.5 lg:flex-col lg:items-start lg:gap-4">
                    <div
                      style={{ color: tool.brandColor }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center font-display text-2xl font-black tracking-tight transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11 sm:text-3xl"
                    >
                      {tool.label === "CapCut" ? (
                        <img
                          src="https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto/v1798805319/site_capcut_logo.png"
                          alt="CapCut"
                          className="h-9 w-9 rounded-lg object-contain sm:h-10 sm:w-10"
                        />
                      ) : tool.label === "Kling" ? (
                        <img
                          src="https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto/v1798805320/site_kling_logo.png"
                          alt="Kling AI"
                          className="h-9 w-9 object-contain mix-blend-screen sm:h-10 sm:w-10"
                        />
                      ) : (
                        tool.label
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-semibold text-white sm:text-base">
                        {tool.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] tracking-wide text-white/50 sm:text-[11px]">
                        {tool.role}
                      </p>
                    </div>
                  </div>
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
              {/* Column 1: Direct Inquiry */}
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-white/45">Start a Project</p>
                  <a
                    href="mailto:sanjeevsanju281@gmail.com?subject=Project%20Inquiry%20-%20Sanjeev"
                    className="mt-3 inline-flex items-center gap-2.5 rounded-full bg-[#c084fc] px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-[#0b080c] shadow-[0_0_30px_rgba(192,132,252,0.35)] transition-all hover:scale-105 hover:bg-[#d8b4fe]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Me</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Column 2: Social Links */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-white/45">Social</p>
                <div className="mt-3 divide-y divide-white/10">
                  {profileData.socials.map((social) => (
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

      {/* ================= PROJECT DETAIL MODAL (Auto-Scrollable Company Brand Manual OR Clean 1080x1350 Lightbox) ================= */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          {selectedProject.galleryUrls && selectedProject.galleryUrls.length > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col rounded-2xl border border-white/15 bg-[#0e0b12] p-4 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#c084fc]">
                    {selectedProject.service}
                  </p>
                  <h3 className="font-display text-lg font-bold uppercase text-white sm:text-xl">
                    {selectedProject.title} — Brand Manual
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-white/20 bg-[#0b080c] p-2 text-white/80 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Smooth Auto-Scrolling & Mouse-Scrollable Brand Manual Pages */}
              <div
                ref={brandScrollRef}
                onMouseEnter={() => {
                  brandScrollPausedRef.current = true;
                }}
                onMouseLeave={() => {
                  brandScrollPausedRef.current = false;
                }}
                onTouchStart={() => {
                  brandScrollPausedRef.current = true;
                }}
                className="no-scrollbar flex-1 space-y-4 overflow-y-auto rounded-xl pr-1"
              >
                {selectedProject.galleryUrls.map((pageUrl, idx) => (
                  <div
                    key={pageUrl}
                    className={`relative mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-[#08060a] ${
                      selectedProject.galleryAspect === "portrait"
                        ? "max-w-[460px] aspect-[4/5]"
                        : "aspect-[842/595]"
                    }`}
                  >
                    <img
                      src={pageUrl}
                      alt={`${selectedProject.title} page ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute -right-3 -top-3 z-10 rounded-full border border-white/20 bg-[#0b080c] p-2 text-white/80 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b080c]">
                <ProjectCardVisual project={selectedProject} fullRes />
              </div>
            </div>
          )}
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
                Systems, and AI Video Production.
              </p>
              <p>
                <strong className="text-white">Toolkit:</strong> Adobe Photoshop, Illustrator, After Effects,
                Premiere Pro, InDesign, Figma, Runway Gen-3, Kling AI, Midjourney.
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

function ProjectCardVisual({
  project,
  fullRes = false,
}: {
  project: PortfolioProject;
  fullRes?: boolean;
}) {
  if (project.thumbUrl || project.fullUrl) {
    const isLogo = project.category === "logo";
    const isBranding = project.category === "branding";
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${
          isLogo ? "bg-[#0b080c] p-6" : isBranding ? "bg-[#140f1c] p-4" : "bg-[#0b080c]"
        }`}
      >
        <img
          src={fullRes ? project.fullUrl || project.thumbUrl : project.thumbUrl || project.fullUrl}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
            isLogo || isBranding ? "object-contain" : "object-cover"
          }`}
        />
      </div>
    );
  }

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
      <div className="relative h-full w-full overflow-hidden bg-[#0b080c]">
        <img
          src="https://res.cloudinary.com/scszz2vx/image/upload/v1798785467/ad_poster.jpg"
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b080c]/60 via-transparent to-transparent" />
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


function LogoMark({ type }: { type: string }) {
  if (type === "dots") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="currentColor">
        <circle cx="16" cy="7" r="3" />
        <circle cx="9" cy="19" r="3" />
        <circle cx="23" cy="19" r="3" />
        <path d="M16 10l-5.5 7M16 10l5.5 7M12 19h8" stroke="currentColor" strokeWidth="1.8" fill="none" />
      </svg>
    );
  }
  if (type === "wave") {
    return (
      <svg viewBox="0 0 36 24" className="h-7 w-9 text-white" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
        <path d="M3 16c3-8 6-8 9 0s6 8 9 0 6-8 9 0" />
      </svg>
    );
  }
  if (type === "grid") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="24" height="24" rx="4" />
        <path d="M16 4v24M4 16h24M8 8l16 16M24 8L8 24" strokeOpacity="0.65" />
      </svg>
    );
  }
  if (type === "box") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="5" width="22" height="22" rx="2" />
        <path d="M12 20l9-9M15 11h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "hex") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" />
        <circle cx="16" cy="16" r="4" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="16,4 28,26 4,26" />
      <polygon points="16,12 22,23 10,23" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}
