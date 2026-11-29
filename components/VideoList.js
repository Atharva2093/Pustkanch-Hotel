"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { formatDate } from "@/lib/meta";

const PAGE = 9;

// One YouTube card: only the thumbnail loads; the player loads when the visitor taps play.
function Video({ v }) {
  const [playing, setPlaying] = useState(false);
  const label = v.title || v.channel;
  const src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;

  return (
    <article className="card video-card">
      <div className="video-frame">
        {playing ? (
          <iframe src={src} title={label} loading="lazy" allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" />
        ) : (
          <button type="button" className="video-play" onClick={() => setPlaying(true)} aria-label={`Play: ${label}`}>
            <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} width="480" height="360" alt="" loading="lazy" decoding="async" />
            <span className="video-play__btn" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="card__body">
        <p className="card__meta">
          <span><Icon name="youtube" size={15} /> {v.channel}</span>
          {v.date && <time dateTime={v.date}>{formatDate(v.date)}</time>}
        </p>
        <h2 className="video-card__title">{label}</h2>
      </div>
    </article>
  );
}

// Renders the first PAGE videos, then adds PAGE more each time the sentinel scrolls into view.
export default function VideoList({ videos }) {
  const [count, setCount] = useState(PAGE);
  const sentinel = useRef(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setCount((c) => Math.min(c + PAGE, videos.length));
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [videos.length, count]);

  return (
    <>
      <div className="video-grid">
        {videos.slice(0, count).map((v) => <Video key={`${v.platform}-${v.id}`} v={v} />)}
      </div>
      {count < videos.length && (
        <div ref={sentinel} className="video-more">
          <button type="button" className="btn btn--ghost" onClick={() => setCount((c) => c + PAGE)}>आणखी व्हिडिओ ({videos.length - count})</button>
        </div>
      )}
    </>
  );
}
