"use client";
import { useEffect, useState } from "react";

// Marathi ⇄ English via Google's website translator. Nothing is loaded until a visitor picks English;
// the choice lives in Google's own `googtrans` cookie, so it carries across pages.
const COOKIE = "googtrans";
const EN = "/mr/en";

const isEnglish = () => document.cookie.split("; ").some((c) => c === `${COOKIE}=${EN}`);

function setCookie(value) {
  const host = location.hostname;
  const expire = value ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  // Google may also write the cookie on the bare domain, so set/clear both.
  for (const domain of ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`]) {
    document.cookie = `${COOKIE}=${value || ""}; path=/${domain}${expire}`;
  }
}

// Google Translate wraps text nodes in <font> tags; React then fails when it removes or inserts
// nodes it no longer owns (facebook/react#11538). Make those calls tolerant while English is on.
function guardReactDom() {
  if (Node.prototype.__gtGuard) return;
  Node.prototype.__gtGuard = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return remove.call(this, child);
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (node, ref) {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref);
  };
}

function loadTranslator() {
  if (window.__gtLoaded) return;
  window.__gtLoaded = true;
  guardReactDom();
  window.googleTranslateElementInit = () => {
    // eslint-disable-next-line no-undef
    new google.translate.TranslateElement({ pageLanguage: "mr", includedLanguages: "en", autoDisplay: false }, "gt-el");
  };
  const s = document.createElement("script");
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export default function LangToggle() {
  const [english, setEnglish] = useState(false);

  useEffect(() => {
    if (isEnglish()) { setEnglish(true); loadTranslator(); }
  }, []);

  function toggle() {
    if (english) {
      setCookie(null);
      location.reload(); // cleanest way back to the untouched Marathi page
    } else {
      setCookie(EN);
      setEnglish(true);
      loadTranslator();
    }
  }

  return (
    <>
      <button type="button" className="lang-btn notranslate" translate="no" onClick={toggle}
        aria-label={english ? "मराठीत वाचा" : "Read in English"} lang={english ? "mr" : "en"}>
        {english ? "मराठी" : "English"}
      </button>
      <div id="gt-el" hidden />
    </>
  );
}
