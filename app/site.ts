import { headers } from "next/headers";
import { routes, type Page, type Locale } from "@/data/clinic";
export type Props = { params: Promise<{ path?: string[] }> };
export async function route({ params }: Props) {
  const { path = [] } = await params;
  const lang: Locale = path[0] === "hi" ? "hi" : "en";
  const page = path.slice(lang === "hi" ? 1 : 0).join("/") as Page;
  return { page, lang, valid: routes.includes(page) };
}
export async function origin() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  const h = await headers(),
    host = h.get("host") || "localhost:3000";
  return new URL(
    (h.get("x-forwarded-proto") === "https" ? "https" : "http") + "://" + host,
  ).origin;
}
