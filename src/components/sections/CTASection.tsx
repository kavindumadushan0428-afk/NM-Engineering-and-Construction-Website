import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Arrow from "@/components/ui/Arrow";
import StartProject from "@/components/ui/StartProject";

export default function CTASection() {
  return (
    <section className="cta-section">
      <Container>
        <Reveal className="cta-panel">
          <div>
            <p className="eyebrow">Consultations</p>
            <h2 className="section-heading">What are you planning?</h2>
            <p className="body-copy">
              Share your site location and the work you have in mind. We’ll help
              you choose the drawings and estimates you need.
            </p>
          </div>
          <div className="cta-actions">
            <StartProject />
            <Link href="/contact" className="text-link">
              Contact N&amp;M <Arrow size={16} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
