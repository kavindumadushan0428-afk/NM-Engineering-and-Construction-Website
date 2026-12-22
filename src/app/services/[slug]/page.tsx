import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import ServiceDetail from "@/components/sections/ServiceDetail";
import { pageMetadata } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service
    ? pageMetadata(
        service.searchTitle,
        service.shortDesc +
          " Contact N&M in Rambukkana for a consultation in Kegalle.",
        "/services/" + slug,
      )
    : { title: "Service not found" };
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServiceDetail slug={slug} />;
}
