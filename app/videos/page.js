import Icon from "@/components/Icon";
import VideoList from "@/components/VideoList";
import { PageHead } from "@/components/ui";
import { JsonLd, pageMeta } from "@/lib/meta";
import { site } from "@/data/site";
import { videos as curated } from "@/data/videos";
import { channelUploads, mergeVideos } from "@/lib/youtube";

export const metadata = pageMeta({
  title: "Videos – BBC, Loksatta & News Features",
  description: "आजीचं पुस्तकांचं हॉटेल आणि भीमाबाई जोंधळे यांच्यावरील बीबीसी, लोकसत्ता, महाराष्ट्र टाइम्स, साम टीव्ही आणि इतर व्हिडिओ.",
  path: "/videos/",
});

const ld = (videos) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: videos.map((v, i) => ({
    "@type": "VideoObject",
    position: i + 1,
    name: v.title,
    uploadDate: v.date,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    ...(v.channel && { author: { "@type": "Organization", name: v.channel } }),
  })),
});

export default async function Videos() {
  const videos = mergeVideos(await channelUploads(), curated);
  return (
    <div className="wrap">
      <JsonLd data={ld(videos)} />
      <PageHead kicker="Videos" title="व्हिडिओ" />
      <section className="channel" aria-labelledby="channel-t">
        <div>
          <p className="kicker">Our YouTube channel</p>
          <h2 id="channel-t">आमचे YouTube चॅनेल</h2>
          <p className="muted">चॅनेलवर नवीन व्हिडिओ आला की तो इथे आपोआप दिसतो.</p>
        </div>
        <a className="btn btn--primary" href={`${site.youtube.url}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
          <Icon name="youtube" size={18} /> Subscribe
        </a>
      </section>
      <VideoList videos={videos} />
      <p style={{ marginTop: 24 }}>
        <a className="btn btn--primary" href={site.youtube.url} target="_blank" rel="noopener noreferrer">
          <Icon name="youtube" size={18} /> YouTube चॅनेल
        </a>
      </p>
    </div>
  );
}
