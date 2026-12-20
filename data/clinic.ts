export type Locale = "en" | "hi";
export const bi = (en: string, hi: string) => ({ en, hi });
export type Copy = ReturnType<typeof bi>;

export const clinic = {
  name: bi("Sitamarhi Eye Care", "सीतामढ़ी आई केयर"),
  tagline: bi("Eye Care, We Care", "आपकी आँखों की देखभाल, हमारी ज़िम्मेदारी"),
  doctor: bi("Dr. Ritesh Mishra", "डॉ. रितेश मिश्रा"),
  phone: "+91 83198 71988",
  email: "sitamarhieyecare@gmail.com",
  address: bi(
    "Bakhri Niwas, Ward No. 23, Bhawdepur, Hospital Road, Sitamarhi, Bihar 843302, India.",
    "बखरी निवास, वार्ड नं. 23, भवदेपुर, हॉस्पिटल रोड, सीतामढ़ी, बिहार 843302, भारत।",
  ),
  landmark: bi(
    "Opposite Anant Hospital, Park Gate Gali.",
    "अनंत हॉस्पिटल के सामने, पार्क गेट गली।",
  ),
  maps: "https://www.google.com/maps/search/?api=1&query=Sitamarhi%20Eye%20Care%20Sitamarhi&query_place_id=ChIJOY7Vfa7x7DkRSKBCdv0hF4I",
  mapQuery:
    "Sitamarhi Eye Care, Hospital Road, Bhawdepur, Sitamarhi, Bihar 843302",
  hours: null as Copy | null,
  fee: null as Copy | null,
  socials: [] as { name: string; url: string }[],
  reviews: [] as { author: Copy; quote: Copy }[],
};
export const phone = "tel:" + clinic.phone.replaceAll(" ", "");
export const whatsapp = (message?: string) =>
  "https://wa.me/" +
  clinic.phone.replace(/\D/g, "") +
  (message ? "?text=" + encodeURIComponent(message) : "");
export const details: [Copy, Copy | null][] = [
  [bi("Designation", "पद"), null],
  [bi("Qualifications", "योग्यता"), null],
  [bi("Experience", "अनुभव"), null],
  [bi("Specializations", "विशेषज्ञता"), null],
  [bi("Registration", "पंजीकरण"), null],
  [bi("Consultation hours", "परामर्श का समय"), null],
  [bi("Consultation fee", "परामर्श शुल्क"), clinic.fee],
];

export const pages = {
  "": bi("Home", "होम"),
  about: bi("About", "परिचय"),
  services: bi("Services", "सेवाएँ"),
  eyewear: bi("Eyewear", "चश्मे"),
  gallery: bi("Gallery", "गैलरी"),
  contact: bi("Contact", "संपर्क"),
  doctor: bi("Our Doctor", "हमारे डॉक्टर"),
  appointment: bi("Book Appointment", "अपॉइंटमेंट लें"),
  privacy: bi("Privacy Policy", "गोपनीयता नीति"),
};
export type Page = keyof typeof pages;
export const routes = Object.keys(pages) as Page[];
export function url(page: Page, lang: Locale) {
  return (lang === "hi" ? "/hi" : "") + (page ? "/" + page : "") || "/";
}
