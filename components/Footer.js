import Link from "next/link";
import Icon from "./Icon";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "मुख्यपृष्ठ" },
  { href: "/aboutus/", label: "आमच्याविषयी" },
  { href: "/#services", label: "सुविधा" },
  { href: "/#contact", label: "संपर्क" },
  { href: "/privacypolicy/", label: "गोपनीयता धोरण" },
  { href: "/termsandcondition/", label: "अटी व शर्ती" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
      <div className="footer__brand">
        <img src="/images/logo.webp" width="44" height="35" alt="" loading="lazy" />
        <div>
          <p className="footer__name">{site.nameMr}</p>
          <p className="footer__tag">{site.tagline}</p>
        </div>
      </div>

      <nav aria-label="Footer">
        <ul className="footer__links">
          {links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
        </ul>
      </nav>

      <ul className="footer__social" aria-label="Social media">
        {site.social.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}><Icon name={s.icon} size={18} /></a>
          </li>
        ))}
      </ul>

      <address className="footer__addr">
        {site.legalName}, {site.address.street}, {site.address.city} {site.address.postalCode}
        <br />
        <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
      </address>

      <p className="footer__copy">© {new Date().getFullYear()} {site.legalName}. स्थापना २०१०.</p>
      </div>
    </footer>
  );
}
