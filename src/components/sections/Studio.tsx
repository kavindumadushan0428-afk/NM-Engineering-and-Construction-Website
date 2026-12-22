import { studio } from "@/lib/studio";
import { projects } from "@/lib/projects";
import { services, processSteps } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Film } from "./Comparison";
import s from "./studio.module.css";
export function Credentials() {
  return (
    <section className={s.credentials} aria-label="How we support your build">
      <div className="site-width" data-sequence="">
        {studio.figures.length ? (
          studio.figures.map((f) => (
            <div key={f.label}>
              <strong data-count={f.value}>{f.value}</strong>
              {f.label}
            </div>
          ))
        ) : (
          <>
            <div>
              <strong data-count={services.length}>{services.length}</strong>
              Engineering services
            </div>
            <div>
              <strong data-count={processSteps.length}>
                {processSteps.length}
              </strong>
              Planning steps
            </div>
            <div>
              <strong>Rambukkana</strong>Site visits in and around Kegalle
            </div>
            <div>
              <strong>Island-wide</strong>Online design consultations
            </div>
          </>
        )}
      </div>
    </section>
  );
}
export function SiteProgress() {
  const ongoing = projects.filter((p) => !p.sample && p.status === "Ongoing");
  if (!ongoing.length && !studio.film) return null;
  return (
    <section className={"site-width " + s.feature}>
      <h2>On site.</h2>
      {ongoing.map((p) => (
        <Link key={p.id} href={"/projects/" + p.id}>
          <Image width={440} height={280} src={p.image} alt={p.alt} />
          {p.title} ↗<p>{p.milestones?.at(-1)?.title}</p>
        </Link>
      ))}
      {studio.film && <Film {...studio.film} />}
    </section>
  );
}
export function People() {
  return (
    <>
      {studio.team.length > 0 && (
        <section className={"site-width " + s.feature}>
          <h2>Meet the team.</h2>
          {studio.team.map((t) => (
            <article key={t.name}>
              <Image width={340} height={400} src={t.photo} alt={t.name} />
              <h3>{t.name}</h3>
              <p>
                {t.role} · {t.credentials}
              </p>
            </article>
          ))}
        </section>
      )}
      {studio.quotes.length > 0 && (
        <section className={"site-width " + s.feature}>
          <h2>Client stories.</h2>
          {studio.quotes.map((q) => (
            <blockquote key={q.client + q.project}>
              “{q.quote}”
              <cite>
                {q.client} · {q.project}
              </cite>
            </blockquote>
          ))}
        </section>
      )}
    </>
  );
}
