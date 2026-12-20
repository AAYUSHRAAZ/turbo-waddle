import { origin } from "./site";
export const dynamic = "force-dynamic";
export default async function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: (await origin()) + "/sitemap.xml",
  };
}
