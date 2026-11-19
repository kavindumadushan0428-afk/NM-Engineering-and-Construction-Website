import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import PortfolioCatalog from "@/components/sections/PortfolioCatalog";
import ProjectsScrollytelling from "@/components/motion/ProjectsScrollytelling";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Our projects",
  "Explore residential design and construction projects from N&M Engineering in Rambukkana, Kegalle and beyond.",
  "/projects",
);

export default function Projects() {
  return (
    <main id="main-content" tabIndex={-1}>
      <ProjectsScrollytelling />
      <PageHero
        eyebrow="Our projects"
        title="Spaces for living."
        description="Homes designed around real lives, local surroundings and the possibilities of each site."
        image="/Image/Projects/project-2.webp"
      />
      <section className="section">
        <Container>
          <div className="section-top">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 className="section-heading">Selected work.</h2>
            </div>
            <p className="body-copy">
              Explore our residential design, renovation and construction work across
              Kegalle and nearby areas. Filter by category or project status, or get
              in touch for project-specific discussions.
            </p>
          </div>
          <PortfolioCatalog />
        </Container>
      </section>
      <CTASection />
    </main>
  );
}
