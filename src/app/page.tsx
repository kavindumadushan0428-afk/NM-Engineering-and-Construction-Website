import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  LuHouse,
  LuLayers,
  LuCalculator,
  LuArmchair,
  LuArrowUpRight,
  LuPhone,
  LuArrowRight,
} from "react-icons/lu";
import InquiryForm from "@/components/InquiryForm";
import BuildStory from "@/components/three/BuildStory";
import EngineeringMotion from "@/components/motion/EngineeringMotion";
import PortfolioCatalog from "@/components/sections/PortfolioCatalog";
import Reveal from "@/components/ui/Reveal";
import { company, pageMetadata, description } from "@/lib/site";
import { services, values, processSteps } from "@/lib/data";
import s from "./home.module.css";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Architectural Design & Engineering in Rambukkana",
  description,
  "/",
);
const expertise = [
  { Icon: LuHouse, label: "Design", slug: "architectural-design" },
  { Icon: LuLayers, label: "Structures", slug: "structural-drawings" },
  { Icon: LuCalculator, label: "Costs", slug: "quantity-surveying" },
  { Icon: LuArmchair, label: "Interiors", slug: "interior-design" },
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
    "How do I get a quote?",
    "Tell us where the site is and what you need help with. We’ll discuss the drawings, site visits and deliverables before quoting a fee.",
  ],
];
export default function Home() {
  const mobileHero = getImageProps({
    src: "/Image/Projects/project-3.webp",
    alt: "",
    fill: true,
    sizes: "100vw",
  }).props;
  const desktopHero = getImageProps({
    src: "/Image/Concepts/villa.webp",
    alt: "",
    fill: true,
    sizes: "100vw",
  }).props;
  return (
    <main id="main-content" tabIndex={-1} className={s.home}>
      {/* React hoists links with an href into the head. Each viewport fetches one crop. */}
      <link
        rel="preload"
        as="image"
        href={mobileHero.src}
        fetchPriority="high"
        imageSrcSet={mobileHero.srcSet}
        imageSizes="100vw"
        media="(max-width:640px)"
      />
      <link
        rel="preload"
        as="image"
        href={desktopHero.src}
        fetchPriority="high"
        imageSrcSet={desktopHero.srcSet}
        imageSizes="100vw"
        media="(min-width:641px)"
      />
      <section className={s.hero} data-architecture-hero="">
        <picture className={s.panorama}>
          <source
            media="(max-width:640px)"
            sizes="100vw"
            srcSet={mobileHero.srcSet}
          />
          <Image
            src="/Image/Concepts/villa.webp"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            alt="Illustration of a tropical villa with deep eaves and timber screens facing a garden"
          />
        </picture>
        <div className="site-width">
          <p className={s.location}>Rambukkana · Sri Lanka</p>
          <h1>
            <span>Architectural design</span> <em>and engineering.</em>
          </h1>
          <p>Plans, structural drawings and cost estimates for your project.</p>
          <div className={s.actions}>
            <a className="button primary" href="#inquiry">
              Discuss your project <LuArrowUpRight aria-hidden="true" />
            </a>
            <a className={s.call} href={company.phoneHref}>
              <LuPhone aria-hidden="true" /> {company.phone}
            </a>
          </div>
        </div>
      </section>
      <nav className={s.band} aria-label="Engineering expertise">
        <div className="site-width">
          {expertise.map(({ Icon, label, slug }) => (
            <Link prefetch={false} key={slug} href={"/services/" + slug}>
              <Icon aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <section className={s.block} id="services">
        <EngineeringMotion />
        <p className={s.label}>What we do</p>
        <h2>Our engineering services.</h2>
        <div className={s.grid}>
          {services.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 3) * 0.075}>
              <Link
                prefetch={false}
                className={s.card}
                data-tilt=""
                href={"/services/" + item.slug}
              >
                <div data-service-image="" className={s.image}>
                  <Image
                    src={item.image}
                    fetchPriority="low"
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 950px) 45vw, 326px"
                    alt={item.alt}
                  />
                </div>
                <h3>
                  {item.title}
                  <LuArrowUpRight aria-hidden="true" />
                </h3>
                <p>{item.shortDesc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <BuildStory />
      <section className={s.block} id="capabilities">
        <div className={s.split}>
          <div>
            <p className={s.label}>Engineering capabilities</p>
            <h2>From brief to final plans.</h2>
            <p>
              We coordinate the layout, structural details and quantities so you
              can see how a design change affects your budget.
            </p>
            <Link className="button primary" href="/book-consultation">
              Request a consultation <LuArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ol>
            {processSteps.map((step) => (
              <li key={step.number}>
                <strong>{step.number}</strong>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={s.projects} id="projects">
        <div className={s.block}>
          <div className={s.row}>
            <div>
              <p className={s.label}>Portfolio</p>
              <h2>Our projects.</h2>
            </div>
            <Link href="/projects">
              View all projects <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
          <PortfolioCatalog preview />
        </div>
      </section>
      <section className={s.block} id="about">
        <div className={s.why}>
          <Image
            src="/Image/Services/Plan.webp"
            alt="A floor plan under review beside an open sketchbook"
            width={900}
            height={650}
            sizes="(max-width:800px) 92vw, 490px"
          />
          <div>
            <p className={s.label}>Why N&M</p>
            <h2>Based in Rambukkana.</h2>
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
      </section>
      <section className={s.faq}>
        <div className={s.block}>
          <h2>Common questions.</h2>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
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
          <aside>
            <Image
              src="/Image/Home/hero.webp"
              width={960}
              height={720}
              sizes="(max-width: 800px) 94vw, 480px"
              alt="Design study of a garden entrance shaded by a balcony"
            />
            <h3>Prefer to talk?</h3>
            <a href={company.phoneHref}>{company.phone}</a> ·{" "}
            <a href={company.whatsapp}>WhatsApp ↗</a>
            <p>
              <a href={company.map}>{company.address}</a>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
