
import Link from "next/link";

const sitemapSections = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Our Services", href: "/services" },
    ],
  },
  {
    title: "Other Pages",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

export default function HtmlSitemapPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
        HTML Sitemap
      </h1>

      <p className="mb-8 text-gray-600">
        Browse the links below to navigate our website.
      </p>

      <div className="space-y-8">
        {sitemapSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-xl font-semibold">
              {section.title}
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
