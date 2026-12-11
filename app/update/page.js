import Icon from "@/components/Icon";
import PostCard from "@/components/PostCard";
import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { site } from "@/data/site";
import { updates } from "@/data/collections";

export const metadata = pageMeta({
  title: "Latest Updates & Events",
  description: "आजीचं पुस्तकांचं हॉटेल — Instagram वरील ताज्या घडामोडी, कार्यक्रम आणि फोटो.",
  path: "/update/",
});

export default function Updates() {
  const list = [...updates].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="wrap">
      <PageHead kicker="Updates" title="ताज्या घडामोडी" />

      <section className="insta" aria-labelledby="insta-t">
        <div className="insta__head">
          <h2 id="insta-t"><Icon name="instagram" size={22} /> @{site.instagram.handle}</h2>
          <a className="btn btn--primary" href={site.instagram.url} target="_blank" rel="noopener noreferrer">फॉलो करा</a>
        </div>
        {/* Instagram's own profile embed: always shows the latest posts, no API key or rebuild needed. */}
        <iframe className="insta__feed" src={`${site.instagram.url}embed/`} title={`@${site.instagram.handle} Instagram posts`}
          loading="lazy" scrolling="no" />
      </section>

      {list.length > 0 && (
        <div className="stack" style={{ marginTop: 24 }}>{list.map((u) => <PostCard key={u.id} post={u} base="/update/" />)}</div>
      )}
    </div>
  );
}
