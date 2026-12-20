import Image from "next/image";
import { Image as Picture, ScanEye, ContactRound, Store } from "lucide-react";
import { useState } from "react";
import { images } from "@/data/images";
import { products } from "@/data/collection";
import { useSite } from "./ui";
import type { Copy } from "@/data/clinic";

const symbols: Record<string, typeof Store> = {
  "doctor-ritesh-mishra": ContactRound,
};
const artwork: Record<string, string> = {
  "hero-clinic": "clinic",
  "clinic-interior": "clinic",
  "optical-store": "clinic",
  "clinic-reception": "clinic",
  "hero-eye-examination": "laser-eye",
  "vision-testing": "eye",
  river: "river",
};
// Quadrants of the hand-engraved placeholder sheet, in reading order.
const panels: Record<string, number> = {
  "eye-examination": 0,
  "eye-testing-machine": 0,
  "clinic-exterior": 1,
  "eyeglasses-collection": 2,
  "consultation-room": 3,
};
const ticks = Array.from({ length: 120 }, (_, i) => {
  const angle = (i * Math.PI) / 60;
  const point = (radius: number) =>
    [Math.sin(angle), Math.cos(angle)]
      .map((x) => (100 + x * radius).toFixed(2))
      .join(" ");
  return (
    "M" + point(96) + "L" + point(i % 10 === 0 ? 82 : i % 5 === 0 ? 87 : 92)
  );
}).join("");
export function Dial() {
  return (
    <svg
      className="dial"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth=".55"
      aria-hidden="true"
    >
      {[81, 96, 99].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} />
      ))}
      <path d={ticks} />
    </svg>
  );
}
function FrameDrawing({ id }: { id: string }) {
  const round = id === "frame-round",
    sun = id === "sunglasses",
    rimless = id === "frame-rimless",
    clear = id === "frame-transparent";
  const lens = round
    ? "M43 90 C43 8 211 21 197 97 C179 191 43 178 43 90Z"
    : sun
      ? "M39 66 Q44 42 85 44 L169 47 Q205 47 197 87 L184 133 Q176 163 122 159 Q61 160 53 131Z"
      : "M43 63 Q47 46 73 46 L165 48 Q205 48 197 84 L187 132 Q182 154 153 154 L91 154 Q55 154 51 130Z";
  return (
    <svg
      className={"frame-drawing " + id}
      viewBox="0 0 460 210"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      aria-hidden="true"
    >
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(460 0) scale(-1 1)" : ""}>
          <path
            d="M34 72 L320 29 Q339 25 351 48 L366 82 Q365 95 356 84 L334 50 Q329 42 314 44 L40 80Z"
            fill="#8096ab"
            strokeWidth="2"
          />
          <path
            d={lens}
            fill={sun ? "#203958" : "#ffffffa1"}
            stroke={clear ? "#a1b7c8" : "currentColor"}
            strokeWidth={rimless ? 1 : round ? 5 : 12}
          />
          <path d={lens} strokeWidth=".9" stroke="#fff" opacity=".7" />
          <path
            d="M65 116L129 52 M77 123L145 55"
            stroke="#fff"
            opacity=".45"
            strokeWidth="5"
          />
          <path d="M46 66H28V80H46M198 77 Q208 67 230 67" strokeWidth="7" />
          <path d="M199 84 Q218 70 230 74 M201 80L202 103" strokeWidth="2" />
          <ellipse
            cx="201"
            cy="107"
            rx="5"
            ry="12"
            transform="rotate(15 201 107)"
            strokeWidth="1.5"
            fill="#d0dce2"
          />
          <circle cx="36" cy="73" r="2" fill="white" stroke="none" />
        </g>
      ))}
    </svg>
  );
}
export function Plate({
  id,
  file,
  name,
  ratio,
  priority = false,
  caption = true,
}: {
  id: string;
  file?: string;
  name: Copy;
  ratio?: string;
  priority?: boolean;
  caption?: boolean;
}) {
  const { available, lang, t } = useSite();
  const [failed, setFailed] = useState("");
  const key = file && available.includes(file) ? file : id;
  const photo = images[key];
  const supplied = available.includes(key) && failed !== key;
  const Icon = symbols[id] ?? ScanEye;
  const panel = panels[id];
  const src = supplied
    ? photo.src
    : artwork[id]
      ? "/art/" + artwork[id] + ".webp"
      : null;
  const alt = supplied
    ? (photo.alt ?? name)[lang]
    : id === "hero-eye-examination"
      ? t("Illustration of laser eye surgery", "आँख की लेज़र सर्जरी का चित्र")
      : t("Illustration", "चित्र") + " — " + name[lang];
  return (
    <span
      className={"plate plate-" + id + (supplied ? " photo" : " illustration")}
      style={{ aspectRatio: photo?.ratio || ratio }}
    >
      {src ? (
        <Image
          src={src}
          fill
          alt={alt}
          sizes="(max-width: 760px) 100vw, (max-width: 1400px) 48vw, 720px"
          style={{ objectPosition: photo?.position }}
          className={
            !supplied && id === "optical-store" ? "frames-wall" : undefined
          }
          unoptimized={!supplied && artwork[id] === "river"}
          onError={() => setFailed(key)}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
      ) : (
        <span
          className={panel !== undefined ? "drawing sheet" : "drawing"}
          role="img"
          aria-label={alt}
        >
          {panel !== undefined ? (
            <span className="engraving">
              <Image
                width={1254}
                height={1254}
                sizes="(max-width: 760px) 88vw, (max-width:1200px) 65vw, 900px"
                alt=""
                loading={priority ? "eager" : "lazy"}
                src="/art/plates.webp"
                style={{
                  left: panel % 2 ? "-100%" : "0",
                  top: panel > 1 ? "-100%" : "0",
                }}
              />
            </span>
          ) : products.some((p) => p.id === id) ? (
            <FrameDrawing id={id} />
          ) : (
            <>
              <Dial />
              <Icon strokeWidth={0.65} />
            </>
          )}
        </span>
      )}
      {!supplied && caption && (
        <span className="caption" aria-hidden="true">
          <Picture size={16} />
          {name[lang]}
        </span>
      )}
    </span>
  );
}
