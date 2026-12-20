import {
  useEffect,
  useState,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowUpRight, MessageCircle, Plus, Move } from "lucide-react";
import { bi, clinic, whatsapp } from "@/data/clinic";
import { services, products } from "@/data/collection";
import {
  Arrows,
  Dialog,
  Label,
  useSlides,
  TextLink,
  Title,
  useSite,
} from "./ui";
import { Plate } from "./Plate";

export function Services() {
  const { lang, t, link, page } = useSite();
  const [selected, select, visited] = useSlides();
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("service");
    const index = services.findIndex((s) => s.id === id);
    if (index >= 0) select(index);
  }, []);
  const [collapsed, collapse] = useState(false);
  const active = services[selected];
  return (
    <section className="section services">
      <div className="wrap">
        <Label>{t("Eye care services", "आँखों की देखभाल")}</Label>
        <Title>
          {t("How can we ", "हम आपकी ")}
          <em>{t("help you?", "क्या मदद करें?")}</em>
        </Title>
        <div className="split">
          <div className="service-art">
            {services.map(
              (s, i) =>
                visited.includes(i) && (
                  <div
                    key={s.id}
                    aria-hidden={selected !== i}
                    className={selected === i ? "selected" : ""}
                  >
                    <Plate
                      id={s.id}
                      name={s.name}
                      priority={page === "services" && i === 0}
                    />
                  </div>
                ),
            )}
          </div>
          <div className="rows">
            {services.map((s, i) => (
              <div
                key={s.id}
                className={
                  "row " + (i === selected && !collapsed ? "expanded" : "")
                }
              >
                <h3>
                  <button
                    aria-expanded={selected === i && !collapsed}
                    aria-controls={"service-" + i}
                    onClick={() => {
                      collapse(selected === i && !collapsed);
                      select(i);
                    }}
                  >
                    <small>0{i + 1}</small>
                    {s.name[lang]}
                    <Plus />
                  </button>
                </h3>
                <div
                  id={"service-" + i}
                  className="collapse"
                  inert={i !== selected || collapsed}
                >
                  <div>
                    <div className="service-inline">
                      {active === s && (
                        <Plate id={s.id} name={s.name} ratio="16/10" />
                      )}
                    </div>
                    <p>{s.description[lang]}</p>
                    <TextLink href={link("appointment") + "?service=" + s.id}>
                      {t("Request an appointment", "अपॉइंटमेंट लें")}
                    </TextLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Eyewear() {
  const { lang, t, page } = useSite();
  const [selected, select, visited] = useSlides();
  const [modal, setModal] = useState(false);
  const p = products[selected];
  const enquiry = whatsapp(
    t(
      "Hello Sitamarhi Eye Care, I am interested in your " +
        p.name.en +
        " collection. Could you please share availability and pricing?",
      "नमस्ते सीतामढ़ी आई केयर, मुझे आपके " +
        p.name.hi +
        " पसंद हैं। कृपया इनकी उपलब्धता और कीमत बताएँ।",
    ),
  );
  const cta = (
    <a className="btn" href={enquiry} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={19} />
      {t("Enquire on WhatsApp", "व्हाट्सऐप पर पूछें")}
    </a>
  );
  function tabKeys(e: KeyboardEvent<HTMLButtonElement>) {
    const n = products.length;
    const i = (
      {
        ArrowLeft: (selected + n - 1) % n,
        ArrowRight: (selected + 1) % n,
        Home: 0,
        End: n - 1,
      } as Record<string, number>
    )[e.key];
    if (i === undefined) return;
    e.preventDefault();
    select(i);
    document.getElementById("tab-" + i)?.focus();
  }
  return (
    <section className="section eyewear ivory">
      <div className="wrap">
        <Label>{t("Eyewear collection", "चश्मों का संग्रह")}</Label>
        <Title>
          {t("Find a frame that ", "अपनी पसंद का ")}
          <em>{t("feels like you.", "फ्रेम चुनें।")}</em>
        </Title>
        <p>
          {t(
            "Explore different shapes, finishes and styles for your everyday look.",
            "रोज़ पहनने के लिए अलग-अलग आकार, रंग और डिज़ाइन देखें।",
          )}
        </p>
        <div role="tablist" aria-label={t("Frame styles", "फ्रेम के प्रकार")}>
          {products.map((item, i) => (
            <button
              id={"tab-" + i}
              key={item.id}
              role="tab"
              tabIndex={selected === i ? 0 : -1}
              aria-selected={selected === i}
              aria-controls="showcase"
              onClick={() => select(i)}
              onKeyDown={tabKeys}
            >
              {item.category[lang]}
            </button>
          ))}
        </div>
        <div
          id="showcase"
          role="tabpanel"
          aria-labelledby={"tab-" + selected}
          className="split"
        >
          <div className="product-art">
            {products.map(
              (item, i) =>
                visited.includes(i) && (
                  <div
                    aria-hidden={i !== selected}
                    key={item.id}
                    className={selected === i ? "selected" : ""}
                  >
                    <Plate
                      id={item.id}
                      name={item.name}
                      ratio="1"
                      priority={page === "eyewear" && i === 0}
                    />
                  </div>
                ),
            )}
          </div>
          <div key={p.id} className="enter">
            <Label>{p.category[lang]}</Label>
            <h3>{p.name[lang]}</h3>
            <p>{p.description[lang]}</p>
            <div className="actions">
              {cta}
              <button className="textlink" onClick={() => setModal(true)}>
                {t("View Details", "विवरण देखें")}
                <ArrowUpRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
      {modal && (
        <Dialog label={p.name[lang]} close={() => setModal(false)}>
          <Plate id={p.id} name={p.name} ratio="1.65" caption={false} />
          <div className="detail-copy">
            <h3>{p.name[lang]}</h3>
            <p>{p.detail[lang]}</p>
            {cta}
          </div>
        </Dialog>
      )}
    </section>
  );
}

export function Focus() {
  const { t } = useSite();
  const lens = useRef<HTMLDivElement>(null);
  const pos = useRef([59, 50]);
  function set(x: number, y: number) {
    const el = lens.current!;
    const clamp = (v: number) => Math.min(100, Math.max(0, v));
    pos.current = [clamp(x), clamp(y)];
    el.style.setProperty("--x", pos.current[0] + "%");
    el.style.setProperty("--y", pos.current[1] + "%");
  }
  function point(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    set(
      ((e.clientX - r.left) / r.width) * 100,
      ((e.clientY - r.top) / r.height) * 100,
    );
  }
  const instructions = t(
    "Drag the lens or use the arrow keys.",
    "लेंस खींचें या तीर वाली कुंजियों का इस्तेमाल करें।",
  );
  const river = bi("Riverside illustration", "नदी के किनारे का चित्र");
  return (
    <section className="section focus">
      <div className="wrap">
        <h2>
          {t("Discover the difference in ", "बदलता ")}
          <em>{t("focus.", "फ़ोकस देखें।")}</em>
        </h2>
        <div
          ref={lens}
          tabIndex={0}
          role="application"
          aria-label={instructions}
          className="landscape"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            point(e);
          }}
          onPointerMove={(e) => {
            if (
              e.currentTarget.hasPointerCapture(e.pointerId) ||
              e.pointerType === "mouse"
            )
              point(e);
          }}
          onKeyDown={(e) => {
            const delta = (
              {
                ArrowUp: [0, -5],
                ArrowDown: [0, 5],
                ArrowLeft: [-4, 0],
                ArrowRight: [4, 0],
              } as Record<string, number[]>
            )[e.key];
            if (delta) {
              e.preventDefault();
              set(pos.current[0] + delta[0], pos.current[1] + delta[1]);
            }
          }}
        >
          <Plate id="river" name={river} caption={false} />
          <span className="sharp" aria-hidden="true">
            <Plate id="river" name={river} caption={false} />
          </span>
          <span className="rim">
            <Move />
          </span>
        </div>
        <div className="notes">
          <span>{instructions}</span>
          <span>
            {t(
              "An illustration only. This is not an eye test.",
              "यह केवल एक चित्र है। यह आँखों की जाँच नहीं है।",
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
export function Reviews() {
  const { t, lang } = useSite();
  const [index, set] = useState(0);
  const reviews = clinic.reviews;
  return (
    <section className="reviews">
      <div className="wrap">
        {reviews.length > 0 && (
          <figure aria-live="polite">
            <blockquote>“{reviews[index].quote[lang]}”</blockquote>
            <figcaption>{reviews[index].author[lang]}</figcaption>
            {reviews.length > 1 && (
              <Arrows
                move={(step) =>
                  set((index + step + reviews.length) % reviews.length)
                }
              />
            )}
          </figure>
        )}
        <TextLink href={clinic.maps}>
          {t("Read patient reviews on Google", "गूगल पर मरीज़ों की राय पढ़ें")}
        </TextLink>
      </div>
    </section>
  );
}
