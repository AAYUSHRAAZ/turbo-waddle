import { routes, url } from "@/data/clinic";
import { origin } from "./site";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const root = await origin();
  return routes.flatMap((page) =>
    (["en", "hi"] as const).map((lang) => ({
      url: root + url(page, lang),
      alternates: {
        languages: {
          "en-IN": root + url(page, "en"),
          "hi-IN": root + url(page, "hi"),
        },
      },
    })),
  );
}
