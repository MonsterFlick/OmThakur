import type React from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Om Thakur — Backend & Distributed Systems Engineer | Founder @ SoWeBuild",
    template: "%s | Om Thakur",
  },
  description:
    "Om Thakur is a Backend & Distributed Systems Engineer in Mumbai and Founder of SoWeBuild. Building sub-10ms Edge APIs, ~700ms CUDA WebSocket pipelines, and resilient PostgreSQL architectures.",
  generator: "Next.js",
  keywords: [
    "Om Thakur",
    "SoWeBuild Founder",
    "Backend Engineer",
    "Distributed Systems Engineer",
    "Software Engineer",
    "TypeScript Python Backend Developer",
    "PostgreSQL Supabase Engineer",
    "Qdrant RAG Engineer",
    "Software Engineer Mumbai",
  ],
  authors: [{ name: "Om Thakur", url: "https://omthakur.in" }],
  creator: "Om Thakur",
  publisher: "Om Thakur",
  metadataBase: new URL("https://omthakur.in"),
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
      "text/markdown": "/okf/index.md",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://omthakur.in",
    siteName: "Om Thakur — Backend & Distributed Systems Engineer",
    title: "Om Thakur — Backend & Distributed Systems Engineer | Founder @ SoWeBuild",
    description:
      "Backend Engineer in Mumbai & Founder of SoWeBuild.in. Engineering 15m→4s message queues, ~700ms CUDA voice pipelines, and sub-10ms stateless Edge APIs.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Om Thakur — Backend & Distributed Systems Engineer | Founder @ SoWeBuild",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Om Thakur — Backend & Distributed Systems Engineer",
    description:
      "Backend Engineer & Founder @ SoWeBuild.in. 15m→4s message queues, ~700ms GPU WebSocket pipelines, and sub-10ms Edge APIs.",
    creator: "@omthakur2366",
    images: ["/og-image.png"],
  },
  robots: {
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
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF8F5",
};

const rootJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://omthakur.in/#website",
      "url": "https://omthakur.in",
      "name": "Om Thakur — Backend & Distributed Systems Portfolio",
      "description":
        "Personal engineering portfolio of Om Thakur: distributed systems, low-latency WebSocket pipelines, asynchronous message queues, and SoWeBuild digital engineering studio.",
      "publisher": { "@id": "https://omthakur.in/#person" },
      "inLanguage": "en-US",
    },
    {
      "@type": "Organization",
      "@id": "https://sowebuild.in/#organization",
      "name": "SoWeBuild",
      "url": "https://sowebuild.in",
      "founder": { "@id": "https://omthakur.in/#person" },
      "description":
        "Digital engineering studio founded by Om Thakur, shipping high-craft Next.js web platforms, custom software, and deterministic AI workflows.",
    },
    {
      "@type": "Person",
      "@id": "https://omthakur.in/#person",
      "name": "Om Thakur",
      "alternateName": "MonsterFlick",
      "url": "https://omthakur.in",
      "image": "https://omthakur.in/og-image.png",
      "jobTitle": "Software Engineer & Founder of SoWeBuild",
      "description":
        "Backend Engineer based in Mumbai, India and Founder of SoWeBuild. Focused on distributed database-backed systems, 15m-to-4s Flexbase message queues, ~700ms Python/CUDA WebSocket pipelines, and sub-10ms stateless Edge APIs.",
      "email": "omthakur2366@gmail.com",
      "telephone": "+91-7756898550",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN",
      },
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "Sonubhau Baswant College, University of Mumbai",
      },
      "worksFor": [
        { "@type": "Organization", "name": "Krishora Technologies" },
        { "@id": "https://sowebuild.in/#organization" },
        { "@type": "Organization", "name": "Cyber Intelligence and Research Lab (CIARL)" },
        { "@type": "Organization", "name": "Sumeru Technology Solutions Pvt. Ltd." },
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "name": "First Rank — B.Sc. in Information Technology (CGPA: 8.55/10)",
          "credentialCategory": "degree",
          "recognizedBy": {
            "@type": "EducationalOrganization",
            "name": "Sonubhau Baswant College, University of Mumbai",
          },
        },
        {
          "@type": "EducationalOccupationalCredential",
          "name": "Data Science Training Certification (ID: 263gl7b3rur)",
          "credentialCategory": "certificate",
          "url": "https://trainings.internshala.com/verify-certificate/?certificate_number=263gl7b3rur",
          "recognizedBy": { "@type": "Organization", "name": "Internshala" },
        },
      ],
      "sameAs": [
        "https://sowebuild.in",
        "https://sowebuild.in/founder",
        "https://github.com/MonsterFlick",
        "https://linkedin.com/in/omthakur2366",
        "https://twitter.com/omthakur2366",
        "https://www.instagram.com/omthakur.op",
        "https://blogs.omthakur.in",
      ],
      "knowsAbout": [
        "Backend Development",
        "Distributed Systems",
        "Scalable APIs",
        "Node.js",
        "TypeScript",
        "Python",
        "Deno",
        "PostgreSQL",
        "Supabase Row-Level Security",
        "Redis",
        "Qdrant Vector Database",
        "Retrieval-Augmented Generation (RAG)",
        "WebSockets",
        "CUDA Audio Streaming Pipelines",
        "Flexbase Message Queues",
        "Database Optimization & Outage RCA",
        "HMAC-SHA256 Authentication",
        "AES-256-GCM Encryption",
        "Kotlin Offline-First Android Architecture",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt Summary Context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full LLMs Technical Dossier" />
        <link rel="alternate" type="text/markdown" href="/okf/index.md" title="Open Knowledge Format (OKF) Bundle" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <link rel="ard" href="/.well-known/ard.json" />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            function initGTM() {
              if (window.__gtmLoaded) return;
              window.__gtmLoaded = true;
              var s = document.createElement('script');
              s.src = 'https://www.googletagmanager.com/gtag/js?id=G-XPGMFRY0D0';
              s.async = true;
              document.head.appendChild(s);
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XPGMFRY0D0');
            }
            if (typeof window !== 'undefined') {
              var events = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
              var listener = function() {
                initGTM();
                events.forEach(function(e) { window.removeEventListener(e, listener); });
              };
              events.forEach(function(e) { window.addEventListener(e, listener, { passive: true, once: true }); });
            }
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(rootJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#FAF8F5] text-[#140E24] font-sans antialiased selection:bg-[#7C3AED]/15 selection:text-[#140E24] min-h-screen relative"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#140E24] focus:text-[#FAF8F5] focus:font-mono focus:text-xs focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
