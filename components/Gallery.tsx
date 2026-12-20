import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Maximize2, Image as ImageIcon } from "lucide-react";
import { bi, clinic } from "@/data/clinic";
import {
  categories,
  gallery,
  extraCaptions,
  type GalleryItem,
} from "@/data/collection";
import { images } from "@/data/images";
import { Arrows, Dialog, Label, TextLink, Title, useSite } from "./ui";

const number = (value: number) => String(value).padStart(2, "0");
function GalleryPicture({
  item,
  size = "tile",
  priority = false,
}: {
  item: GalleryItem;
  size?: "tile" | "large" | "thumb";
  priority?: boolean;
}) {
  const { lang, t, available } = useSite();
  const [failed, setFailed] = useState(false);
  const key = [item.file, item.id].find((k) => available.includes(k));
  const photo =
    key && !failed
      ? (images[key] ?? { src: "/images/" + key + ".webp" })
      : null;
  const panel = item.illustration ?? 0;
  return (
    <span className={"picture " + size + (photo ? " photo" : " sketch")}>
      {photo ? (
        <Image
          alt={(photo.alt ?? item.name)[lang]}
          src={photo.src}
          style={{ objectPosition: photo.position }}
          fill
          sizes={
            size === "large"
              ? "100vw"
              : size === "thumb"
                ? "80px"
                : "(max-width:760px) 92vw, 42vw"
          }
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          className="painting"
          role="img"
          aria-label={t("Illustration", "चित्र") + " — " + item.name[lang]}
        >
          <img
            alt=""
            src="/art/album.webp"
            loading={priority ? "eager" : "lazy"}
            style={{
              left: -100 * (panel % 3) + "%",
              top: panel > 2 ? "-100%" : "0",
            }}
          />
        </span>
      )}
    </span>
  );
}
function Viewer({
  items,
  index,
  select,
}: {
  items: GalleryItem[];
  index: number;
  select: (index: number | null) => void;
}) {
  const { lang, t, available } = useSite();
  const current = items[index];
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    strip.current?.children[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [index]);
  function step(delta: number) {
    select((index + delta + items.length) % items.length);
  }
  return (
    <Dialog
      label={t("Clinic gallery", "क्लिनिक की गैलरी")}
      full
      close={() => select(null)}
      move={step}
    >
      <div className="large-stage" key={current.file}>
        <GalleryPicture item={current} size="large" priority />
      </div>
      <div className="light-controls">
        <span aria-live="polite" aria-atomic="true">
          <small>
            {number(index + 1)} / {number(items.length)}
          </small>{" "}
          {current.name[lang]}
          {!available.includes(current.file) &&
            !available.includes(current.id) && (
              <small>{t("Illustration", "चित्र")}</small>
            )}
        </span>
        <Arrows move={step} />
      </div>
      <div
        className="thumbs"
        ref={strip}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {items.map((item, i) => (
          <button
            key={item.file}
            aria-current={i === index ? "true" : undefined}
            onClick={() => select(i)}
            aria-label={item.name[lang]}
          >
            <GalleryPicture item={item} size="thumb" />
          </button>
        ))}
      </div>
    </Dialog>
  );
}

export function Gallery() {
  const { lang, t, page, link, available } = useSite();
  const [index, select] = useState<number | null>(null);
  const [filter, change] = useState<keyof typeof categories>("all");
  const full = page === "gallery";
  const extras = available
    .filter(
      (file) =>
        file.startsWith("clinic-gallery-") &&
        !gallery.some((g) => g.file === file),
    )
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const library: GalleryItem[] = [
    ...gallery,
    ...extras.map((file): GalleryItem => ({
      id: file,
      file,
      ...(extraCaptions[file] ?? {
        name: bi(
          "Clinic view " + file.slice(15),
          "क्लिनिक की झलक " + file.slice(15),
        ),
        group: "clinic",
      }),
    })),
  ];
  const photos = library.filter(
    (g) => available.includes(g.file) || available.includes(g.id),
  );
  const sorted = [
    ...photos,
    ...library.filter((item) => !photos.includes(item)),
  ];
  const items = full
    ? sorted.filter((item) => filter === "all" || item.group === filter)
    : sorted.slice(0, 6);
  return (
    <section
      className={"section gallery " + (full ? "album" : "gallery-preview")}
    >
      <div className="wrap">
        <div className="gallery-heading">
          <div>
            <Label>{t("Gallery", "गैलरी")}</Label>
            <Title>
              {t("Inside ", "")}
              <em>{clinic.name[lang]}</em>
              {t("", " की एक झलक")}
            </Title>
          </div>
          {!full && (
            <TextLink href={link("gallery")}>
              {t("Explore the gallery", "पूरी गैलरी देखें")}
            </TextLink>
          )}
        </div>
        {full && (
          <div
            className="categories"
            role="group"
            aria-label={t("Filter gallery", "गैलरी में श्रेणी चुनें")}
          >
            {(Object.keys(categories) as Array<keyof typeof categories>).map(
              (key) => (
                <button
                  key={key}
                  aria-pressed={filter === key}
                  onClick={() => change(key)}
                >
                  {categories[key][lang]}
                </button>
              ),
            )}
          </div>
        )}
        <div
          key={filter}
          className={"mosaic " + (filter === "all" ? "mixed" : "filtered")}
        >
          {items.map((item, i) => (
            <button
              aria-label={item.name[lang]}
              aria-haspopup="dialog"
              onClick={() => select(i)}
              key={item.file}
            >
              <GalleryPicture item={item} priority={full && i < 3} />
              <span className="tile-label">
                {!photos.includes(item) && <ImageIcon size={16} />}
                {item.name[lang]}
              </span>
              <Maximize2 />
            </button>
          ))}
        </div>
        {items.some((item) => !photos.includes(item)) && (
          <div className="art-note">
            <ImageIcon size={16} />
            {t(
              "Images with this symbol are illustrations of the clinic and eyewear.",
              "इस निशान वाली तस्वीरें क्लिनिक और चश्मों के सांकेतिक चित्र हैं।",
            )}
          </div>
        )}
      </div>
      {index !== null && <Viewer items={items} index={index} select={select} />}
    </section>
  );
}
