import InquiryPage from "@/components/sections/InquiryPage";
import { pageMetadata } from "@/lib/site";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Contact N&M",
  "Contact N&M Engineering in Rambukkana, Kegalle for house plans, construction, renovations and design consultations. Call +94 70 486 6966.",
  "/contact",
);
export default function Contact() {
  return <InquiryPage />;
}
