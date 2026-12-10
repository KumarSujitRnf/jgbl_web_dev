import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation Services for Business | JaxonGlobal",
  description:
    "AI automation services that run intake, operations and fulfillment for you. JaxonGlobal builds AI agents, custom software and growth systems. Get in touch.",
  openGraph: {
    title: "AI Automation Services for Business | JaxonGlobal",
    description:
      "AI automation services that run intake, operations and fulfillment for you. JaxonGlobal builds AI agents, custom software and growth systems. Get in touch.",
    url: "https://www.jaxonglobal.com/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Services for Business | JaxonGlobal",
    description:
      "AI automation services that run intake, operations and fulfillment for you. JaxonGlobal builds AI agents, custom software and growth systems. Get in touch.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
