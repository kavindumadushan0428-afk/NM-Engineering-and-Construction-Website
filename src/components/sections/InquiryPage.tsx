import Link from "next/link";
import { LuArrowUpRight, LuMail, LuPhone, LuMapPin } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import InquiryForm from "@/components/InquiryForm";
import SocialLinks from "@/components/ui/SocialLinks";
import { studio } from "@/lib/studio";
import { company } from "@/lib/site";
import s from "./inquiry.module.css";

export default function InquiryPage({
  consultation = false,
  service = "",
}: {
  consultation?: boolean;
  service?: string;
}) {
  return (
    <main id="main-content" tabIndex={-1} className={s.page}>
      <div className={"site-width " + s.layout}>
        <div className={s.intro} data-scroll-reveal="">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {consultation ? "Consultation" : "Contact"}
            </span>
          </nav>
          <h1>{consultation ? "Plan a consultation." : "Contact N&M."}</h1>
          <p className="body-copy">
            {consultation
              ? "Tell us about your site and choose how we should contact you. We’ll confirm a meeting time with you."
              : "Have a question about plans, cost estimates or a site visit? Talk to our team in Rambukkana."}
          </p>
          <div className={s.quick}>
            <a href={company.phoneHref}>
              <LuPhone aria-hidden="true" />
              {company.phone}
            </a>
            <a href={company.whatsapp}>
              <FaWhatsapp aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
        <div
          className={s.form}
          id={consultation ? "consultation-form" : undefined}
        >
          <InquiryForm
            key={service}
            initialService={service}
            kind={consultation ? "consultation" : "contact"}
            heading={consultation ? "Project details" : "Write to us"}
            emailEnabled={Boolean(
              process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL,
            )}
          />
        </div>
        <div className={s.details} data-scroll-reveal="">
          <a href={"mailto:" + company.email}>
            <LuMail aria-hidden="true" />
            {company.email}
          </a>
          <a href={company.map} target="_blank" rel="noopener noreferrer">
            <LuMapPin aria-hidden="true" />{" "}
            <span>
              {company.address}
              <strong>
                Get directions <LuArrowUpRight aria-hidden="true" />
              </strong>
            </span>
          </a>
          {studio.hours && <p className="body-copy">{studio.hours}</p>}
          {consultation && (
            <p className="body-copy">
              You can bring a survey plan, site photos or a list of rooms. A
              consultation request carries no commitment to a construction
              contract.
            </p>
          )}
          <SocialLinks />
        </div>
      </div>
    </main>
  );
}
