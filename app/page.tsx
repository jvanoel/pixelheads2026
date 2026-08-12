import type { Metadata } from "next";
import { LayoutGrid, MessageCircle } from "lucide-react";
import { ArrowIcon } from "@/components/arrow-icon";
import { BrandLogo } from "@/components/brand-logo";
import { InquiryForm } from "@/components/inquiry-form";
import { ProjectCard, type Project } from "@/components/project-card";

export const metadata: Metadata = {
  title: "Pixelheads - Independent digital product studio",
  description:
    "Pixelheads is an independent product studio in Cuijk, Netherlands: six focused SaaS products, each designed, built and run in-house.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pixelheads - Digital products that make the complicated feel simple",
    description:
      "Independent product studio in the Netherlands. Explore five public products, or bring the next one to us.",
    url: "https://pixelheads.com",
    siteName: "Pixelheads",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixelheads - Independent digital product studio",
    description: "Independent Dutch product studio. Explore the products, or bring us the next one.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const projects: Project[] = [
  {
    name: "Timegeist",
    category: "Time & invoicing",
    status: "Newly live",
    statusTone: "new",
    description:
      "For freelancers and consultancies who bill by the hour. Timegeist rebuilds your day from calendars, messages and notes, and turns what you confirm into reports and invoices, so billable time stops slipping away.",
    href: "https://timegeist.ai",
    cta: "Visit Timegeist",
    type: "timegeist",
    size: "large",
  },
  {
    name: "FlyingToast",
    category: "Social publishing",
    status: "Live",
    statusTone: "live",
    description:
      "For teams without a full-time social manager. FlyingToast learns your brand voice, drafts and schedules on-brand posts, and holds everything until someone approves it.",
    href: "https://flyingtoast.ai",
    cta: "Visit FlyingToast",
    type: "flyingtoast",
    size: "small",
  },
  {
    name: "TallySpark",
    category: "Business admin",
    status: "Live",
    statusTone: "live",
    description:
      "For freelancers and small teams tired of chasing admin. TallySpark keeps invoices, quotes, expenses and client records in one place, with AI reading receipts so paperwork stops eating your week.",
    href: "https://tallyspark.com",
    cta: "Visit TallySpark",
    type: "tallyspark",
    size: "small",
  },
  {
    name: "Clocky",
    category: "Discord time tracking",
    status: "Live",
    statusTone: "live",
    description:
      "For Discord-based teams and communities running shifts or billable work. Clocky turns a pinned panel into a full attendance system: check in, take a break, check out, with reports that make sense.",
    href: "https://www.clockybot.com",
    cta: "Visit Clocky",
    type: "clocky",
    size: "large",
  },
  {
    name: "Guardy",
    category: "Community moderation",
    status: "In development",
    statusTone: "soon",
    description:
      "For Discord community owners done moderating by hand. Guardy handles the routine cases automatically, so the humans are left with the judgment calls only people should make.",
    cta: "Coming soon",
    type: "guardy",
    size: "large",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://pixelheads.com/#organization",
  name: "Pixelheads",
  legalName: "Pixelheads B.V.",
  url: "https://pixelheads.com",
  email: "enquiries@pixelheads.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cuijk",
    addressCountry: "NL",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "enquiries@pixelheads.com",
    contactType: "sales",
  },
  sameAs: [
    "https://timegeist.ai",
    "https://flyingtoast.ai",
    "https://tallyspark.com",
    "https://www.clockybot.com",
  ],
};

const productListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "SoftwareApplication",
        name: "Timegeist",
        url: "https://timegeist.ai",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "AI-assisted time reconstruction and invoicing for freelancers and consultancies.",
        publisher: { "@id": "https://pixelheads.com/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "SoftwareApplication",
        name: "FlyingToast",
        url: "https://flyingtoast.ai",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "On-brand social publishing on autopilot, with brand memory, approvals and guardrails.",
        publisher: { "@id": "https://pixelheads.com/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "SoftwareApplication",
        name: "TallySpark",
        url: "https://tallyspark.com",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Invoicing, expenses, quotes and client management for freelancers and small businesses.",
        publisher: { "@id": "https://pixelheads.com/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "SoftwareApplication",
        name: "Clocky",
        url: "https://www.clockybot.com",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Discord time tracking with attendance, projects and clear reports.",
        publisher: { "@id": "https://pixelheads.com/#organization" },
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      <header className="site-header page-shell">
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="#studio">Studio</a>
        </nav>
        <a className="header-logo" href="#top" aria-label="Pixelheads home">
          <BrandLogo />
        </a>
        <a className="nav-contact" href="#contact">Start a conversation</a>
      </header>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a className="mobile-nav__link" href="#products">Projects</a>
        <a className="mobile-nav__link" href="#studio">Studio</a>
        <a className="mobile-nav__contact" href="#contact">Start a conversation</a>
      </nav>

      <section className="hero page-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Independent digital product studio</p>
          <h1>Digital products that make the complicated feel simple.</h1>
          <p className="hero-intro">
            Pixelheads builds digital products that make work and business simpler.
          </p>
          <div className="hero-actions">
            <a className="button button--light hero-action hero-action--products" href="#products">
              Explore the products <LayoutGrid aria-hidden="true" />
            </a>
            <a className="text-link hero-action hero-action--conversation" href="#contact">
              Start a conversation <MessageCircle aria-hidden="true" />
            </a>
          </div>
        </div>
        <a
          className="hero-release"
          href="https://timegeist.ai"
          target="_blank"
          rel="noreferrer"
          aria-label="Just shipped: Timegeist is live, visit Timegeist"
        >
          <span className="release-pulse" />
          <span>Just shipped</span>
          <strong>Timegeist is live</strong>
          <span className="hero-release__arrow"><ArrowIcon /></span>
        </a>
      </section>

      <section className="products-section page-shell" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> From Pixelheads</p>
            <h2>Products, live<br />and in progress.</h2>
          </div>
          <p>Five in the open, one under wraps. Different audiences, same approach: remove friction, keep the interface clear, and make the software earn its place.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard project={project} index={index} key={project.name} />)}
          <div className="project-note">
            <span>One studio, six products</span>
            <div className="note-redacted" aria-hidden="true" />
            <p>Five in the open. One under wraps.</p>
          </div>
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-dots" aria-hidden="true" />
        <div className="studio-inner page-shell">
          <p className="eyebrow"><span /> The studio</p>
          <div className="studio-copy">
            <h2>An independent studio, built end to end.</h2>
            <div>
              <p className="studio-lead">
                Pixelheads is an independent digital product studio in the Netherlands. Six products, each one designed, built and operated in-house.
              </p>
              <p>
                Positioning, interface, code and infrastructure, plus everything it takes to keep a product running well after it ships. The standard stays the same across every product: does it solve a real problem, and does it feel good to use?
              </p>
            </div>
          </div>
          <div className="capabilities" aria-label="Capabilities">
            <span>Product strategy</span>
            <span>UX & interface design</span>
            <span>Full-stack development</span>
            <span>Applied AI</span>
            <span>Product operations</span>
            <span>Client projects</span>
          </div>
        </div>
      </section>

      <section className="contact-section page-shell" id="contact">
        <div className="contact-copy">
          <p className="eyebrow"><span /> Open for selected projects</p>
          <h2>Have something<br />worth making?</h2>
          <p>
            If you’re building a product, untangling a workflow, or looking for a technical partner who can take an idea all the way to production, tell us what you have in mind. We read every note and usually reply within two business days.
          </p>
          <a className="contact-email" href="mailto:enquiries@pixelheads.com">enquiries@pixelheads.com <ArrowIcon /></a>
        </div>
        <InquiryForm />
      </section>

      <footer className="site-footer page-shell">
        <a href="#top" aria-label="Back to top"><BrandLogo compact /></a>
        <p>Pixelheads B.V. · Cuijk, the Netherlands</p>
        <p>© {new Date().getFullYear()} Pixelheads</p>
      </footer>
    </main>
  );
}
