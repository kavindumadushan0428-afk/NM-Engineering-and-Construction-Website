import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import { company } from "@/lib/site";

const profiles = [
  { name: "Facebook", href: company.facebook, Icon: FaFacebook },
  { name: "Instagram", href: company.instagram, Icon: FaInstagram },
  { name: "TikTok", href: company.tiktok, Icon: FaTiktok },
];

export default function SocialLinks() {
  return (
    <div className="social-links" role="group" aria-label="Social media">
      {profiles.map(({ name, href, Icon }) =>
        href ? (
          <a
            key={name}
            href={href}
            aria-label={name}
            title={name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon aria-hidden="true" />
          </a>
        ) : (
          <span key={name} role="img" aria-label={name + " link unavailable"} title={name + " link unavailable"}>
            <Icon aria-hidden="true" />
          </span>
        ),
      )}
    </div>
  );
}
