import InquiryPage from "@/components/sections/InquiryPage";
import { pageMetadata } from "@/lib/site";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Book a consultation",
  "Discuss your construction, house plan or renovation project with N&M Engineering. Request an online or in-person consultation in Kegalle.",
  "/book-consultation",
);
export default async function Consultation({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const initialService =
    typeof resolvedParams?.service === "string" ? resolvedParams.service : "";
  return <InquiryPage consultation service={initialService} />;
}
