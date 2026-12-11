import Link from "next/link";
import Icon from "@/components/Icon";
import MailForm from "@/components/MailForm";
import { SectionTitle } from "@/components/ui";
import { JsonLd, faqLd, restaurantLd, websiteLd } from "@/lib/meta";
import { faq } from "@/data/faq";
import { site } from "@/data/site";
import { abhinav, concept, heroSlides, services } from "@/data/content";
import { socialWork } from "@/data/collections";

export const metadata = { alternates: { canonical: "/" } };

function Stars({ value }) {
  return (
    <span className="stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => <Icon key={i} name="star" size={15} className={i <= Math.round(value) ? "" : "off"} />)}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={restaurantLd} />
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />

      <section className="hero" aria-label={site.nameMr}>
        <div className="slides">
          {heroSlides.map((s, i) => (
            <img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h}
              fetchPriority={i === 0 ? "high" : undefined} loading={i === 0 ? "eager" : "lazy"} />
          ))}
        </div>
        <div className="hero__card">
          <img className="hero__logo" src="/images/logo.webp" width="76" height="61" alt="" />
          <h1>
            <img className="hero__word" src="/images/wordmark.webp" width="900" height="155" alt="आजीचं पुस्तकांचं हॉटेल – Pustakanch Hotel, Nashik" />
          </h1>
          <img className="hero__relax" src="/images/relax-corner.webp" width="601" height="127" alt="रिलॅक्स कॉर्नर" />
          <p className="hero__tag">{site.tagline}</p>
          <div className="actions">
            <a className="action" href={`tel:${site.phone}`}><Icon name="phone" /> फोन करा</a>
            <a className="action" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /> व्हॉट्सअ‍ॅप</a>
            <a className="action" href={site.maps} target="_blank" rel="noopener noreferrer"><Icon name="pin" /> मार्ग</a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="concept">
        <SectionTitle kicker="Our idea" id="concept">संकल्पना</SectionTitle>
        <p className="concept">{concept}</p>
        <Link className="btn btn--ghost" href="/aajinbadal/">आजी विषयी वाचा <Icon name="arrow" size={16} /></Link>
      </section>

      <section className="section" aria-labelledby="abhinav">
        <SectionTitle kicker="What makes us different" id="abhinav">अभिनव प्रयोग</SectionTitle>
        <div className="rail">
          {abhinav.map((a) => (
            <article className="card" key={a.title}>
              <img src={a.image} alt={a.title} width="900" height="675" loading="lazy" />
              <div className="card__body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="services">
        <SectionTitle kicker="Services" id="services">आमच्या सुविधा</SectionTitle>
        <ul className="grid-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {services.map((s) => (
            <li key={s.title}>
              <figure className="tile">
                <img src={s.image} alt="" width="400" height="400" loading="lazy" />
                <figcaption>{s.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="lead" style={{ marginTop: 16 }}>वाढदिवस, शालेय सहल किंवा कॉर्पोरेट मीटिंगचं नियोजन करताय?</p>
        <div className="row" style={{ marginTop: 10 }}>
          <a className="btn btn--primary" href={`tel:${site.phone}`}><Icon name="phone" size={18} /> नियोजनासाठी फोन करा</a>
          <a className="btn btn--ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> व्हॉट्सअ‍ॅप</a>
        </div>
      </section>

      {socialWork.length > 0 && (
        <section className="section" aria-labelledby="samajik">
          <SectionTitle kicker="Social responsibility" id="samajik">सामाजिक दायित्व</SectionTitle>
          <div className="rail">
            {socialWork.map((w) => (
              <article className="card" key={w.id}>
                {w.image && <img src={w.image} alt="" width="900" height="675" loading="lazy" />}
                <div className="card__body"><h3>{w.title}</h3><p>{w.description}</p></div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="rating">
        <SectionTitle kicker="Loved by guests" id="rating">आमचं रेटिंग</SectionTitle>
        <div className="ratings">
          {site.ratings.map((r) => (
            <div className="rating" key={r.name}>
              <b>{r.value}</b>
              <Stars value={r.value} />
              <div className="muted">{r.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="follow">
        <SectionTitle kicker="Stay connected" id="follow">आम्हाला फॉलो करा</SectionTitle>
        <p className="muted" style={{ marginBottom: 14 }}>रोजच्या घडामोडी, व्हिडिओ आणि पुस्तकांच्या गोष्टींसाठी आमच्याशी जोडले जा.</p>
        <div className="row">
          {site.social.filter((s) => ["Instagram", "Facebook", "YouTube"].includes(s.name)).map((s) => (
            <a key={s.name} className="btn btn--ghost" href={s.href} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} size={18} /> {s.name}</a>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <SectionTitle kicker="प्रश्नोत्तरे" id="faq">नेहमी विचारले जाणारे प्रश्न</SectionTitle>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="duo">
      <section className="section" aria-labelledby="visit">
        <SectionTitle kicker="We're here for you" id="visit">आम्हाला भेट द्या</SectionTitle>
        <div className="info">
          <a className="info__item" href={site.maps} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
            <Icon name="pin" />
            <div>
              <strong>पत्ता</strong>
              <p>{site.legalName}, {site.address.street}, {site.address.city}, {site.address.region}, भारत – {site.address.postalCode}</p>
            </div>
          </a>
          <div className="info__item">
            <Icon name="clock" />
            <div><strong>वेळ</strong><p>{site.hours.label}</p></div>
          </div>
        </div>
        <iframe className="map" src={site.mapEmbed} title="Google Maps वर पुस्तकांचं हॉटेल" loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" width="600" height="300" />
      </section>

      <section className="section" aria-labelledby="contact">
        <SectionTitle kicker="Say hello" id="contact">संपर्क करा</SectionTitle>
        <MailForm
          subject="Message from pustakanchhotel.com"
          fields={[
            { name: "name", label: "नाव", required: true, autoComplete: "name" },
            { name: "phone", label: "फोन", type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 15 },
            { name: "email", label: "ईमेल", type: "email", autoComplete: "email", inputMode: "email" },
            { name: "message", label: "संदेश", type: "textarea", required: true },
          ]}
        />
      </section>
      </div>
    </>
  );
}
