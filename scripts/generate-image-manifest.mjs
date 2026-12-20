import { readdir, writeFile } from "node:fs/promises";

const imagesDirectory = new URL("../public/images/", import.meta.url);
const manifestPath = new URL(
  "../data/clinic-image-files.generated.json",
  import.meta.url,
);

const entries = await readdir(imagesDirectory, { withFileTypes: true }).catch(
  (error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  },
);
const filenames = entries
  .filter((entry) => entry.isFile() && /\.(png|webp)$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

await writeFile(manifestPath, JSON.stringify(filenames) + "\n");
