import { gallery, products, services } from "./collection";
import { bi, type Copy } from "./clinic";
export type Photo = {
  src: string;
  position?: string;
  alt?: Copy;
  ratio?: string;
};
export const images: Record<string, Photo> = Object.fromEntries(
  [
    "hero-clinic",
    "hero-eye-examination",
    "doctor-ritesh-mishra",
    "clinic-interior",
    "river",
    ...gallery.flatMap((g) => [g.id, g.file]),
    ...products.map((p) => p.id),
    ...services.map((s) => s.id),
  ].map((id) => [id, { src: "/images/" + id + ".webp" }]),
);
images.logo = {
  src: "/images/logo.png",
  alt: bi("Clinic logo", "क्लिनिक का लोगो"),
};
export const cover = [
  { id: "hero-eye-examination", name: bi("Eye examination", "आँखों की जाँच") },
  { id: "hero-clinic", name: bi("Our clinic", "हमारा क्लिनिक") },
  { id: "frame-round", name: bi("Eyewear collection", "चश्मों का संग्रह") },
];
