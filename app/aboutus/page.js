import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { about } from "@/data/content";

export const metadata = pageMeta({
  title: "About Us – Veg Restaurant & Library",
  description: "Pustakanch Hotel, founded in 2010 by Smt. Bhimabai Sampat Jondhale, serves vegetarian Indian food alongside a library of 5,000+ books.",
  path: "/aboutus/",
});

export default function About() {
  return (
    <div className="wrap prose">
      <PageHead kicker="२०१० पासून" title="आमच्याविषयी" />
      <img className="portrait" src="/images/interior.webp" width="680" height="382" alt="हॉटेलमधील पुस्तकांची कपाटं आणि कवितांच्या फ्रेम्स" />
      {about.map((s) => (
        <section key={s.text.slice(0, 20)}>
          {s.heading && <h2>{s.heading}</h2>}
          <p>{s.text}</p>
        </section>
      ))}
      <p className="muted" style={{ textAlign: "right" }}>— पुस्तकांचं हॉटेल रिलॅक्स कॉर्नर</p>
    </div>
  );
}
