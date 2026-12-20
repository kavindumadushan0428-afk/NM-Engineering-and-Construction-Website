import { company } from "@/lib/site";

export default function Loading() {
  return (
    <div className="legal-content" aria-busy="true">
      <p role="status">Loading consultation form…</p>
      <noscript>
        <p>
          Enable JavaScript to view this page. N&M Engineering Services provides
          architectural design and engineering support in Rambukkana, Sri Lanka.
        </p>
        <p>
          Contact us directly: <a href={company.phoneHref}>{company.phone}</a>
          {" · "}
          <a href={"mailto:" + company.email}>{company.email}</a>
        </p>
      </noscript>
    </div>
  );
}
