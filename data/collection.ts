import { bi, type Copy } from "./clinic";

export const products = [
  {
    id: "frame-round",
    name: bi("Round Frames", "गोल फ्रेम"),
    category: bi("Round", "गोल"),
    description: bi(
      "Soft curves and a slim profile for a timeless everyday pair.",
      "हल्के घुमाव और पतली बनावट वाला सदाबहार चश्मा।",
    ),
    detail: bi(
      "Try different lens diameters to see how the rims sit along your brow and cheeks.",
      "अलग-अलग आकार पहनकर देखें कि फ्रेम आपकी भौंहों और गालों पर कैसा बैठता है।",
    ),
  },
  {
    id: "frame-square",
    name: bi("Square Frames", "चौकोर फ्रेम"),
    category: bi("Square", "चौकोर"),
    description: bi(
      "Defined corners and a clean, straight brow line give these frames their structure.",
      "साफ़ किनारे और सीधी ऊपरी रेखा इन फ्रेम को एक अलग पहचान देते हैं।",
    ),
    detail: bi(
      "Compare a fine rim with a bolder one and check that the sides rest comfortably.",
      "पतले और मोटे किनारे वाले फ्रेम पहनकर देखें कि कौन सा ज़्यादा आरामदायक है।",
    ),
  },
  {
    id: "frame-rimless",
    name: bi("Rimless Frames", "बिना रिम के फ्रेम"),
    category: bi("Rimless", "बिना रिम"),
    description: bi(
      "An understated look with open lens edges and delicate temples.",
      "बिना किनारों वाले लेंस और पतली डंडियों का सादा डिज़ाइन।",
    ),
    detail: bi(
      "Bring your prescription so we can discuss lens shapes suitable for a rimless fitting.",
      "अपना पर्चा साथ लाएँ ताकि हम बिना रिम वाले चश्मे के लिए सही लेंस चुनने में मदद कर सकें।",
    ),
  },
  {
    id: "frame-transparent",
    name: bi("Transparent Frames", "पारदर्शी फ्रेम"),
    category: bi("Transparent", "पारदर्शी"),
    description: bi(
      "A defined shape with a translucent finish that lets light through.",
      "पारदर्शी बनावट वाले फ्रेम जो चेहरे पर हल्के दिखते हैं।",
    ),
    detail: bi(
      "See how the finish looks in daylight and compare the thickness of different rims.",
      "दिन के उजाले में फ्रेम का रंग देखें और अलग-अलग मोटाई के रिम आज़माएँ।",
    ),
  },
  {
    id: "sunglasses",
    name: bi("Sunglasses", "धूप के चश्मे"),
    category: bi("Sunglasses", "धूप के चश्मे"),
    description: bi(
      "Explore tinted lenses and distinctive silhouettes for days outdoors.",
      "बाहर घूमने के लिए रंगीन लेंस और कई तरह के डिज़ाइन देखें।",
    ),
    detail: bi(
      "Ask about the lens tint, coverage and protection of the particular pair you like.",
      "अपनी पसंद के चश्मे के लेंस का रंग, कवरेज और धूप से बचाव की जानकारी लें।",
    ),
  },
];
export const services: { id: string; name: Copy; description: Copy }[] = [
  {
    id: "eye-examination",
    name: bi("Eye Examination", "आँखों की जाँच"),
    description: bi(
      "Talk through any changes in your sight with Dr. Ritesh Mishra and ask what your check-up means for you.",
      "डॉ. रितेश मिश्रा से अपनी नज़र में हुए बदलावों और जाँच के नतीजों पर बात करें।",
    ),
  },
  {
    id: "vision-testing",
    name: bi("Vision Testing", "नज़र की जाँच"),
    description: bi(
      "Find out how clearly you see at different distances, from reading a page to spotting a sign across the road.",
      "किताब पढ़ने से लेकर दूर का बोर्ड देखने तक, जानें कि आप कितनी साफ़ देख पाते हैं।",
    ),
  },
  {
    id: "eye-testing-machine",
    name: bi("Spectacle Power Check", "चश्मे के नंबर की जाँच"),
    description: bi(
      "Bring your current glasses. We can check whether the power you use still suits your vision.",
      "अपना चश्मा साथ लाएँ। जाँच से पता चलेगा कि मौजूदा नंबर आपकी नज़र के लिए सही है या नहीं।",
    ),
  },
  {
    id: "eyeglasses-collection",
    name: bi("Prescription Glasses", "नंबर वाला चश्मा"),
    description: bi(
      "Choose lenses and a frame to suit your prescription, daily routine and preferred fit.",
      "अपने नंबर, दिनचर्या और आराम के हिसाब से लेंस और फ्रेम चुनें।",
    ),
  },
  {
    id: "optical-store",
    name: bi("Eyeglass Frames", "चश्मे के फ्रेम"),
    description: bi(
      "Try different shapes and sizes in person. Ask us about cases, cleaning cloths and other optical accessories too.",
      "अलग-अलग आकार के फ्रेम पहनकर देखें। कवर, सफ़ाई के कपड़े और दूसरे सामान के बारे में भी पूछें।",
    ),
  },
  {
    id: "sunglasses",
    name: products[4].name,
    description: products[4].description,
  },
];
export const categories = {
  all: bi("All", "सभी"),
  clinic: bi("Clinic", "क्लिनिक"),
  testing: bi("Eye testing", "आँखों की जाँच"),
  eyewear: bi("Eyewear", "चश्मे"),
};
export type Category = Exclude<keyof typeof categories, "all">;
export type GalleryItem = {
  id: string;
  file: string;
  name: Copy;
  group: Category;
  illustration?: number;
};
export const gallery: GalleryItem[] = [
  {
    id: "clinic-exterior",
    file: "clinic-gallery-01",
    name: bi("Clinic entrance", "क्लिनिक का प्रवेश द्वार"),
    group: "clinic",
    illustration: 0,
  },
  {
    id: "clinic-reception",
    file: "clinic-gallery-02",
    name: bi("Reception", "स्वागत कक्ष"),
    group: "clinic",
    illustration: 1,
  },
  {
    id: "consultation-room",
    file: "clinic-gallery-03",
    name: bi("Consultation room", "परामर्श कक्ष"),
    group: "testing",
    illustration: 2,
  },
  {
    id: "eye-testing-machine",
    file: "clinic-gallery-04",
    name: bi("Eye testing equipment", "आँखों की जाँच के उपकरण"),
    group: "testing",
    illustration: 3,
  },
  {
    id: "optical-store",
    file: "clinic-gallery-05",
    name: bi("Optical showroom", "चश्मे का शोरूम"),
    group: "eyewear",
    illustration: 4,
  },
  {
    id: "eyeglasses-collection",
    file: "clinic-gallery-06",
    name: bi("Eyewear display", "चश्मों का संग्रह"),
    group: "eyewear",
    illustration: 5,
  },
];
// Optional bilingual captions and categories for additional numbered files.
export const extraCaptions: Record<string, { name: Copy; group: Category }> =
  {};
