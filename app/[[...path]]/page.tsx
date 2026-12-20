import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { clinic, pages, url, phone } from "@/data/clinic";
import imageFiles from "@/data/clinic-image-files.generated.json";
import { images } from "@/data/images";
import Website from "@/components/Website";
import { origin, route, type Props } from "../site";

const files = new Set<string>(imageFiles);
const available = Object.keys(images)
  .filter((id) => files.has(images[id].src.slice(8)))
  .concat(
    [...files]
      .filter((file) => /^clinic-gallery-(0[7-9]|[1-9]\d+)\.webp$/.test(file))
      .map((file) => file.slice(0, -5)),
  );

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, page, valid } = await route(props);
  if (!valid) return { title: "404" };
  const root = await origin(),
    canonical = root + url(page, lang);
  const title = page
    ? pages[page][lang] + " | " + clinic.name[lang]
    : lang === "en"
      ? "Sitamarhi Eye Care | Eye Check-ups & Glasses in Sitamarhi"
      : "सीतामढ़ी आई केयर | सीतामढ़ी में आँखों की जाँच और चश्मे";
  const description =
    lang === "en"
      ? "Visit Sitamarhi Eye Care on Hospital Road, opposite Anant Hospital, for eye check-ups, vision testing, spectacle power checks and eyewear enquiries."
      : "अनंत हॉस्पिटल के सामने, हॉस्पिटल रोड पर सीतामढ़ी आई केयर में आँखों की जाँच, चश्मे का नंबर और अपनी पसंद के फ्रेम की सुविधा पाएँ।";
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "en-IN": root + url(page, "en"),
        "hi-IN": root + url(page, "hi"),
      },
    },
    openGraph: {
      title,
      description,
      siteName: clinic.name[lang],
      url: canonical,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      images: [root + "/art/azure.webp"],
    },
    icons: { icon: "/mark.svg" },
  };
}
export default async function Index(props: Props) {
  const { page, lang, valid } = await route(props);
  if (!valid) notFound();
  const root = await origin();
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: clinic.name.en,
    alternateName: clinic.name.hi,
    url: root,
    telephone: phone.slice(4),
    email: clinic.email,
    hasMap: clinic.maps,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.en.split(", Sitamarhi")[0],
      addressLocality: "Sitamarhi",
      addressRegion: "Bihar",
      postalCode: "843302",
      addressCountry: "IN",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <Website page={page} lang={lang} available={available} />
    </>
  );
}
