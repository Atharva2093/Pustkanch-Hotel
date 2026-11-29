import { Fragment } from "react";
import { PageHead, SectionTitle } from "@/components/ui";
import { JsonLd, pageMeta } from "@/lib/meta";
import { site } from "@/data/site";
import { aaji } from "@/data/content";
import { awards, awardsHighlight, media } from "@/data/collections";

export const metadata = pageMeta({
  title: "आजी विषयी – Bhimabai Jondhale",
  description: "पुस्तकांची आई: सौ. भीमाबाई संपत जोंधळे — खाद्यसंस्कृतीत वाचन चळवळीच्या प्रणेत्या, महाराष्ट्र शासन ‘भाषा संवर्धक’ पुरस्कार सन्मानीत.",
  path: "/aajinbadal/",
  image: "/images/aaji.webp",
});

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bhimabai Sampat Jondhale",
  alternateName: aaji.name,
  description: `${aaji.subtitle} ${aaji.honor}`,
  image: `${site.url}/images/aaji.webp`,
  birthPlace: { "@type": "Place", name: "Khatwad, Dindori, Nashik" },
  homeLocation: { "@type": "Place", name: "Ozar, Nashik, Maharashtra" },
  award: [awardsHighlight, ...awards],
  founder: { "@id": `${site.url}/#restaurant` },
};

const SHOWN = 10; // the rest of the awards sit in a collapsed list

export default function Aaji() {
  return (
    <div className="wrap">
      <JsonLd data={personLd} />
      <PageHead kicker="आजी विषयी" title={<>{aaji.title}<br />{aaji.name}</>} lead={aaji.subtitle} />
      <p className="honor">{aaji.honor}</p>

      <div className="split">
        <img className="portrait" src="/images/aaji.webp" width="900" height="644" alt={aaji.name} fetchPriority="high" />
        <dl className="facts">
          {aaji.facts.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
        </dl>
      </div>

      <section className="aaji-block" aria-labelledby="sankalpana">
        <SectionTitle kicker="Concept" id="sankalpana">संकल्पना</SectionTitle>
        {aaji.concept.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
      </section>

      <section className="aaji-block" aria-labelledby="pravas">
        <SectionTitle kicker="Life story" id="pravas">जीवनप्रवास</SectionTitle>
        {aaji.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        <div className="chapters" style={{ marginTop: 16 }}>
          {aaji.chapters.map((c, i) => (
            <details key={c.title} open={i === 0}>
              <summary>{c.title}</summary>
              {c.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </details>
          ))}
        </div>
      </section>


      <section className="aaji-block" aria-labelledby="awards">
        <SectionTitle kicker={`सन्मान · ${awards.length}+`} id="awards">वाचन चळवळीचा सन्मान/सत्कार/पुरस्कार (राष्ट्रीय व राज्यस्तरीय)</SectionTitle>
        <p className="award-top">{awardsHighlight}</p>
        <p className="muted">आजींच्या वाचन चळवळीच्या कार्याची दखल घेऊन महाराष्ट्रातील अनेक नामवंत संस्थांनी त्यांचा सन्मान केला आहे.</p>
        <ol className="awards">
          {awards.slice(0, SHOWN).map((a) => <li key={a}>{a}</li>)}
        </ol>
        <details className="more">
          <summary>सर्व पुरस्कार पहा ({awards.length})</summary>
          <ol className="awards" start={SHOWN + 1} style={{ counterReset: `a ${SHOWN}` }}>
            {awards.slice(SHOWN).map((a) => <li key={a}>{a}</li>)}
          </ol>
        </details>
      </section>

      <section className="aaji-block" aria-labelledby="media">
        <SectionTitle kicker="In the media" id="media">प्रसार माध्यमांकडून दखल</SectionTitle>
        <p className="muted">आजीच्या या वाचन चळवळीची व पुस्तकांच्या हॉटेलची अनेक प्रसार माध्यमांनी दखल घेतली.</p>
        <dl className="media">
          {media.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
        </dl>
      </section>
    </div>
  );
}
