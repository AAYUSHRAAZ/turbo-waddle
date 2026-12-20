import {
  createContext,
  useContext,
  useRef,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from "lucide-react";
import { url, type Locale, type Page } from "@/data/clinic";
export type Settings = { lang: Locale; page: Page; available: string[] };
export const Context = createContext<Settings>({
  lang: "en",
  page: "",
  available: [],
});
export function useSite() {
  const ctx = useContext(Context);
  return {
    ...ctx,
    t: (en: string, hi: string) => (ctx.lang === "hi" ? hi : en),
    link: (p: Page) => url(p, ctx.lang),
  };
}
export function Label({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
export function Title({ children }: { children: ReactNode }) {
  const { page } = useSite();
  const Tag = page ? "h1" : "h2";
  return <Tag>{children}</Tag>;
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="textlink"
      {...(href.startsWith("https:")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
      <ArrowUpRight size={19} />
    </a>
  );
}
export function Arrows({ move }: { move: (step: number) => void }) {
  const { t } = useSite();
  return (
    <div className="arrows">
      <button aria-label={t("Previous", "पिछला")} onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label={t("Next", "अगला")} onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function Dialog({
  children,
  label,
  close,
  move,
  full = false,
}: {
  children: ReactNode;
  label: string;
  close: () => void;
  move?: (step: number) => void;
  full?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const [leaving, setLeaving] = useState(false);
  const { t } = useSite();
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  function dismiss() {
    setLeaving(true);
    window.setTimeout(
      close,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180,
    );
  }
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={(full ? "lightbox" : "detail") + (leaving ? " leaving" : "")}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 54) move?.(d < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move?.(-1);
        if (e.key === "ArrowRight") move?.(1);
      }}
    >
      <div className="dialog-body">
        <button
          aria-label={t("Close", "बंद करें")}
          className="close"
          onClick={dismiss}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}

// Keep visited slides mounted for crossfades without loading the entire set at startup.
export function useSlides() {
  const [state, set] = useState({ index: 0, visited: [0] });
  const select = (index: number) =>
    set((old) => ({
      index,
      visited: old.visited.includes(index)
        ? old.visited
        : [...old.visited, index],
    }));
  return [state.index, select, state.visited] as const;
}
