import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { awardPhotos, gallery } from "@/data/collections";

export const metadata = pageMeta({
  title: "Gallery – Poetry Wall, Books & Awards",
  description: "आजीचं पुस्तकांचं हॉटेल — कवितेची भिंत, नाशिक दर्शन, पुस्तकांची मांडणी आणि भीमाबाई जोंधळे यांच्या पुरस्कारांचे क्षण.",
  path: "/gallery/",
});

export default function Gallery() {
  return (
    <div className="wrap">
      <PageHead kicker="Gallery" title="क्षणचित्रे" />

      <nav aria-label="Gallery sections" className="menu-nav">
        <a className="chip" href="#hotel">हॉटेल</a>
        <a className="chip" href="#puraskar">पुरस्कार ({awardPhotos.length})</a>
      </nav>

      <section id="hotel" className="gallery-section" aria-labelledby="hotel-t">
        <h2 id="hotel-t">हॉटेल</h2>
        <div className="grid-2">
          {gallery.map((g) => (
            <a key={g.image} className="tile" href={g.image} target="_blank" rel="noopener">
              <img src={g.image} alt={g.description} width={g.w} height={g.h} loading="lazy" />
              <span>{g.description}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="puraskar" className="gallery-section" aria-labelledby="puraskar-t">
        <h2 id="puraskar-t">पुरस्कार</h2>
        <p className="muted">खाद्यसंस्कृतीत वाचन चळवळ रुजवणाऱ्या कामाची दखल...</p>
        <div className="award-grid">
          {awardPhotos.map((a) => (
            <figure key={a.n} className="card award-photo">
              <a href={a.src} target="_blank" rel="noopener">
                <img src={a.src} width="640" height="353" alt={a.caption} loading="lazy" decoding="async" />
              </a>
              <figcaption><b>{a.n}.</b> {a.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
