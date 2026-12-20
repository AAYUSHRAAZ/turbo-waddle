import { useEffect, useState, type FormEvent } from "react";
import {
  Phone,
  Copy,
  Plus,
  Check,
  ArrowUpRight,
  Mail,
  MessageCircle,
} from "lucide-react";
import { clinic, bi, pages, phone, whatsapp, routes } from "@/data/clinic";
import { services } from "@/data/collection";
import { faq } from "@/data/faq";
import { Label, TextLink, useSite } from "./ui";
import { Brand } from "./Header";
import { Plate } from "./Plate";

function indiaTime() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date());
  const { year, month, day, hour, minute } = Object.fromEntries(
    parts.map((v) => [v.type, v.value]),
  );
  return { today: [year, month, day].join("-"), now: hour + ":" + minute };
}

export function Appointment() {
  const { t, lang } = useSite();
  const [errors, update] = useState<Record<string, string>>({});
  const [min, setMin] = useState("");
  const [service, setService] = useState("");
  const options = [
    ...services,
    { id: "consultation", name: bi("Consultation with ", "परामर्श — ") },
  ];
  useEffect(() => {
    setMin(indiaTime().today);
    setService(new URLSearchParams(location.search).get("service") || "");
  }, []);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = new FormData(form);
    const field = (name: string) => String(values.get(name) || "").trim();
    const name = field("name"),
      mobile = field("mobile").replace(/[\s()-]/g, ""),
      date = field("date"),
      time = field("time");
    const { today, now } = indiaTime();
    const issues: Record<string, string> = {};
    if (!/\p{L}/u.test(name) || name.length < 2 || /[\d<>]/.test(name))
      issues.name = t("Enter your full name.", "अपना पूरा नाम लिखें।");
    if (!/^(?:(?:\+?91)|0)?[6-9]\d{9}$/.test(mobile))
      issues.mobile = t(
        "Enter a valid 10-digit Indian mobile number.",
        "भारत का सही 10 अंकों का मोबाइल नंबर लिखें।",
      );
    if (!date || date < today || date.length !== 10)
      issues.date = t(
        "Choose today or a later date.",
        "आज या उसके बाद की तारीख चुनें।",
      );
    if (!time || (date === today && time <= now))
      issues.time = t(
        "Choose a future time in India.",
        "भारत के समय के अनुसार आगे का समय चुनें।",
      );
    const selected = options.find((o) => o.id === field("service"));
    if (!selected) issues.service = t("Choose a service.", "सेवा चुनें।");
    update(issues);
    if (Object.keys(issues).length || !selected) {
      const target = form.elements.namedItem(
        Object.keys(issues)[0],
      ) as HTMLElement;
      requestAnimationFrame(() => target.focus());
      return;
    }
    const when = new Date(date + "T" + time + ":00+05:30");
    const locale = lang === "hi" ? "hi-IN" : "en-IN";
    const day = when.toLocaleDateString(locale, {
      dateStyle: "long",
      timeZone: "Asia/Kolkata",
    });
    const hour = when.toLocaleTimeString(locale, {
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
      hour12: true,
    });
    const choice =
      selected.name[lang] +
      (service === "consultation" ? clinic.doctor[lang] : "");
    const message = t(
      `Hello Sitamarhi Eye Care,\n\nI would like to request an appointment.\n\nName: ${name}\nMobile: ${mobile}\nPreferred Date: ${day}\nPreferred Time: ${hour} IST\nService: ${choice}\n\nPlease confirm availability.\n\nThank you.`,
      `नमस्ते सीतामढ़ी आई केयर,\n\nमुझे अपॉइंटमेंट चाहिए।\n\nनाम: ${name}\nमोबाइल: ${mobile}\nतारीख: ${day}\nसमय: ${hour} IST\nसेवा: ${choice}\n\nकृपया उपलब्धता की पुष्टि करें।\n\nधन्यवाद।`,
    );
    window.location.assign(whatsapp(message));
  }
  function props(name: string) {
    return {
      name,
      id: name,
      required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? "error-" + name : undefined,
    };
  }
  function row(id: string, label: string, child: React.ReactNode) {
    return (
      <div className={"field " + id}>
        <label htmlFor={id}>{label}</label>
        {child}
        {errors[id] && (
          <span role="alert" id={"error-" + id}>
            {errors[id]}
          </span>
        )}
      </div>
    );
  }
  return (
    <section className="section ivory">
      <div className="wrap split appointment">
        <div>
          <Label>{clinic.name[lang]}</Label>
          <h1>
            {t("Request an ", "अपॉइंटमेंट के लिए ")}
            <em>{t("appointment.", "अनुरोध करें।")}</em>
          </h1>
          <p>
            {t(
              "Choose a preferred date and time. Review and send your request in WhatsApp. Your visit is booked only when the clinic confirms it.",
              "अपनी पसंद की तारीख और समय चुनें। व्हाट्सऐप पर संदेश जाँचकर भेजें। क्लिनिक की पुष्टि के बाद ही अपॉइंटमेंट तय होगा।",
            )}
          </p>
          <a className="textlink" href={phone}>
            <Phone size={18} />
            {t("Call Now", "अभी कॉल करें")} &nbsp; {clinic.phone}
          </a>
        </div>
        <form id="appointment-form" tabIndex={-1} noValidate onSubmit={submit}>
          {row(
            "name",
            t("Full Name", "पूरा नाम"),
            <input {...props("name")} autoComplete="name" maxLength={80} />,
          )}
          {row(
            "mobile",
            t("Mobile Number", "मोबाइल नंबर"),
            <input
              {...props("mobile")}
              type="tel"
              autoComplete="tel"
              maxLength={18}
            />,
          )}
          {row(
            "date",
            t("Preferred Date", "पसंदीदा तारीख"),
            <input {...props("date")} type="date" min={min} />,
          )}
          {row(
            "time",
            t("Preferred Time (IST)", "पसंदीदा समय (IST)"),
            <input {...props("time")} type="time" />,
          )}
          {row(
            "service",
            t("Service Required", "सेवा"),
            <select
              {...props("service")}
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">{t("Select a service", "सेवा चुनें")}</option>
              {options.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name[lang]}
                  {s.id === "consultation" ? clinic.doctor[lang] : ""}
                </option>
              ))}
            </select>,
          )}
          <button className="btn" type="submit">
            {t("Send Appointment Request", "अपॉइंटमेंट का अनुरोध भेजें")}
            <ArrowUpRight size={18} />
          </button>
          <small>
            {t(
              "Opens WhatsApp with the details above.",
              "ऊपर की जानकारी के साथ व्हाट्सऐप खुलेगा।",
            )}
          </small>
        </form>
      </div>
    </section>
  );
}

