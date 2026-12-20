import { bi, clinic, phone, whatsapp, type Copy } from "./clinic";
export const faq: [Copy, Copy, string?][] = [
  [
    bi("Where is Sitamarhi Eye Care located?", "सीतामढ़ी आई केयर कहाँ है?"),
    bi(
      clinic.address.en + " " + clinic.landmark.en,
      clinic.address.hi + " " + clinic.landmark.hi,
    ),
    clinic.maps,
  ],
  [
    bi("How can I book an appointment?", "अपॉइंटमेंट कैसे लें?"),
    bi(
      "Fill in the appointment form, then review and send the request on WhatsApp. The clinic will confirm your time. You can also call us.",
      "फ़ॉर्म भरें, फिर व्हाट्सऐप पर संदेश देखकर भेजें। क्लिनिक समय की पुष्टि करेगा। आप फ़ोन भी कर सकते हैं।",
    ),
    "appointment",
  ],
  [
    bi("What are the clinic opening hours?", "क्लिनिक कितने बजे खुलता है?"),
    clinic.hours ??
      bi(
        "Please call before you travel to confirm today’s opening hours.",
        "आने से पहले फ़ोन करके आज के समय की पुष्टि कर लें।",
      ),
    phone,
  ],
  [
    bi("How can I confirm the consultation fee?", "परामर्श शुल्क कैसे पता करें?"),
    clinic.fee ??
      bi(
        "Call the clinic for the current consultation fee.",
        "मौजूदा परामर्श शुल्क जानने के लिए क्लिनिक में फ़ोन करें।",
      ),
    phone,
  ],
  [
    bi(
      "Can I get my spectacle power checked?",
      "क्या चश्मे के नंबर की जाँच हो सकती है?",
    ),
    bi(
      "Yes. Bring your current glasses and your last prescription if you have it.",
      "हाँ। अपना चश्मा और पुराना पर्चा, अगर है, साथ लाएँ।",
    ),
  ],
  [
    bi(
      "Do you have different types of eyeglass frames?",
      "क्या अलग-अलग तरह के फ्रेम मिलते हैं?",
    ),
    bi(
      "Yes. Explore round, square, rimless and transparent styles. Contact us to check what’s available today.",
      "हाँ। गोल, चौकोर, बिना रिम और पारदर्शी फ्रेम देखें। आज कौन से फ्रेम उपलब्ध हैं, यह जानने के लिए संपर्क करें।",
    ),
    "eyewear",
  ],
  [
    bi(
      "How can I contact the clinic on WhatsApp?",
      "व्हाट्सऐप पर क्लिनिक से संपर्क कैसे करें?",
    ),
    bi(
      "Message us on " + clinic.phone + " or use the link below.",
      "हमें " + clinic.phone + " पर संदेश भेजें या नीचे दिए गए लिंक का इस्तेमाल करें।",
    ),
    whatsapp(),
  ],
  [
    bi(
      "How can I check frame availability?",
      "पसंद का फ्रेम उपलब्ध है या नहीं, कैसे जानें?",
    ),
    bi(
      "Choose a style in the collection and tap “Enquire on WhatsApp” to ask about availability and pricing.",
      "संग्रह में अपनी पसंद का फ्रेम चुनें और उपलब्धता व कीमत जानने के लिए “व्हाट्सऐप पर पूछें” दबाएँ।",
    ),
    "eyewear",
  ],
];
