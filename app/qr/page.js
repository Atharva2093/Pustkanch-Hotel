import Icon from "@/components/Icon";
import { pageMeta } from "@/lib/meta";
import { site } from "@/data/site";

export const metadata = pageMeta({ title: "Connect", description: "Pustakanch Hotel, Nashik: menu, Google Maps directions, WhatsApp, Instagram, YouTube and contact links in one place.", path: "/qr/" });

export default function QR() {
  const links = [{ name: "pustakanchhotel.com", icon: "globe", href: "/" }, ...site.social];
  return (
    <div className="wrap" style={{ textAlign: "center" }}>
      <img src="/images/logo.webp" width="120" height="97" alt="" style={{ margin: "8px auto 12px" }} />
      <h1><img src="/images/wordmark.webp" width="900" height="155" alt="आजीचं पुस्तकांचं हॉटेल" /></h1>
      <img src="/images/relax-corner.webp" width="601" height="127" alt="रिलॅक्स कॉर्नर" style={{ width: "46%", margin: "8px auto" }} />
      <p className="hero__tag">{site.tagline}</p>
      <div className="links">
        {links.map((l) => (
          <a key={l.name} className="btn btn--ghost" href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
            <Icon name={l.icon} /> {l.name}
          </a>
        ))}
      </div>
    </div>
  );
}
