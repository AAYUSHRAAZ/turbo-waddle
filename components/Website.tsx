"use client";
import { useEffect } from "react";
import { Phone, MapPin, CalendarDays, ArrowUpRight } from "lucide-react";
import { bi, clinic, details, pages, phone } from "@/data/clinic";
import { Optics } from "./Optics";
import { Context, Label, useSite, TextLink, Title, type Settings } from "./ui";
import { Plate } from "./Plate";
import { Gallery } from "./Gallery";
import { Header } from "./Header";
import { QuickContact } from "./QuickContact";
import { Services, Eyewear, Reviews, Focus } from "./Explore";
import { Appointment, FAQ, Contact, Footer } from "./Visit";

function Hero() {
  const { t, link } = useSite();
  return (
    <section className="hero">
      <div className="wrap">
        <div className="intro">
          <Label>
            {t("Eye Care & Optical Centre", "नेत्र जाँच एवं चश्मा केंद्र")} <b>•</b>{" "}
            {t("Sitamarhi, Bihar", "सीतामढ़ी, बिहार")}
          </Label>
          <h1>
            {t("See life", "आपकी आँखों की देखभाल,")}
            <br />
            {t("more ", "अब ")}
            <em>{t("clearly.", "आपके अपने शहर में।")}</em>
          </h1>
          <p>
            {t(
              "From your routine eye check-up to finding the right pair of glasses, discover personal eye care close to home in Sitamarhi.",
              "सीतामढ़ी आई केयर में आँखों की जाँच, चश्मे का नंबर और अपनी पसंद के फ्रेम की सुविधा पाएँ।",
            )}
          </p>
          <div className="actions hero-actions">
            <a className="btn" href={link("appointment")}>
              <CalendarDays size={20} />
              {t("Book an Appointment", "अपॉइंटमेंट लें")}
            </a>
            <TextLink href={clinic.maps}>
              {t("Get Directions", "रास्ता देखें")}
            </TextLink>
          </div>
          <div className="quick">
            <a href={phone}>
              <Phone />
              {clinic.phone}
            </a>
            <a href={clinic.maps}>
              <MapPin />
              {t("Hospital Road, Sitamarhi", "हॉस्पिटल रोड, सीतामढ़ी")}
            </a>
          </div>
        </div>
        <Optics />
      </div>
    </section>
  );
}
function About() {
  const { page, t, link } = useSite();
  return (
    <section className="section about blue">
      <div className="wrap split">
        <Plate
          id="clinic-interior"
          name={bi("Clinic interior", "क्लिनिक का अंदरूनी दृश्य")}
          ratio="16/10"
          priority={!!page}
        />
        <div>
          <Label>{t("Our clinic", "हमारा क्लिनिक")}</Label>
          <Title>
            {t("Eye care, ", "आँखों की देखभाल, ")}
            <em>{t("closer to home.", "घर के करीब।")}</em>
          </Title>
          <p>
            {t(
              "At Sitamarhi Eye Care on Hospital Road, we take time to listen. Tell us what you notice when you read, work or travel, and we’ll help you plan your visit.",
              "हॉस्पिटल रोड पर सीतामढ़ी आई केयर में हम पहले आपकी बात सुनते हैं। पढ़ते समय, काम करते हुए या सफ़र में आपको देखने में जो भी परेशानी हो, हमें बताएँ।",
            )}
          </p>
          <p>
            {t(
              "Have your eyes examined, check your spectacle power and try on frames at our optical centre, all in one visit.",
              "एक ही जगह आँखों और चश्मे के नंबर की जाँच करवाएँ और अपने लिए आरामदायक फ्रेम चुनें।",
            )}
          </p>
          <TextLink href={link(page ? "services" : "about")}>
            {page
              ? t("Explore our services", "हमारी सेवाएँ देखें")
              : t("Discover our clinic", "हमारे क्लिनिक को जानें")}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
function Doctor() {
  const { page, lang, t, link } = useSite();
  const Tag = page === "doctor" ? "h1" : "h2";
  return (
    <section className="section doctor blue">
      <div className="wrap split">
        <div>
          <Label>{pages.doctor[lang]}</Label>
          <Tag>
            {t("Meet ", "मिलिए ")}
            <em>{clinic.doctor[lang]}</em>
            {t("", " से")}
          </Tag>
          <p>
            {t(
              "A consultation starts with a conversation. Talk to Dr. Mishra about changes in your sight, your current glasses and what you need to see comfortably each day.",
              "डॉ. मिश्रा से अपनी नज़र में आए बदलाव, मौजूदा चश्मे और रोज़मर्रा में देखने से जुड़ी ज़रूरतों पर खुलकर बात करें।",
            )}
          </p>
          {page === "doctor" && (
            <p>
              {t(
                "If you wear glasses, bring them along with your last prescription. You can ask about your check-up and discuss your options before choosing a pair.",
                "अगर आप चश्मा पहनते हैं, तो उसे और अपना पुराना पर्चा साथ लाएँ। नया चश्मा चुनने से पहले जाँच और विकल्पों के बारे में पूछें।",
              )}
            </p>
          )}
          {details.map(
            ([label, value]) =>
              value && (
                <p key={label.en}>
                  <strong>{label[lang]}</strong> · {value[lang]}
                </p>
              ),
          )}
          <div className="actions">
            <a
              className="btn"
              href={link("appointment") + "?service=consultation"}
            >
              {t("Request a Consultation", "परामर्श लें")}
              <ArrowUpRight size={18} />
            </a>
            {page !== "doctor" && (
              <TextLink href={link("doctor")}>
                {t("Our Doctor", "हमारे डॉक्टर")}
              </TextLink>
            )}
          </div>
        </div>
        <Plate
          id="doctor-ritesh-mishra"
          name={bi("Dr. Ritesh Mishra — Portrait", "डॉ. रितेश मिश्रा — चित्र")}
          ratio="4/5"
          priority={page === "doctor"}
        />
      </div>
    </section>
  );
}
function Privacy() {
  const { lang, t } = useSite();
  return (
    <section className="section wrap privacy">
      <h1>{pages.privacy[lang]}</h1>
      <h2>{t("Your requests", "आपके अनुरोध")}</h2>
      <p>
        {t(
          "The appointment form prepares a message in your browser. This website does not store your form entries. Continuing passes your details to WhatsApp in a link, which may appear in your browsing history. Review and send the message there for the clinic to receive your request. Please leave out medical records and sensitive information.",
          "फ़ॉर्म आपके ब्राउज़र में संदेश बनाता है। यह वेबसाइट फ़ॉर्म की जानकारी सेव नहीं करती। आगे बढ़ने पर यह जानकारी लिंक में व्हाट्सऐप को मिलती है और ब्राउज़र के इतिहास में रह सकती है। क्लिनिक को अनुरोध भेजने के लिए वहाँ संदेश जाँचकर भेजें। मेडिकल रिकॉर्ड या संवेदनशील जानकारी न दें।",
        )}
      </p>
      <h2>{t("Language and external services", "भाषा और बाहरी सेवाएँ")}</h2>
      <p>
        {t(
          "We save your language choice on this device. Clear your browser’s site data to remove it. Google Maps loads when you choose to see the map or open directions. Google and WhatsApp handle information according to their own privacy policies.",
          "आपकी भाषा इसी डिवाइस में सेव होती है। इसे हटाने के लिए ब्राउज़र का साइट डेटा साफ़ करें। नक्शा या रास्ता चुनने पर गूगल मैप खुलता है। गूगल और व्हाट्सऐप अपनी गोपनीयता नीतियों के अनुसार जानकारी का इस्तेमाल करते हैं।",
        )}
      </p>
      <a className="textlink" href={"mailto:" + clinic.email}>
        {clinic.email}
      </a>
    </section>
  );
}
function Content() {
  const { page } = useSite();
  switch (page) {
    case "about":
      return (
        <>
          <About />
          <Doctor />
          <Reviews />
          <Contact />
        </>
      );
    case "services":
      return (
        <>
          <Services />
          <Focus />
          <FAQ />
        </>
      );
    case "doctor":
      return (
        <>
          <Doctor />
          <FAQ />
          <Contact />
        </>
      );
    case "eyewear":
      return (
        <>
          <Eyewear />
          <FAQ />
        </>
      );
    case "gallery":
      return (
        <>
          <Gallery />
          <Reviews />
          <Contact />
        </>
      );
    case "contact":
      return (
        <>
          <Contact />
          <FAQ />
        </>
      );
    case "appointment":
      return <Appointment />;
    case "privacy":
      return <Privacy />;
    default:
      return (
        <>
          <Hero />
          <About />
          <Services />
          <Doctor />
          <Eyewear />
          <Focus />
          <Gallery />
          <Reviews />
          <FAQ />
          <Contact />
        </>
      );
  }
}
export default function Website(settings: Settings) {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("waiting");
            observer.unobserve(entry.target);
          } else if (entry.boundingClientRect.top > innerHeight) {
            entry.target.classList.add("waiting");
          }
        }),
      { rootMargin: "0px 0px 60px" },
    );
    document
      .querySelectorAll(".section")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <Context.Provider value={settings}>
      <Header />
      <QuickContact />
      <main id="main">
        <Content />
      </main>
      <Footer />
    </Context.Provider>
  );
}
