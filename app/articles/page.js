import Lightbox from "@/components/Lightbox";
import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { articles } from "@/data/articles";

export const metadata = pageMeta({
  title: "Articles & Magazine Features",
  description: "आजीचं पुस्तकांचं हॉटेल आणि भीमाबाई जोंधळे यांच्यावर विविध वृत्तपत्रे, मासिके आणि पुस्तकांत प्रसिद्ध झालेले लेख.",
  path: "/articles/",
});

// Static HTML only: thumbnails are small and lazy, full scans load only when tapped.
export default function Articles() {
  return (
    <div className="wrap">
      <PageHead kicker="Articles" title="प्रसिद्ध झालेले लेख" lead="लेख वाचण्यासाठी फोटोवर टॅप करा." />
      <Lightbox>
      <div className="article-grid">
        {articles.map((a, i) => (
          <article className="card article-card" key={a.date + a.publication}>
            {a.thumb && (
              <a href={a.pages[0]} data-lightbox={a.pages.join(",")} data-title={a.title || a.publication} className="article-card__img" aria-label={`${a.title || a.publication} — लेख उघडा`}>
                <img src={a.thumb.src} width={a.thumb.w} height={a.thumb.h} alt={a.title || a.publication}
                  loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                {a.pages.length > 1 && <span className="article-card__pages">{a.pages.length} पाने</span>}
              </a>
            )}
            <div className="card__body">
              <p className="card__meta"><span>{a.publication}</span><time dateTime={a.date}>{a.dateLabel}</time></p>
              <h2 className="article-card__title">{a.title || "भीमाबाई जोंधळे यांच्यावरील लेख"}</h2>
              <p className="article-card__by">{a.author}</p>
              {a.pages?.length > 1 && (
                <p className="article-card__links">
                  पाने: {a.pages.map((p, n) => <a key={p} href={p} data-lightbox={a.pages.join(",")} data-index={n} data-title={a.title || a.publication}>{n + 1}</a>)}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      </Lightbox>
    </div>
  );
}