export function FAQ() {
  const { lang, t, link } = useSite();
  const [active, set] = useState(-1);
  return (
    <section className="section faq">
      <div className="wrap split">
        <div>
          <Label>{t("Common questions", "अक्सर पूछे जाने वाले सवाल")}</Label>
          <h2>
            {t("Before your ", "आने से ")}
            <em>{t("visit.", "पहले।")}</em>
          </h2>
        </div>
        <div className="rows">
          {faq.map(([q, a, dest], i) => {
            const internal = dest === "appointment" || dest === "eyewear";
            return (
              <div
                key={i}
                className={"row " + (active === i ? "expanded" : "")}
              >
                <h3>
                  <button
                    aria-expanded={active === i}
                    aria-controls={"answer-" + i}
                    onClick={() => set(active === i ? -1 : i)}
                  >
                    {q[lang]}
                    <Plus />
                  </button>
                </h3>
                <div
                  id={"answer-" + i}
                  className="collapse"
                  inert={active !== i}
                >
                  <div>
                    <p>{a[lang]}</p>
                    {dest && (
                      <TextLink href={internal ? link(dest) : dest}>
                        {internal
                          ? pages[dest][lang]
                          : dest === phone
                            ? clinic.phone
                            : dest === clinic.maps
                              ? t("Get Directions", "रास्ता देखें")
                              : t("WhatsApp", "व्हाट्सऐप करें")}
                      </TextLink>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t, lang, page } = useSite();
  const Heading = page === "contact" ? "h1" : "h2";
  const [copied, set] = useState(false);
  const [map, setMap] = useState(false);
  const address = clinic.address[lang] + " " + clinic.landmark[lang];
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      set(true);
      setTimeout(() => set(false), 2500);
    } catch {
      window.prompt(t("Copy this address", "यह पता कॉपी करें"), address);
    }
  }
  return (
    <section className="section contact blue">
      <div className="wrap">
        <Label>{t("Location & contact", "पता और संपर्क")}</Label>
        <Heading>
          {t("Visit us in ", "हमसे मिलें ")}
          <em>{t("Sitamarhi.", "सीतामढ़ी में।")}</em>
        </Heading>
        <div className="split">
          <div className="address">
            <h3>{clinic.landmark[lang]}</h3>
            <p>{clinic.address[lang]}</p>
            <div className="actions">
              <a
                className="btn"
                href={clinic.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Get Directions", "रास्ता देखें")}
                <ArrowUpRight size={18} />
              </a>
              <button className="copy" onClick={copy} aria-live="polite">
                {copied ? <Check /> : <Copy />}
                {copied
                  ? t("Copied", "कॉपी हो गया")
                  : t("Copy address", "पता कॉपी करें")}
              </button>
            </div>
            <div className="channel">
              <a href={phone}>
                <Phone />
                {clinic.phone}
              </a>
              <a href={whatsapp()}>
                <MessageCircle />
                {t("WhatsApp", "व्हाट्सऐप करें")}
              </a>
              <a href={"mailto:" + clinic.email}>
                <Mail />
                {clinic.email}
              </a>
            </div>
            <p>
              {clinic.hours?.[lang] ??
                t(
                  "Please call to confirm today's timings.",
                  "आज का समय जानने के लिए कृपया कॉल करें।",
                )}
            </p>
          </div>
          <div className="map">
            <div>
              {map ? (
                <iframe
                  loading="lazy"
                  title={t("Clinic map", "क्लिनिक का नक्शा")}
                  src={
                    "https://maps.google.com/maps?q=" +
                    encodeURIComponent(clinic.mapQuery) +
                    "&hl=" +
                    lang +
                    "&z=16&output=embed"
                  }
                  allowFullScreen
                />
              ) : (
                <Plate
                  id="clinic-exterior"
                  name={bi("Clinic exterior", "क्लिनिक का बाहरी दृश्य")}
                  priority={page === "contact"}
                />
              )}
            </div>
            <button
              className="textlink"
              aria-pressed={map}
              onClick={() => setMap(!map)}
            >
              {map
                ? t("Show clinic exterior", "क्लिनिक देखें")
                : t("Show Google Map", "गूगल मैप देखें")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  const { link, t, lang } = useSite();
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Brand />
            <p>{clinic.tagline[lang]}</p>
            <p>
              {t(
                "Eye examinations, vision testing and eyewear on Hospital Road, Sitamarhi.",
                "हॉस्पिटल रोड, सीतामढ़ी में आँखों की जाँच, नज़र की जाँच और चश्मे।",
              )}
            </p>
          </div>
          <div>
            <h2>{t("Quick links", "ज़रूरी लिंक")}</h2>
            {routes
              .filter((p) => !["privacy", "services", "eyewear"].includes(p))
              .map((p) => (
                <a key={p} href={link(p)}>
                  {pages[p][lang]}
                </a>
              ))}
          </div>
          <div>
            <h2>{pages.services[lang]}</h2>
            {services.map((s, i) => (
              <a
                key={s.id}
                href={
                  i < 3
                    ? link("services") + "?service=" + s.id
                    : link("eyewear")
                }
              >
                {s.name[lang]}
              </a>
            ))}
          </div>
          <div>
            <h2>{pages.contact[lang]}</h2>
            <a href={phone}>{clinic.phone}</a>
            <a href={"mailto:" + clinic.email}>{clinic.email}</a>
            <p>{clinic.address[lang]}</p>
            <TextLink href={clinic.maps}>
              {t("Get Directions", "रास्ता देखें")}
            </TextLink>
            {clinic.socials.map((s) => (
              <a key={s.url} href={s.url}>
                {s.name}
              </a>
            ))}
          </div>
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {clinic.name[lang]}
          </span>
          <a href={link("privacy")}>{pages.privacy[lang]}</a>
        </div>
      </div>
    </footer>
  );
}
