import { useRef, type PointerEvent } from "react";
import { cover } from "@/data/images";
import { Arrows, useSite, useSlides } from "./ui";
import { Plate } from "./Plate";

// All the calibration marks share a single path so the browser rotates one layer.
const graduations = Array.from({ length: 180 }, (_, i) => {
  const a = (i * Math.PI) / 90;
  const at = (r: number) =>
    [Math.sin(a), Math.cos(a)].map((v) => (260 + r * v).toFixed(2)).join(" ");
  return "M" + at(228) + "L" + at(i % 15 === 0 ? 211 : i % 5 === 0 ? 217 : 223);
}).join("");

function Scale() {
  return (
    <svg
      className="scale"
      viewBox="0 0 520 520"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="260" cy="260" r="245" opacity=".24" />
      <circle cx="260" cy="260" r="234" opacity=".5" strokeWidth=".7" />
      <g className="graduations">
        <path d={graduations} opacity=".72" />
        <circle
          cx="260"
          cy="260"
          r="245"
          strokeWidth="2.4"
          strokeDasharray="74 311"
          strokeDashoffset="-57"
        />
      </g>
      <circle cx="260" cy="260" r="205" opacity=".54" strokeWidth=".8" />
      <circle cx="260" cy="260" r="180" opacity=".55" strokeDasharray="1.5 5" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={"rotate(" + angle + " 260 260)"}>
          <path d="M260 0V109" opacity=".64" />
          <circle cx="260" cy="15" r="3" fill="currentColor" />
          <path
            d="M254 55h12M257 71h6 M398 100h10m-5-5v10"
            strokeWidth="1.25"
          />
        </g>
      ))}
    </svg>
  );
}
export function Optics() {
  const { lang, t, available } = useSite();
  const [slide, set, visited] = useSlides();
  const dial = useRef<HTMLDivElement>(null);
  function track(e: PointerEvent<HTMLDivElement>) {
    if (
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    dial.current?.style.setProperty(
      "--turn",
      ((e.clientX - left) / width - 0.5) * 32 + "deg",
    );
  }
  const swipe = useRef<[number, number] | null>(null);
  function move(step: number) {
    set((slide + step + cover.length) % cover.length);
  }
  return (
    <div className="cover">
      <div
        className="instrument"
        ref={dial}
        onTouchStart={(e) => {
          swipe.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          if (!swipe.current) return;
          const [x, y] = swipe.current;
          const dx = e.changedTouches[0].clientX - x,
            dy = e.changedTouches[0].clientY - y;
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.3))
            move(dx < 0 ? 1 : -1);
          swipe.current = null;
        }}
        onPointerMove={track}
        onPointerLeave={() => dial.current?.style.removeProperty("--turn")}
      >
        <Scale />
        <div className="cover-art">
          {cover.map(
            (item, i) =>
              visited.includes(i) && (
                <div
                  key={item.id}
                  aria-hidden={i !== slide}
                  className={slide === i ? "selected" : ""}
                >
                  <Plate {...item} priority={i === 0} caption={false} />
                </div>
              ),
          )}
        </div>
      </div>
      <div className="plate-controls">
        <Arrows move={move} />
        <span className="plate-title" aria-live="polite" aria-atomic="true">
          <span key={slide} className="enter">
            <small>0{slide + 1}</small>
            {slide === 0 && !available.includes(cover[0].id)
              ? t("Surgery illustration", "नेत्र सर्जरी का चित्र")
              : cover[slide].name[lang]}
          </span>
        </span>
      </div>
    </div>
  );
}
