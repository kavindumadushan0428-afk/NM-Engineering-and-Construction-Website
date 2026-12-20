import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { LuArrowUpRight } from "react-icons/lu";
import s from "./services.module.css";
import EngineeringMotion from "@/components/motion/EngineeringMotion";
import { services } from "@/lib/data";

export default function ServicesPreview({ home = false }: { home?: boolean }) {
  return (
    <section
      className={"section " + s.services}
      id={home ? "services" : "expertise"}
    >
      <Container className={s.container}>
        <EngineeringMotion />
        <Reveal className="section-top">
          <div>
            <p className="eyebrow">{home ? "Our expertise" : "What we do"}</p>
            <h2 className="section-heading">
              {home ? "Engineering services." : "Choose a service."}
            </h2>
          </div>
        </Reveal>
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
                    alt={item.alt}
                    fill
                    fetchPriority="low"
                    sizes="(max-width: 639px) 30vw, (max-width: 950px) 44vw, (max-width: 1290px) 29vw, 368px"
                  />
                  <span>
                    <LuArrowUpRight aria-hidden="true" />
                  </span>
                </div>
                <div className={s.summary}>
                  <h3>{item.title}</h3>
                  <p>{item.shortDesc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
