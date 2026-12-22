import PageHero from "@/components/ui/PageHero";
import ServicesPreview from "@/components/sections/ServicesPreview";
import CTASection from "@/components/sections/CTASection";
import Container from "@/components/ui/Container";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Construction Planning & Engineering in Kegalle",
  "Explore architectural design, structural drawings, quantity surveying, consultancy, landscaping and interiors in Kegalle, Sri Lanka.",
  "/services",
);
export default function Services() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        eyebrow="Our services"
        title="Engineering services."
        description="Plan your build with site advice, structural details and a bill of quantities based on your drawings."
        image="/Image/Services/D&B.webp"
      />
      <ServicesPreview />
      <section className="section dark-section">
        <Container>
          <div className="studio-grid">
            <div>
              <p className="eyebrow">Where we work</p>
              <h2 className="section-heading">Planning a build in Kegalle?</h2>
            </div>
            <div className="body-copy">
              <p>
                Our team visits sites in Kegalle and nearby areas from our
                office on Kegalle Road, Rambukkana. Share the site location,
                survey plan and photographs so we can prepare for your visit.
              </p>
              <p className="mt-5">
                Online planning, BOQ discussions and design consultations are
                available island-wide. Tell us about your site and we’ll help
                identify the right level of support.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CTASection />
    </main>
  );
}
