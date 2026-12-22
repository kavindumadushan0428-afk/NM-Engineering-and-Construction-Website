import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Arrow from "@/components/ui/Arrow";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { services } from "@/lib/data";
import { company, siteUrl } from "@/lib/site";

export default function ServiceDetail({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const next = services[service.id % services.length];
  return (
    <main id="main-content" tabIndex={-1} className="service-detail">
      {siteUrl && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Service",
                  name: service.title,
                  description: service.shortDesc,
                  url: `${siteUrl}/services/${slug}`,
                  provider: {
                    "@id": siteUrl + "/#business",
                    "@type": "LocalBusiness",
                    name: company.name,
                    url: siteUrl,
                  },
                  areaServed: {
                    "@type": "Place",
                    name: "Kegalle and nearby areas",
                  },
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Home",
                      item: siteUrl,
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Services",
                      item: siteUrl + "/services",
                    },
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: service.title,
                      item: `${siteUrl}/services/${slug}`,
                    },
                  ],
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <PageHero
        eyebrow={service.title}
        title={service.title}
        description={service.shortDesc}
        image={service.image}
      />
      <section className="section">
        <Container>
          <div className="service-editorial">
            <Reveal>
              <div className="flex items-center gap-3 mb-3">
                <div className="service-icon-wrap">
                  <ServiceIcon slug={slug} size={22} />
                </div>
                <p className="eyebrow mb-0">The approach</p>
              </div>
              <h2 className="section-heading">What to expect.</h2>
            </Reveal>
            <Reveal>
              <p className="service-introduction">{service.introduction}</p>
              <p className="body-copy mt-4">{service.fullDesc}</p>
              <div className="scope-list">
                {service.features.map((feature, i) => (
                  <div key={feature}>
                    <span>0{i + 1}</span>
                    <h3>{feature}</h3>
                  </div>
                ))}
              </div>
              <p className="body-copy mt-4">
                Based in Rambukkana, we offer site consultations in Kegalle and
                nearby areas. Share your site location when you request a visit.
              </p>
              <div className="mt-8">
                <Link
                  href={`/book-consultation?service=${service.slug}`}
                  className="button primary"
                >
                  Request a consultation <Arrow size={14} />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="next-service">
        <Container>
          <Link href={"/services/" + next.slug}>
            <span className="eyebrow">Explore next</span>
            <span className="next-service-title">
              {next.title}
              <Arrow size={14} />
            </span>
          </Link>
        </Container>
      </section>
    </main>
  );
}
