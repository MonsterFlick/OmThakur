import { HomeClientShell } from "@/components/home/HomeClientShell";
import { ENGINEERING_FAQS } from "@/data/portfolio-data";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://omthakur.in/#profilepage",
      "url": "https://omthakur.in",
      "name": "Om Thakur — Backend & Distributed Systems Engineer | Founder @ SoWeBuild",
      "datePublished": "2025-01-01T00:00:00+05:30",
      "dateModified": "2026-12-08T10:00:00+05:30",
      "isPartOf": { "@id": "https://omthakur.in/#website" },
      "mainEntity": { "@id": "https://omthakur.in/#person" },
      "breadcrumb": { "@id": "https://omthakur.in/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://omthakur.in/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://omthakur.in",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://omthakur.in/#projects",
      "name": "Featured Production Engineering Projects by Om Thakur",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Digital Commerce & Entitlement Platform",
            "url": "https://store.sowebuild.in",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "author": { "@id": "https://omthakur.in/#person" },
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
            "description":
              "Digital commerce platform with dual payment verification (synchronous API + timing-safe HMAC-SHA256 webhook) and AES-256-GCM encrypted asset access control at rest.",
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "SoftwareSourceCode",
            "name": "devpic — Stateless Mathematical SVG API",
            "codeRepository": "https://github.com/MonsterFlick/devpic",
            "programmingLanguage": "TypeScript",
            "runtimePlatform": "Next.js Edge Runtime",
            "author": { "@id": "https://omthakur.in/#person" },
            "description":
              "Open-source, sub-10ms stateless REST API generating deterministic vector geometry and UI meshes on Next.js Edge Runtime with zero database dependencies.",
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "SoftwareSourceCode",
            "name": "Agni — Local AI Automation Agent",
            "codeRepository": "https://github.com/MonsterFlick/Agni",
            "programmingLanguage": "Python",
            "runtimePlatform": "Windows / Ollama",
            "author": { "@id": "https://omthakur.in/#person" },
            "description":
              "Offline Windows AI automation agent powered by local Ollama models with regex command blacklisting, destructive operation safeguards, and an automated error-driven repair loop.",
          },
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Fin Read — Offline-First Expense Tracker",
            "url": "https://github.com/MonsterFlick/Fin-Read",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "Android",
            "author": { "@id": "https://omthakur.in/#person" },
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
            "description":
              "Offline-first Android finance application built in Kotlin with Room Database local persistence, automated SMS transaction extraction, Material 3 UI, and idempotent Supabase cloud synchronization.",
          },
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "SoftwareApplication",
            "name": "GitFool — Edge-Runtime Markdown Publication Engine",
            "url": "https://blogs.omthakur.in",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Web",
            "author": { "@id": "https://omthakur.in/#person" },
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
            "description":
              "High-performance edge-rendered publication platform compiling markdown directly from GitHub repositories via webhooks with sub-30ms TTFB and 100/100 Lighthouse scores.",
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://omthakur.in/#faq",
      "mainEntity": ENGINEERING_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomeClientShell />
    </>
  );
}
