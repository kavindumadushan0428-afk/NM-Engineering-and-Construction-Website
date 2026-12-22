import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuDraftingCompass,
  LuArrowRight,
  LuPhone,
  LuHardHat,
  LuLayers,
  LuCalculator,
  LuMessageSquareText,
  LuClipboardList,
  LuFileCheck2,
} from "react-icons/lu";
import {
  Credentials,
  SiteProgress,
  People,
} from "@/components/sections/Studio";
import { studio } from "@/lib/studio";
import StartProject from "@/components/ui/StartProject";
import InquiryForm from "@/components/InquiryForm";
import Elevation from "@/components/sections/Elevation";
import HeroViews from "@/components/sections/HeroViews";
import ServiceDeck from "@/components/sections/ServiceDeck";
import PortfolioCatalog from "@/components/sections/PortfolioCatalog";
import { company, pageMetadata, description } from "@/lib/site";
import { values, processSteps } from "@/lib/data";
import s from "./home.module.css";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "House Plans & Construction Consultancy in Kegalle",
  description,
  "/",
);
const scope = [
  { slug: "structural-drawings", label: "Structural drawings", icon: LuLayers },
  { slug: "quantity-surveying", label: "Cost estimates", icon: LuCalculator },
  {
    slug: "engineering-consultancy",
    label: "Site consultations",
    icon: LuHardHat,
  },
];
const processIcons = [
  LuMessageSquareText,
  LuClipboardList,
  LuDraftingCompass,
  LuFileCheck2,
];
const questions = [
  [
    "Where do you work?",
    "Our office is in Rambukkana. We visit sites in Kegalle and nearby areas, and offer online design and quantity surveying consultations across Sri Lanka.",
  ],
  [
    "What should I bring to a consultation?",
    "Your site location, a rough budget and a list of rooms are enough for a first discussion. Bring a survey plan or photographs if you have them.",
  ],
  [
    "Can I request just a bill of quantities?",
    "Yes. Send us a brief description of your project and tell us which drawings are available. We’ll explain what else we need to measure the work.",
  ],
  [
    "Can you compare builders’ quotes for my house?",
    "Yes. Send the same drawings and finishes to each builder, then share their quotes with us. We can compare quantities and flag differences in what each price includes.",
  ],
  [
    "How do I get a quote?",
    "Tell us where the site is and what you need help with. We’ll discuss the drawings, site visits and deliverables before quoting a fee.",
  ],
];
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={s.home}>
      <section className={s.hero} data-architecture-hero="">
        <div className={s.panel}>
          <HeroViews />
          <div data-hero-copy="">
            <div className={s.location}>
              N&M Engineering Services · Kegalle, Sri Lanka
            </div>
            <h1>
              <span>
                <span>Designed</span> <span>with</span> <span>purpose.</span>
              </span>{" "}
              <em>
                <span>Engineered</span> <span>with</span>{" "}
                <span>precision.</span>
              </em>
            </h1>
            <p>
              House plans, structural drawings and cost estimates from our team
              in Rambukkana.
            </p>
            <div className={s.heroActions}>
              <StartProject />
              <a href="#projects">
                Explore our work <LuArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <nav className={s.scope} aria-label="Construction services">
        <div className="site-width">
          {scope.map(({ slug, label, icon: Icon }) => (
            <Link key={slug} href={"/services/" + slug} data-scroll-reveal="">
              <Icon aria-hidden="true" strokeWidth={1.6} />
              <span>{label}</span>
              <LuArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
      <Credentials />
      <section className={s.block} id="services">
        <div className={s.intro} data-scroll-reveal="">
          <h2>
            Our <em>services.</em>
          </h2>
          <p>
            From a single floor plan to a complete set of construction drawings.
          </p>
        </div>
        <ServiceDeck />
      </section>
      <section className={s.projects} id="projects">
        <div className={s.block}>
          <div data-scroll-reveal="">
            <h2>
              Featured <em>projects.</em>
            </h2>
            <p>Explore homes, extensions and outdoor spaces.</p>
          </div>
          <PortfolioCatalog preview />
          <Link data-scroll-reveal="" href="/projects">
            View all projects <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section
        id="process"
        aria-labelledby="process-heading"
        className={s.process}
      >
        <div className={s.block}>
          <div data-scroll-reveal="">
            <h2 id="process-heading">
              Our <em>process.</em>
            </h2>
            <p>From your site brief to drawings your builder can use.</p>
          </div>
          <Elevation />
          <ol className={s.steps}>
            {processSteps.map((step, index) => {
              const Icon = processIcons[index];
              return (
                <li
                  key={step.number}
                  data-scroll-reveal=""
                  data-reveal-delay={index * 0.075}
                >
                  <div className={s.symbol} aria-hidden="true">
                    <Icon size={32} strokeWidth={1.65} />
                    <span>{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <SiteProgress />
      <section className={s.studio} id="about">
        <div className={s.block}>
          <div className={s.why} data-scroll-reveal="">
            <Image
              src="/Image/Services/Renovation.webp"
              alt="Renovation work beneath a timber balcony and tiled roof"
              width={900}
              height={650}
              sizes="(max-width:800px) 92vw, 490px"
            />
            <div data-sequence="">
              <p className={s.label}>N&M Engineering Services</p>
              <h2>Planning a build in Kegalle?</h2>
              {values.map((v) => (
                <div key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.description}</p>
                </div>
              ))}
              <Link href="/about">
                About N&M <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <People />
      <section id="questions" className={s.faq}>
        <div className={s.block}>
          <div data-scroll-reveal="">
            <p className={s.label}>Before you build</p>
            <h2>Common questions.</h2>
            <a href="#inquiry">
              Ask a question <LuArrowRight aria-hidden="true" />
            </a>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details data-scroll-reveal="" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="inquiry" className={s.block}>
        <p className={s.label}>Contact N&M</p>
        <div className={s.contact}>
          <InquiryForm
            heading="Tell us about your project."
            emailEnabled={Boolean(
              process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL,
            )}
          />
          <aside data-scroll-reveal="">
            <Image
              src="/Image/Services/Plan.webp"
              width={960}
              height={720}
              sizes="(max-width: 800px) 94vw, 480px"
              alt="Floor plans and sketchbook on the drafting table"
            />
            <h3>Prefer to talk?</h3>
            {studio.hours && <p>{studio.hours}</p>}
            <a href={company.phoneHref}>
              <LuPhone aria-hidden="true" />
              {company.phone}
            </a>
            <a href={company.whatsapp}>
              WhatsApp <LuArrowUpRight aria-hidden="true" />
            </a>
            <p>
              <a href={company.map}>{company.address}</a>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
