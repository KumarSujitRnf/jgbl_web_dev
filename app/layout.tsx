import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";
import { LayoutWrapper } from "@/components/layout-wrapper";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AI-Driven Business Solutions for Small Business | JaxonGlobal",
  description:
    "Looking for an AI implementation partner? JaxonGlobal builds AI solutions for small business: automation, AI agents and custom software. Book a consultation.",
  keywords:
    "AI solutions, digital marketing, web design, business consulting, branding, SEO, social media marketing, JaxonGlobal",
  authors: [{ name: "JaxonGlobal" }],
  openGraph: {
    title: "JaxonGlobal - AI-Driven Business Solutions",
    description:
      "Building More Than Brands. Professional AI-driven business solutions and digital marketing services since 2010.",
    images: ["/logo.webp"],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@",
    title: "JaxonGlobal - AI-Driven Business Solutions",
    description:
      "Building More Than Brands. Professional AI-driven business solutions and digital marketing services since 2010.",
    images: ["/logo.webp"],
  },

  icons: {
    icon: "/logo.webp",
    shortcut: "/logo.webp",
  },

  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),

  other: {
    "p:domain_verify": "2abae7e133630823a972560cdd165d5e",
    "google-site-verification": "zk6ZK9Iq1YPXUhiXHYjBNScW4RC9SBJOoYoGOMBk2CQ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://www.jaxonglobal.com/" />

        <script
          id="mapzonez-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "JaxonGlobal Media LLC",
                description:
                  "AI-driven business solutions and digital marketing firm specializing in autonomous AI systems, lead generation, and local SEO optimization.",
                url: "https://jaxonglobal.com",
                telephone: "",
                email: "christian@jaxonglobal.com",
                image: "https://jaxonglobal.com/og-image.png",
                logo: "https://jaxonglobal.com/logo.webp",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "2900 NE 7th Ave",
                  addressLocality: "Miami",
                  addressRegion: "FL",
                  postalCode: "33137",
                  addressCountry: "US",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 25.812,
                  longitude: -80.1918,
                },
                areaServed: [
                  { "@type": "City", name: "Miami" },
                  { "@type": "State", name: "Florida" },
                  { "@type": "Country", name: "United States" },
                ],
                foundingDate: "2010",
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "JaxonGlobal Services",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "AI-Powered Lead Generation",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Local SEO & AI Visibility Optimization",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Digital Marketing & Branding",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Web Application Development",
                      },
                    },
                  ],
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "JaxonGlobal Media LLC",
                url: "https://jaxonglobal.com",
                logo: "https://jaxonglobal.com/logo.webp",
                foundingDate: "2010",
                founder: { "@type": "Person", name: "Christian" },
                sameAs: [],
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What services does JaxonGlobal Media LLC offer?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "JaxonGlobal provides AI-powered lead generation, local SEO and AI visibility optimization (MapZonez), digital marketing and branding, web application development, and automated content production systems.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Where is JaxonGlobal located?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "JaxonGlobal Media LLC is located at 2900 NE 7th Ave, Miami, FL 33137 in the Wynwood/Edgewater district. We serve clients nationwide.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is MapZonez SEO?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "MapZonez is an AI-powered local SEO platform that scans your Google Maps visibility across a 5x5 coordinate grid, identifies ranking gaps, and generates optimized schema markup, GBP posts, and AI discovery files to improve your local search presence.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
      </head>

      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <LayoutWrapper>{children}</LayoutWrapper>
        </Providers>

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-9WDZB6KM2R" />

        {/* SuperBuzz SDK Integration */}
        <Script
          src="https://app.superbuzz.io/SuperBuzzSDK.lib.js"
          strategy="lazyOnload"
        />

        <Script src="/SuperBuzzSDKWorker.js" strategy="lazyOnload" />

        <Script id="superbuzz-init" strategy="lazyOnload">
          {`
            (function initSuperBuzz() {
              try {
                if (window.SuperBuzzSDK && typeof window.SuperBuzzSDK.init === 'function') {
                  window.SuperBuzzSDK.init({
                    app_id: '50900688eb4f65ec8629f57116964aaa'
                  });
                } else {
                  setTimeout(initSuperBuzz, 200);
                }
              } catch (e) {
                // Silently handle SuperBuzz initialization errors
                console.log('SuperBuzz SDK initialization deferred');
              }
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
