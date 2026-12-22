import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { services } from "@/lib/data";
import { pageMetadata } from "@/lib/site";
import Comparison from "@/components/sections/Comparison";
import s from "@/components/sections/studio.module.css";
type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));
async function findProject({ params }: Props) {
  const { id } = await params;
  return projects.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await findProject(props);
  const metadata = pageMetadata(
    p.title + (p.sample ? " – Design study" : ""),
    p.description,
    "/projects/" + p.id,
  );
  return p.sample
    ? { ...metadata, robots: { index: false, follow: true } }
    : metadata;
}
export default async function Project(props: Props) {
  const p = await findProject(props);
  const service = services.find((item) => item.slug === p.service);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main id="main-content" tabIndex={-1} className="site-width">
      <section className={s.case}>
        <div>
          <Link href="/projects" className="eyebrow">
            ← All projects
          </Link>
          <h1>{p.title}</h1>
          <p>
            <strong>
              {[
                p.sample ? "Illustrative design study" : p.status,
                p.location,
                p.area,
                p.year,
                p.storeys,
              ]
                .filter(Boolean)
                .join(" · ")}
            </strong>
          </p>
          <p style={{ marginTop: 16 }}>{p.description}</p>
          <h2>{p.sample ? "What to consider" : "Scope of work"}</h2>
          <ul>
            {(
              p.scope ??
              (p.sample ? service?.features.slice(0, 3) : [service?.title])
            )?.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link
            className="button primary"
            href={"/book-consultation?service=" + p.service}
          >
            Discuss a similar project ↗
          </Link>
        </div>
        <div>
          <a href={p.image} target="_blank" rel="noopener">
            <Image
              src={p.image}
              alt={p.alt}
              width={1100}
              height={800}
              loading="eager"
              sizes="(max-width:800px) 94vw,640px"
            />
            Open full image ↗
          </a>
        </div>
      </section>
      {p.before && p.after && <Comparison before={p.before} after={p.after} />}
      {p.milestones?.length ? (
        <section className={s.feature}>
          <h2>Construction timeline.</h2>
          {p.milestones.map((m) => (
            <article key={m.date + m.title}>
              <Image src={m.image} alt={m.title} width={600} height={400} />
              <p>{m.date}</p>
              <h3>{m.title}</h3>
            </article>
          ))}
        </section>
      ) : null}
      <nav aria-label="More work" className={s.feature}>
        <Link href={"/services/" + p.service}>{service?.title} ↗</Link>
        {next !== p && (
          <Link href={"/projects/" + next.id}>Next · {next.title} →</Link>
        )}
      </nav>
    </main>
  );
}
