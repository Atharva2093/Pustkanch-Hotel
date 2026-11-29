"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// Opens images in a modal on the same page. Wrap any list and mark links with
//   data-lightbox="/a.webp,/b.webp"  (one or more images, shown as pages)
//   data-title="Caption"   data-index="2" (optional: page to open first)
// The href stays a normal link, so it still works if JavaScript fails.
export default function Lightbox({ children }) {
  const dialog = useRef(null);
  const [view, setView] = useState(null); // { pages, i, title }

  function onClick(e) {
    const a = e.target.closest("a[data-lightbox]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; // let modifier-clicks open normally
    e.preventDefault();
    setView({ pages: a.dataset.lightbox.split(","), i: Number(a.dataset.index || 0), title: a.dataset.title || "" });
    dialog.current.showModal();
  }

  const go = (d) => setView((v) => v && { ...v, i: (v.i + d + v.pages.length) % v.pages.length });

  useEffect(() => {
    const el = dialog.current;
    const key = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    const closed = () => setView(null);
    el.addEventListener("keydown", key);
    el.addEventListener("close", closed);
    return () => { el.removeEventListener("keydown", key); el.removeEventListener("close", closed); };
  }, []);

  const multi = view?.pages.length > 1;

  return (
    <div onClick={onClick}>
      {children}
      <dialog ref={dialog} className="lightbox" aria-label={view?.title || "Image"}
        onClick={(e) => (e.target === dialog.current || e.target.classList.contains("lightbox__stage")) && dialog.current.close()}>
        {view && (
          <div className="lightbox__inner">
            <div className="lightbox__bar">
              <p>{view.title}{multi && <span> · पान {view.i + 1}/{view.pages.length}</span>}</p>
              <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current.close()}>
                <Icon name="close" />
              </button>
            </div>
            <div className="lightbox__stage">
              {/* key gives each page a fresh <img>, so the previous page never lingers while the next one loads */}
              <img key={view.pages[view.i]} src={view.pages[view.i]} alt={view.title} decoding="async" />
            </div>
            {multi && (
              <div className="lightbox__nav">
                <button type="button" className="btn btn--ghost" onClick={() => go(-1)} aria-label="Previous page">‹ मागील</button>
                <button type="button" className="btn btn--ghost" onClick={() => go(1)} aria-label="Next page">पुढील ›</button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
