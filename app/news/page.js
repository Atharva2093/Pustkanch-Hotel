import Lightbox from "@/components/Lightbox";
import { PageHead } from "@/components/ui";
import { formatDate, pageMeta } from "@/lib/meta";
import { news } from "@/data/news";

export const metadata = pageMeta({
  title: "News – Bhimabai Jondhale's Reading Movement",
  description: "आजीचं पुस्तकांचं हॉटेल आणि भीमाबाई जोंधळे यांच्या वाचन चळवळीबद्दल प्रसिद्ध झालेल्या बातम्या.",
  path: "/news/",
  image: news[0]?.image.src,
});

export default function News() {
  return (
    <div className="wrap">
      <PageHead kicker="News" title="बातम्या" lead="प्रसिद्ध झालेल्या काही बातम्या. पूर्ण बातमी वाचण्यासाठी फोटोवर टॅप करा." />
      <Lightbox>
      <div className="news-grid">
        {news.map((n, i) => (
          <article className="card news-card" key={n.id}>
            <a href={n.image.src} data-lightbox={n.image.src} data-title={n.title} aria-label={`${n.title} — पूर्ण बातमी उघडा`}>
              <img src={n.image.src} width={n.image.w} height={n.image.h} alt={n.title}
                loading={i < 2 ? "eager" : "lazy"} decoding="async"
                style={{ aspectRatio: `${n.image.w} / ${n.image.h}` }} />
            </a>
            <div className="card__body">
              {(n.paper || n.date) && (
                <p className="card__meta">
                  {n.paper && <span>{n.paper}</span>}
                  {n.date && <time dateTime={n.date}>{formatDate(n.date)}</time>}
                </p>
              )}
              <h2 className="news-card__title">{n.title}</h2>
            </div>
          </article>
        ))}
      </div>
      </Lightbox>
    </div>
  );
}
