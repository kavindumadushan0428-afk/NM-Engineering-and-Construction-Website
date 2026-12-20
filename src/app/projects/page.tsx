import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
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
      <PageHero
        eyebrow="Projects"
        title="Our projects."
        description="Explore completed work and follow construction progress on site."
        image="/Image/Projects/project-2.webp"
      />
      <section className="section" aria-label="Project portfolio">
        <Container>
          <PortfolioCatalog />
        </Container>
      </section>
      <CTASection />
    </main>
  );
}
