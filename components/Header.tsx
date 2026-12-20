import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { clinic, pages, phone, routes, url, type Locale } from "@/data/clinic";
import { useSite } from "./ui";

export function Brand() {
  const { available, lang, link } = useSite();
  const [failed, setFailed] = useState(false);
  return (
    <a className="brand" href={link("")}>
      <img
        alt=""
        width="54"
        height="40"
        src={
          !failed && available.includes("logo")
            ? "/images/logo.png"
            : "/mark.svg"
        }
        onError={() => setFailed(true)}
      />
      {clinic.name[lang]}
    </a>
  );
}
export function Header() {
  const { lang, link, page, t } = useSite();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const [scroll, setScroll] = useState(false);
  const [bar, setBar] = useState(false);
  useEffect(() => {
    try {
      if (!page && lang === "en" && localStorage.getItem("language") === "hi")
        location.replace("/hi" + location.hash);
      else localStorage.setItem("language", lang);
    } catch {}
    const actions = document.querySelector(".hero-actions");
    function onScroll() {
      setScroll(window.scrollY > 8);
      setBar(
        actions
          ? actions.getBoundingClientRect().bottom < 72
          : window.scrollY > 160,
      );
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [lang, page]);
  function change(l: Locale) {
    try {
      localStorage.setItem("language", l);
    } catch {}
    location.assign(url(page, l) + location.search + location.hash);
  }
  const nav = routes.slice(0, 6);
  const navLinks = (mobile = false) =>
    (mobile ? [...nav, "doctor" as const] : nav).map((p) => (
      <a key={p} href={link(p)} aria-current={p === page ? "page" : undefined}>
        {pages[p][lang]}
      </a>
    ));
  return (
    <>
      <a className="skip" href="#main">
        {t("Skip to content", "मुख्य सामग्री पर जाएँ")}
      </a>
      <header
        className={(scroll ? "scrolled " : "") + (open ? "open" : "")}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            menu.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="header-inner">
          <Brand />
          <nav className="desktop">{navLinks()}</nav>
          <div className="tools">
            <div className="language">
              {(["en", "hi"] as const).map((l) => (
                <button
                  key={l}
                  lang={l}
                  aria-pressed={lang === l}
                  onClick={() => {
                    if (lang !== l) change(l);
                  }}
                >
                  {l === "en" ? (
                    <>
                      <span className="long">English</span>
                      <span className="short">EN</span>
                    </>
                  ) : (
                    "हिन्दी"
                  )}
                </button>
              ))}
            </div>
            <a className="btn book" href={link("appointment")}>
              {pages.appointment[lang]}
              <ArrowUpRight size={18} />
            </a>
            <button
              className="toggle"
              aria-label={t("Menu", "मेन्यू")}
              aria-expanded={open}
              aria-controls="mobile-nav"
              ref={menu}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav id="mobile-nav" inert={!open}>
          {navLinks(true)}
          <div className="actions">
            <a href={phone}>
              <Phone size={18} />
              {t("Call Now", "अभी कॉल करें")}
            </a>
            <a className="btn" href={link("appointment")}>
              {pages.appointment[lang]}
            </a>
          </div>
        </nav>
      </header>
      {page !== "appointment" && (
        <div
          className={"mobilebar " + (bar && !open ? "visible" : "")}
          inert={!bar || open}
        >
          <a href={phone}>
            <Phone />
            {t("Call Now", "कॉल करें")}
          </a>
          <a href={clinic.maps}>
            <MapPin />
            {t("Directions", "रास्ता देखें")}
          </a>
          <a href={link("appointment")}>
            <CalendarDays />
            {pages.appointment[lang]}
          </a>
        </div>
      )}
    </>
  );
}
