import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import { WebMcpProvider } from "@/components/agents/webmcp-provider";
import { ShaderBackground } from "@/components/canvas/shader-background";
import { EdgeNavigation } from "@/components/layout/edge-navigation";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { PortfolioTerminalHost } from "@/components/terminal/terminal-host";
import { ClickWave } from "@/components/ui/click-wave";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { siteConfig } from "@/config/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
const bingVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: `${siteConfig.name} Portfolio`,
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Rashid Narikkodan",
    "Full Stack Developer",
    "MERN Stack Developer",
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Valkey",
    "Socket.IO",
    "WebRTC",
    "Clean Architecture",
    "Docker",
    "AWS",
    "LangChain",
    "RAG",
    "WashQueue",
    "Venicara",
    "BookMyVenue",
    "AadhaarLens",
    "Burj Al Khaleej",
    "Kerala Software Engineer",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: `${siteConfig.tagline} ${siteConfig.description}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: `${siteConfig.tagline} ${siteConfig.description}`,
  },
  robots: isPreviewDeployment
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  verification:
    googleVerification || bingVerification
      ? {
          google: googleVerification,
          other: bingVerification
            ? { "msvalidate.01": bingVerification }
            : undefined,
        }
      : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        image: `${siteConfig.url}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Malappuram",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "DUCBOT INNOVATIONS",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Brototype Bootcamp",
        },
        sameAs: [
          siteConfig.github,
          siteConfig.linkedin,
          siteConfig.x,
          siteConfig.instagram,
          siteConfig.leetcode,
        ],
        knowsAbout: [
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "PostgreSQL",
          "Redis",
          "Valkey",
          "Socket.IO",
          "WebRTC",
          "Clean Architecture",
          "Docker",
          "AWS",
          "LangChain",
          "RAG",
          "Qdrant",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: `${siteConfig.name} — ${siteConfig.role}`,
        description: `${siteConfig.tagline} ${siteConfig.description}`,
        publisher: {
          "@id": `${siteConfig.url}/#person`,
        },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/me.avif"
          type="image/avif"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-full flex-col text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredGraph).replace(/</g, "\\u003c"),
          }}
        />

        <SmoothScrollProvider>
          <WebMcpProvider />
          <ShaderBackground />
          <ClickWave />
          <CustomCursor />
          <PortfolioTerminalHost />
          <EdgeNavigation />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
