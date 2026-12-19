import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import InquiryForm from "@/components/InquiryForm";
import Arrow from "@/components/ui/Arrow";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "VR Experience — Coming Soon",
  "N&M Engineering's immersive virtual reality home-planning experience is coming soon. Register your interest to be notified when it launches.",
  "/vr-experience",
);

const highlights = [
  {
    number: "01",
    title: "True-to-Scale Walkthroughs",
    description:
      "Move through rooms, verandas and corridors at real human scale before a single foundation is poured.",
  },
  {
    number: "02",
    title: "Materials & Natural Light",
    description:
      "Compare finishes, timber, stone and tropical daylighting across different times of day.",
  },
  {
    number: "03",
    title: "Confident Planning",
    description:
      "Review layouts with family and refine spatial details early—avoiding costly on-site changes.",
  },
];

export default function Experience() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="vr-coming-hero">
        <Container>
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="current">VR Experience</span>
          </nav>

          <div className="vr-coming-grid">
            <div className="vr-coming-copy">
              <div className="vr-coming-pill">
                <span className="red-dot" aria-hidden="true" />
                <span>Coming Soon</span>
              </div>

              <h1>
                Step inside your home.
                <br />
                <span className="soft">Before you build it.</span>
              </h1>

              <p className="hero-description">
                We’re crafting an immersive virtual reality home-planning
                experience for N&amp;M clients. Walk through your future spaces,
                review proportions and explore finishes—launching soon.
              </p>

              <div className="hero-actions">
                <Link href="#vr-inquiry" className="button primary">
                  Notify me when ready
                </Link>
                <Link href="/services/3d-visualization" className="button outline">
                  Explore 3D Visualization <Arrow size={14} />
                </Link>
              </div>
            </div>

            <div className="vr-coming-visual">
              <Image
                src="/Image/VR-Ecperience/vr-teaser.webp"
                alt="Preview of N&M Engineering's upcoming VR home walkthrough experience"
                fill
                sizes="(max-width: 767px) 100vw, 48vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
              <div className="vr-visual-badge">
                <span className="eyebrow mb-0">In Development</span>
                <strong>Immersive VR Walkthroughs</strong>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section principles-section">
        <Container>
          <p className="eyebrow">What’s coming</p>
          <h2 className="section-heading">Designed for clarity.</h2>
          <div className="values-grid">
            {highlights.map((item) => (
              <div className="value-card" key={item.number}>
                <span className="section-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" id="vr-inquiry">
        <Container>
          <div className="contact-grid">
            <div>
              <p className="eyebrow">Early Access</p>
              <h2 className="section-heading">
                Be the first
                <br />
                to step inside.
              </h2>
              <p className="body-copy mt-5">
                Our VR walkthrough platform is currently in development. Leave
                your details and we’ll let you know as soon as previews open for
                new and upcoming projects.
              </p>
              <div className="faq-list">
                <details>
                  <summary>When will the VR experience launch?</summary>
                  <p>
                    The immersive VR platform is actively in development.
                    Register your interest here and our team will reach out when
                    early preview sessions become available.
                  </p>
                </details>
                <details>
                  <summary>Will I need my own VR headset?</summary>
                  <p>
                    No. We plan to offer guided VR sessions alongside accessible
                    browser previews so you can explore your design with ease.
                  </p>
                </details>
                <details>
                  <summary>Can I get 3D visuals for my project today?</summary>
                  <p>
                    Yes. Our 3D Visualization service is available now for
                    photorealistic exterior and interior renders of your home.
                  </p>
                </details>
              </div>
            </div>
            <InquiryForm
              kind="vr"
              emailEnabled={Boolean(
                process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL,
              )}
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
