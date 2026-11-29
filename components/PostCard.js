import Link from "next/link";
import Icon from "./Icon";
import ShareButton from "./ShareButton";
import { formatDate } from "@/lib/meta";

// Update card. `full` renders the detail-page version.
export default function PostCard({ post, base, full = false }) {
  const path = `${base}${post.id}/`;
  const Title = full ? "h1" : "h2";
  return (
    <article className="card">
      {post.image && <img src={post.image} alt="" width="900" height="675" loading={full ? "eager" : "lazy"} />}
      <div className="card__body">
        <div className="card__meta">
          <span><Icon name="calendar" size={15} /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
        </div>
        <Title style={{ fontSize: full ? "1.6rem" : "1.25rem", marginBottom: 8 }}>
          {full ? post.title : <Link href={path} style={{ color: "inherit", textDecoration: "none" }}>{post.title}</Link>}
        </Title>
        <p className={full ? "" : "clamp"} style={{ whiteSpace: "pre-line" }}>{post.description}</p>
        <div className="card__actions">
          {post.image && (
            <a className="btn btn--ghost" href={post.image} download><Icon name="download" size={18} /> Download</a>
          )}
          {!full && <Link className="btn btn--ghost" href={path}>Read more</Link>}
          <ShareButton path={path} title={post.title} />
        </div>
      </div>
    </article>
  );
}
