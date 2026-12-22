import { LuArrowUp } from "react-icons/lu";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { company } from "@/lib/site";
import { services } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-top">
          <div>
            <Link href="/" className="footer-logo">
              <Image
                src="/Image/Logo/nm-logo-web.png"
                alt={company.name}
                width={420}
                height={269}
              />
            </Link>
            <p>
              Architectural design, structural drawings and quantity surveying
              in Rambukkana, Sri Lanka.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <Link href="/about">About us</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            <Link lang="si" href="/si/house-plans-kegalle">
              නිවාස සැලසුම් · සිංහල
            </Link>
            <Link href="/book-consultation">Request a consultation</Link>
          </div>
          <div>
            <h2>Our expertise</h2>
            {services.map((s) => (
              <Link key={s.slug} href={"/services/" + s.slug}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <a href={company.map}>{company.address}</a>
            <a href={company.whatsapp}>WhatsApp ↗</a>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <div>
            <Link href="/vr-experience">VR preview · Coming soon</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Website terms</Link>
            <a className="to-top" href="#main-content">
              Back to top <LuArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
