import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, Phone, X } from "lucide-react";
import { clinic, pages, phone, whatsapp } from "@/data/clinic";
import { useSite } from "./ui";

function WhatsAppIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.04 1a10.94 10.94 0 0 0-9.5 16.37L1 23l5.77-1.51A10.95 10.95 0 1 0 12.04 1Zm0 1.91a9.04 9.04 0 1 1-4.68 16.78l-.34-.2-3.32.87.89-3.23-.22-.36A9.04 9.04 0 0 1 12.04 2.91Z"
      />
      <path d="M8.5 6.96c.25 0 .48.04.65.47l1 2.4c.1.24.07.45-.1.69l-.78.97c-.15.17-.15.36-.04.55a8.3 8.3 0 0 0 3.93 3.35c.26.11.43.09.58-.1l1.15-1.4c.17-.2.36-.25.61-.15l2.45 1.16c.26.12.32.25.31.49-.03 1.4-.64 2.14-1.99 2.58-1.28.42-3.14-.2-4.72-1.07C9 15.48 6.1 12.15 6.1 9.85c0-1.23.55-2.08 1.25-2.67.26-.23.61-.22 1.15-.22Z" />
    </svg>
  );
}

export function QuickContact() {
  const { t, lang, page, link } = useSite();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="quick-contact" ref={root}>
      <button
        ref={toggle}
        className="contact-toggle"
        aria-label={
          open
            ? t("Close contact options", "संपर्क विकल्प बंद करें")
            : t("WhatsApp, appointment or call", "व्हाट्सऐप, अपॉइंटमेंट या कॉल")
        }
        aria-expanded={open}
        aria-controls="contact-options"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <WhatsAppIcon />}
      </button>
      <div id="contact-options" hidden={!open}>
        <div className="contact-info">
          <strong>{clinic.name[lang]}</strong>
          <span>{clinic.phone}</span>
        </div>
        <a
          href={
            page === "appointment" ? "#appointment-form" : link("appointment")
          }
          onClick={() => setOpen(false)}
        >
          <CalendarDays />
          {pages.appointment[lang]}
          <ArrowUpRight />
        </a>
        <a href={phone} onClick={() => setOpen(false)}>
          <Phone />
          {t("Call now", "अभी कॉल करें")}
          <ArrowUpRight />
        </a>
        <a
          href={whatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          <WhatsAppIcon />
          {t("Chat on WhatsApp", "व्हाट्सऐप पर बात करें")}
          <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
