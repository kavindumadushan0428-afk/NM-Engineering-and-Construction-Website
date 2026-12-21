import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuPhone,
  LuArrowRight,
  LuMapPin,
} from "react-icons/lu";
import InquiryForm from "@/components/InquiryForm";
import BuildStory from "@/components/three/BuildStory";
import HeroViews from "@/components/sections/HeroViews";
import ServicesPreview from "@/components/sections/ServicesPreview";
import PortfolioCatalog from "@/components/sections/PortfolioCatalog";
import StartProject from "@/components/ui/StartProject";
import { company, pageMetadata, description } from "@/lib/site";
import { values, processSteps } from "@/lib/data";
import s from "./home.module.css";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Architectural Design & Engineering in Rambukkana",
  description,
  "/",
);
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
  return (
    <main id="main-content" tabIndex={-1} className={s.home}>
      <section className={s.hero} data-architecture-hero="">
        <div className="site-width" data-hero-copy="">
          <p className={s.location}>
            <LuMapPin aria-hidden="true" /> Rambukkana, Sri Lanka
          </p>
          <h1>
            <span>Architectural design</span> <em>and engineering.</em>
          </h1>
          <p>Plans, structural drawings and cost estimates for your project.</p>
          <div className={s.actions}>
            <a className="button primary" href="#projects">
              View projects <LuArrowUpRight aria-hidden="true" />
            </a>
            <a className={s.call} href={company.phoneHref}>
              <LuPhone aria-hidden="true" /> {company.phone}
            </a>
          </div>
        </div>
        <HeroViews />
      </section>
      <ServicesPreview home />
      <BuildStory />
      <section className={s.block} id="capabilities">
        <div className={s.split}>
          <div>
            <p className={s.label}>How we work</p>
            <h2>From brief to final plans.</h2>
            <p>
              We coordinate the layout, structural details and quantities so you
              can see how a design change affects your budget.
            </p>
            <StartProject />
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
              <p className={s.label}>Project gallery</p>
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
      <section id="questions" className={s.faq}>
        <div className={s.block}>
          <div>
            <p className={s.label}>Before you build</p>
            <h2>Common questions.</h2>
            <a href="#inquiry">
              Ask a question <LuArrowRight aria-hidden="true" />
            </a>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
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
