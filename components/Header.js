"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Icon from "./Icon";
import LangToggle from "./LangToggle";
import { nav, site } from "@/data/site";

const isActive = (path, href) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Header() {
  const path = usePathname();
  const drawer = useRef(null);

  useEffect(() => drawer.current?.close(), [path]);

  return (
    <header className="header">
      <div className="header__bar">
        <Link href="/" className="brand" aria-label={`${site.nameMr} — Home`}>
          <img src="/images/logo.webp" width="48" height="39" alt="" className="brand__icon" />
          <img src="/images/wordmark.webp" width="150" height="26" alt={site.nameMr} className="brand__word" />
        </Link>
        <LangToggle />
        <a href={`tel:${site.phone}`} className="icon-btn" aria-label="हॉटेलला फोन करा">
          <Icon name="phone" />
        </a>
        <button type="button" className="icon-btn" aria-label="मेनू उघडा" aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}>
          <Icon name="menu" />
        </button>
      </div>

      <dialog ref={drawer} className="drawer" aria-label="साइट मेनू"
        onClick={(e) => e.target === drawer.current && drawer.current.close()}>
        <div className="drawer__panel">
          <div className="drawer__top">
            <img src="/images/wordmark.webp" width="150" height="26" alt={site.nameMr} />
            <button type="button" className="icon-btn" aria-label="मेनू बंद करा" onClick={() => drawer.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Primary">
            <ul className="drawer__list">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined}>
                    {n.label}
                    <Icon name="arrow" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="drawer__cta">
            <a className="btn btn--primary" href={`tel:${site.phone}`}><Icon name="phone" size={18} /> फोन करा</a>
            <a className="btn btn--ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> व्हॉट्सअ‍ॅप</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
