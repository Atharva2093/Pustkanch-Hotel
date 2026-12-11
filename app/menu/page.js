import { PageHead } from "@/components/ui";
import { JsonLd, pageMeta } from "@/lib/meta";
import { site } from "@/data/site";
import { menuRequests, menuSections } from "@/data/menu";

export const metadata = pageMeta({
  title: "Menu & Prices – Misal, Pithla Bhakri",
  description: "Pure veg menu with prices at Pustakanch Hotel, Nashik. आजीचं पुस्तकांचं हॉटेल मेनू: नाशिकची मिसळ, पिठलं भाकरी, हंडी स्पेशल, न्याहारी, चहा.",
  path: "/menu/",
});

const fmt = (p) => (Array.isArray(p) ? `₹${p[0]} / ${p[1]}` : `₹${p}`);

const menuLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: `${site.nameMr} Menu`,
  url: `${site.url}/menu/`,
  inLanguage: "mr",
  hasMenuSection: menuSections.map((s) => ({
    "@type": "MenuSection",
    name: s.title,
    hasMenuItem: s.items.map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(i.detail && { description: i.detail }),
      offers: { "@type": "Offer", price: Array.isArray(i.price) ? i.price[0] : i.price, priceCurrency: "INR" },
    })),
  })),
};

export default function Menu() {
  return (
    <div className="wrap">
      <JsonLd data={menuLd} />
      <PageHead kicker="Menu" title="मेनू" lead="आजीच्या हातची अस्सल गावरान चव, शुद्ध शाकाहारी — ताटासोबत वाचनाचीही मेजवानी." />

      <aside className="requests" aria-labelledby="vinanti">
        <h2 id="vinanti">✻ विनंती ✻</h2>
        <ol>{menuRequests.map((r) => <li key={r}>{r}</li>)}</ol>
      </aside>

      <nav aria-label="Menu sections" className="menu-nav">
        {menuSections.map((s) => <a key={s.id} className="chip" href={`#${s.id}`}>{s.title}</a>)}
      </nav>

      <div className="menu-grid">
        {menuSections.map((s) => (
          <section key={s.id} id={s.id} className="menu-section" aria-labelledby={`${s.id}-t`}>
            <header className="menu-section__head">
              <div>
                <h2 id={`${s.id}-t`}>{s.title}</h2>
                {s.note && <p className="menu-section__note">{s.note}</p>}
              </div>
              {s.image && <img src={s.image.src} width={s.image.w} height={s.image.h} alt="" loading="lazy" decoding="async" />}
            </header>
            {s.priceLabel && <p className="menu-section__label">{s.priceLabel}</p>}
            <ul className="dishes">
              {s.items.map((i) => (
                <li key={i.name + i.price}>
                  <span className="dish__name">{i.name}{i.detail && <small>{i.detail}</small>}</span>
                  <span className="dish__dots" aria-hidden="true" />
                  <span className="dish__price">{fmt(i.price)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
