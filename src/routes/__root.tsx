import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sanjeev — Creative Graphic Designer & AI Video Creator" },
      {
        name: "description",
        content:
          "Portfolio of Sanjeev, a Creative Graphic Designer and AI Video Creator specializing in Social Media Posters, Logo Design, Company Branding, and AI Video Production.",
      },
      {
        name: "keywords",
        content:
          "Sanjeev, Graphic Designer, AI Video Creator, Social Media Poster Design, Logo Design, Company Branding, Brand Manual, Photoshop, Illustrator, InDesign, CapCut, Kling AI",
      },
      { name: "author", content: "Sanjeev" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#0b080c" },
      { property: "og:site_name", content: "Sanjeev Design Portfolio" },
      { property: "og:title", content: "Sanjeev — Creative Graphic Designer & AI Video Creator" },
      {
        property: "og:description",
        content:
          "Creative graphic design and AI video production by Sanjeev: Social Media Posters, Logos, Brand Manuals, and AI Reels.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto,w_1200/v1798805317/site_char_desk.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sanjeev — Creative Graphic Designer & AI Video Creator" },
      {
        name: "twitter:description",
        content:
          "Social Media Posters, Logo Design, Company Branding, and AI Video Creation by Sanjeev.",
      },
      {
        name: "twitter:image",
        content: "https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto,w_1200/v1798805317/site_char_desk.png",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sanjeev",
          jobTitle: "Creative Graphic Designer & AI Video Creator",
          email: "mailto:sanjeevsanju281@gmail.com",
          image: "https://res.cloudinary.com/scszz2vx/image/upload/f_auto,q_auto,w_1200/v1798805317/site_char_desk.png",
          knowsAbout: [
            "Graphic Design",
            "Social Media Poster Design",
            "Logo Design",
            "Company Branding",
            "AI Video Creation",
            "Adobe Photoshop",
            "Adobe Illustrator",
            "Adobe InDesign",
            "CapCut",
            "Kling AI",
          ],
          sameAs: ["https://behance.net", "https://linkedin.com"],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
