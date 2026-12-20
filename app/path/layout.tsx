import localFont from "next/font/local";
import { route, type Props } from "../site";
import "../styles.css";
const display = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--display",
});
const sans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--sans",
});
const hindi = localFont({
  src: "../../node_modules/@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2",
  weight: "100 900",
  variable: "--dev",
  preload: false,
});
export default async function Layout(
  props: Props & { children: React.ReactNode },
) {
  const { lang } = await route(props);
  return (
    <html
      lang={lang}
      className={[display.variable, sans.variable, hindi.variable].join(" ")}
    >
      <body>{props.children}</body>
    </html>
  );
}
