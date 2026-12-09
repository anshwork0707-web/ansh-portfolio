import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { siteUrl } from "@/content/site";
import styles from "./services.module.css";

const title = "Freelance Website Developer for Small Businesses";
const description = "Hire Ansh Goyal for business websites, landing pages, product catalogues, and custom web applications. Based in Rajasthan and available for remote projects.";
const url = new URL("/services", siteUrl).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: profile.name },
  twitter: { card: "summary", title, description },
};

const services = [
  { name: "Business websites", description: "A responsive website that explains your services, shows your work, and gives customers a clear way to enquire." },
  { name: "Landing pages", description: "A focused page for a product, campaign, or service, with a clear call to action and a layout that works on phones." },
  { name: "Product catalogues", description: "Organized product pages with photos and specifications, plus email or WhatsApp enquiry links where appropriate." },
  { name: "Custom web applications", description: "Dashboards, forms, and internal tools built around your workflow, with API or database integration when needed." },
];

const questions = [
  { question: "How much does a small business website cost?", answer: "I provide a fixed quote once we agree on the page count, content, features, and delivery. Share what you need and any reference sites so I can price the actual scope." },
  { question: "How long does it take to build a website?", answer: "I confirm the schedule after reviewing the scope and the availability of your copy, images, and branding. A single landing page typically needs less time than a catalogue or a custom application." },
  { question: "Can you help launch the website?", answer: "Yes. We can include deployment and custom domain setup in the scope. I can also explain how to update the site after handover." },
  { question: "Do you work with clients outside Rajasthan?", answer: "Yes. I’m based in Alwar, Rajasthan, and available for remote website projects." },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: title,
  serviceType: "Website development",
  description,
  url,
  provider: { "@type": "Person", name: profile.name, url: siteUrl.href },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web development services",
    itemListElement: services.map(({ name, description }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description },
    })),
  },
};

export default function ServicesPage() {
  return (
    <div className={`shell ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className={styles.intro} aria-labelledby="services-title">
        <h1 id="services-title">Freelance website developer for small businesses</h1>
        <p>I’m Ansh Goyal. I build websites that help customers understand what you offer and get in touch. I’m based in Alwar, Rajasthan, and work remotely.</p>
        <a className="button button-primary" href={`mailto:${profile.email}?subject=Website%20project%20enquiry`}>Request a website quote</a>
      </section>
      <section aria-labelledby="offerings-title">
        <h2 id="offerings-title">What I can build</h2>
        <ul className={styles.grid}>
          {services.map(({ name, description }) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}
        </ul>
        <Link className="text-link" href="/projects">See my project work ↗</Link>
      </section>
      <section aria-labelledby="website-questions">
        <h2 id="website-questions">Common questions</h2>
        <dl className={styles.questions}>
          {questions.map(({ question, answer }) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
