import Image from "next/image";
import Link from "next/link";
import { FiHome, FiLayers, FiGrid, FiTool } from "react-icons/fi";
import InquiryForm from "@/components/InquiryForm";
import ScrollHouseExperience from "@/components/three/ScrollHouseExperience";
import Reveal from "@/components/ui/Reveal";
import { company, pageMetadata, description } from "@/lib/site";
import { services, processSteps, projects } from "@/lib/data";
import s from "./home.module.css";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "House plans, engineering & construction in Kegalle | N&M",
  description,
  "/",
);

const capabilities = [
  { Icon: FiHome, label: "House plans", slug: "house-plans" },
  { Icon: FiLayers, label: "Design & build", slug: "design-build" },
  { Icon: FiGrid, label: "BOQ & costs", slug: "boq-estimation" },
  { Icon: FiTool, label: "Renovation", slug: "renovation" },
];
const questions = [
  [
    "Where do you work?",
    "We work on site in Kegalle and nearby areas. Online design and BOQ consultations are available across Sri Lanka.",
  ],
  [
    "What should I bring?",
    "Start with your site location, the rooms you need and a rough budget. Share any existing plans or reference images when we speak.",
  ],
  [
    "How do I get an estimate?",
    "Tell us what you want to build or change. We’ll discuss the scope and what drawings or measurements we need to price the work.",
  ],
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={s.home}>
      <section className={s.hero} data-architecture-hero="">
        <Image
          src="/Image/Projects/project-2.webp"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          alt="Tropical two-storey residence framed by palms and a courtyard garden"
        />
        <div className={s.wrap}>
          <p className={s.label}>Rambukkana · Kegalle · Sri Lanka</p>
          <h1>
            <span>Architectural design</span> <em>and engineering.</em>
          </h1>
          <p>
            House plans, cost estimates and construction, from the first sketch
            to handover.
          </p>
          <div className={s.actions}>
            <a className="button primary" href="#inquiry">
              Discuss your project ↗
            </a>
            <a className={s.call} href={company.phoneHref}>
              Call {company.phone}
            </a>
          </div>
        </div>
      </section>
      <nav className={s.band} aria-label="Popular services">
        <div className={s.wrap}>
          {capabilities.map(({ Icon, label, slug }) => (
            <Link key={slug} href={"/services/" + slug}>
              <Icon aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <section className={s.wrap} id="services">
        <p className={s.label}>What we do</p>
        <h2>Our engineering services.</h2>
        <div className={s.grid}>
          {services.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 3) * 0.07}>
              <Link className={s.card} href={"/services/" + item.slug}>
                <Image
                  src={item.image}
                  width={800}
                  height={450}
                  sizes="(max-width: 640px) 94vw, (max-width: 950px) 46vw, 370px"
                  alt=""
                />
                <h3>
                  {item.title} <span aria-hidden="true">↗</span>
                </h3>
                <p>{item.shortDesc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className={s.tint} id="process">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Our process</p>
            <h2>
              From first brief
              <br />
              to handover.
            </h2>
            <p>
              Our Rambukkana team brings design, estimating and construction
              together so you know what comes next.
            </p>
            <Link className="button primary" href="/about">
              Meet N&M ↗
            </Link>
            <svg
              data-elevation=""
              className={s.elevation}
              viewBox="0 0 420 164"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M6 141H414M32 146H388M52 140V80H366V140M44 80V73H376V80Z"
              />
              <path
                pathLength="1"
                d="M93 73V21H342V73M78 21V14H356V21ZM108 73V32H212V73M160 32V73M224 73V32H327V73M276 32V73"
              />
              <path
                pathLength="1"
                d="M68 140V91H167V140M101 91V140M134 91V140M180 140V91H220V140M234 140V91H350V140M263 91V140M292 91V140M321 91V140"
              />
              <path
                pathLength="1"
                d="M83 72V54H354V72M83 59H354M122 54V73M198 54V73M238 54V73M314 54V73M174 136H226M168 140H232M112 12H330"
              />
              <path
                pathLength="1"
                stroke="var(--brand)"
                d="M52 151V163M366 151V163M48 157H370M48 161L56 153M362 161L370 153M375 14H394M375 141H394M388 9V146M384 18L392 10M384 145L392 137"
              />
            </svg>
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
      <div className={s.band}>
        <div className={s.wrap}>
          {[
            services.length + " services",
            processSteps.length + " stages",
            "1 team",
          ].map((text) => (
            <b key={text}>{text}</b>
          ))}
        </div>
      </div>
      <section className={s.wrap} id="concepts">
        <p className={s.label}>Selected work</p>
        <h2>Design concepts.</h2>
        <div className={s.grid}>
          {projects.slice(0, 3).map((p) => (
            <Link
              className={s.photo}
              data-concept=""
              key={p.id}
              href={"/projects#project-" + p.id}
            >
              <Image
                src={p.image}
                fill
                sizes="(max-width: 640px) 94vw, 380px"
                alt=""
              />
              <span>{p.title} ↗</span>
            </Link>
          ))}
        </div>
        <p className={s.note}>
          Images illustrate design direction.{" "}
          <Link href="/projects">View all project details →</Link>
        </p>
        <details className={s.demo}>
          <summary>Explore a house in 3D</summary>
          <ScrollHouseExperience />
          <Link href="/vr-experience">VR walkthroughs · Coming soon ↗</Link>
        </details>
      </section>
      <section className={s.faq}>
        <div className={s.wrap}>
          <h2>Common questions.</h2>
          <div className={s.grid}>
            {questions.map(([q, a]) => (
              <article className={s.card} key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="inquiry" className={s.wrap}>
        <p className={s.label}>Tell us about your project</p>
        <div className={s.contact}>
          <InquiryForm
            emailEnabled={Boolean(
              process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL,
            )}
          />
          <div>
            <Image
              src="/Image/Home/hero.webp"
              width={960}
              height={720}
              sizes="(max-width: 800px) 94vw, 480px"
              alt="Garden and entrance of a modern tropical home"
            />
            <h3>Prefer to talk?</h3>
            <a href={company.phoneHref}>{company.phone}</a> ·{" "}
            <a href={company.whatsapp}>WhatsApp ↗</a>
            <br />
            <Link href="/book-consultation">Request a consultation →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
