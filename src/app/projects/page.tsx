import Container from "@/components/ui/Container";
import Link from "next/link";
import CTASection from "@/components/sections/CTASection";
import PortfolioCatalog from "@/components/sections/PortfolioCatalog";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Completed and Ongoing Projects",
  "Explore completed projects, ongoing work and architectural illustrations from N&M Engineering Services in Rambukkana, Sri Lanka.",
  "/projects",
);

export default function Projects() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="portfolio-page" aria-label="Project portfolio">
        <Container>
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Projects</span>
          </nav>
          <h1>
            Our <em>projects.</em>
          </h1>
          <PortfolioCatalog />
        </Container>
      </section>
      <CTASection />
    </main>
  );
}
