// Transcribed from "Pustakanch Hotel Menu Card.pdf" (14 pages). Prices in ₹.
// `price` is a number, or [half, full] / [plain, butter] when the section has a `priceLabel`.
// Dish photos were extracted from the PDF into public/images/menu/.

export const menuRequests = [
  "ऑर्डर बनविण्यासाठी १५ ते २० मिनिटांचा कालावधी लागेल.",
  "ऑर्डर येईपर्यंत आपण पुस्तके वाचावी असा आमचा आग्रह आहे.",
  "मोबाईल जमा करून पुस्तक वाचल्यास बीलावर १०% सवलत देण्यात येईल.",
];

const img = (name, w, h) => ({ src: `/images/menu/${name}.webp`, w, h });
const advance15 = "१५ मिनिट अगोदर ऑर्डर देणे.";

export const menuSections = [
  {
    id: "misal", title: "नाशिकची मिसळ", image: img("misal", 400, 372),
    items: [
      { name: "नाशिकची मिसळ", price: 90 },
      { name: "वडा रस्सा", price: 100 },
      { name: "पाव", price: 10 },
    ],
  },
  {
    id: "sakal", title: "पौष्टिक सकाळ",
    items: [
      { name: "भाजणी थालीपीठ", price: 120 },
      { name: "बेसन धिरडे", price: 100 },
      { name: "भोपळा पराठा", price: 100 },
      { name: "मेथी पराठा", price: 100 },
      { name: "पोळी चुरमा", price: 100 },
      { name: "भाकरी चुरमा", price: 100 },
      { name: "पोळीचं आलण", price: 100 },
      { name: "चपाती मलिदा", detail: "गोड", price: 120 },
      { name: "भाकरी मलिदा", detail: "गोड", price: 120 },
    ],
  },
  {
    id: "relax", title: "रिलॅक्स स्पेशल", image: img("thali", 400, 270),
    note: "दोन पेक्षा अधिक असल्यास ऑर्डर बनविली जाईल. डिश लिमिटेड आहे.",
    items: [
      { name: "पिठलं भाकरी", detail: "पिठलं + २ भाकरी + पापड", price: 100 },
      { name: "स्पेशल पिठलं भाकरी", detail: "पिठलं + २ भाकरी + शेवभाजी + भरीत + राईस + ताक + पापड", price: 200 },
    ],
  },
  {
    id: "gavran", title: "गावरान",
    items: [
      { name: "पिठलं", price: 120 },
      { name: "वांग्याचं भरीत", price: 170 },
      { name: "लसूण मेथी", price: 170 },
      { name: "मटकी फ्राय", price: 170 },
      { name: "टोमॅटो चटणी", price: 120 },
      { name: "मिर्ची ठेचा", price: 80 },
    ],
  },
  {
    id: "hundi", title: "हंडी स्पेशल", note: "काळा मसाला", priceLabel: "हाफ / फुल",
    items: [
      { name: "शेवगा हंडी", price: [200, 320] },
      { name: "वांगी हंडी", price: [200, 320] },
      { name: "बटाटा हंडी", price: [200, 320] },
      { name: "मटकी हंडी", price: [200, 320] },
      { name: "भजी आमटी", price: [250, 350] },
      { name: "पातोडी आमटी", price: [250, 350] },
      { name: "कुळदाचे सूप", price: 100 },
      { name: "कुळदाचे शेंगुळे", detail: "दोन तास अगोदर ऑर्डर देणे.", price: 350 },
    ],
  },
  {
    id: "bhajya", title: "भाज्यांचं विश्व", image: img("bhajya", 400, 354),
    note: "जैन ऑर्डर प्रती प्लेट अतिरिक्त ३० रुपये आकारले जातील.",
    items: [
      { name: "शेवभाजी", price: 120 },
      { name: "मिल्क शेवभाजी", price: 150 },
      { name: "मिक्स व्हेज", price: 150 },
      { name: "व्हेज कोल्हापुरी", price: 170 },
      { name: "आलू मटर/जिरा", price: 170 },
      { name: "शेव टमाटर", price: 170 },
      { name: "बैंगन मसाला", price: 170 },
      { name: "मटकी मसाला", price: 170 },
      { name: "ग्रीन पीस मसाला", price: 170 },
      { name: "भेंडी मसाला", price: 170 },
      { name: "भेंडी फ्राय", price: 180 },
      { name: "काजू मसाला", price: 200 },
      { name: "पनीर मसाला", price: 180 },
      { name: "पनीर बटर मसाला", price: 210 },
      { name: "पनीर टिक्का मसाला", price: 220 },
      { name: "पनीर भुर्जी", price: 240 },
      { name: "दाल फ्राय", price: 100 },
      { name: "दाल तडका", price: 130 },
    ],
  },
  {
    id: "rice", title: "राईसची शान", image: img("rice", 345, 246), priceLabel: "हाफ / फुल",
    items: [
      { name: "प्लेन राईस", price: [70, 110] },
      { name: "जिरा राईस", price: [80, 130] },
      { name: "मसाला राईस", price: [100, 170] },
      { name: "दाल खिचडी", price: [100, 170] },
      { name: "व्हेज पुलाव", price: [120, 180] },
      { name: "व्हेज बिर्याणी", price: [150, 220] },
      { name: "मसाले भात", detail: advance15, price: 220 },
      { name: "इंद्रायणी भात", detail: advance15, price: 180 },
    ],
  },
  {
    id: "tandoor", title: "तंदूरची चव", image: img("roti", 400, 246), priceLabel: "प्लेन / बटर",
    items: [
      { name: "तंदूर रोटी", price: [20, 30] },
      { name: "चपाती", price: [20, 30] },
      { name: "बाजरी भाकरी", price: [20, 30] },
      { name: "ज्वारी भाकरी", price: [25, 35] },
      { name: "नान", price: [40, 50] },
    ],
  },
  {
    id: "kurkurit", title: "कुरकुरीत", image: img("papad", 400, 238),
    items: [
      { name: "रोस्ट पापड", detail: "उडीद/नागली", price: 20 },
      { name: "फ्राय पापड", detail: "उडीद/नागली", price: 30 },
      { name: "मसाला पापड", detail: "उडीद/नागली", price: 40 },
      { name: "सलाद", price: 80 },
    ],
  },
  {
    id: "thandgar", title: "थंडगार", image: img("lassi", 319, 531),
    items: [
      { name: "ताक", price: 20 },
      { name: "दही", price: 40 },
      { name: "लस्सी", price: 40 },
      { name: "लिंबू सरबत", price: 30 },
      { name: "१ लिटर ताक", price: 80 },
    ],
  },
  {
    id: "nyahari", title: "न्याहारी", image: img("poha", 400, 189),
    items: [
      { name: "पोहे", price: 50 },
      { name: "उपमा", price: 60 },
      { name: "शिरा", detail: "शुद्ध तुप", price: 100 },
    ],
  },
  {
    id: "lajjatdar", title: "लज्जतदार",
    items: [
      { name: "पावभाजी", price: 100 },
      { name: "बटर पावभाजी", price: 120 },
      { name: "एक्स्ट्रा पाव", price: 15 },
    ],
  },
  {
    id: "punjabi", title: "पंजाबी तडका", image: img("paratha", 400, 295),
    items: [
      { name: "आलू पराठा", price: 80 },
      { name: "चीज पराठा", price: 120 },
      { name: "कोबी पराठा", price: 120 },
      { name: "पनीर पराठा", price: 120 },
      { name: "पुरी भाजी", price: 150 },
      { name: "एक्स्ट्रा पुरी", price: 30 },
    ],
  },
  {
    id: "chinese", title: "चटपटीत चायनीज", image: img("fries", 400, 256),
    items: [
      { name: "फ्रेंच फ्राईज", price: 100 },
      { name: "सोयाबीन चिली", price: 180 },
      { name: "पनीर चिली", price: 250 },
      { name: "मन्च्युरीयन", price: 220 },
      { name: "नुडल्स", price: 180 },
      { name: "मन्चाव सूप", price: 80 },
      { name: "फ्राईड राईस", price: 180 },
    ],
  },
  {
    id: "garmagaram", title: "गरमागरम", image: img("bhaji", 400, 397),
    items: [
      { name: "पाववडा", detail: "२ नग", price: 40 },
      { name: "वडापाव", detail: "२ नग", price: 40 },
      { name: "बटाटवडे", detail: "२ नग", price: 40 },
      { name: "सॅण्डवीज", detail: "२ नग", price: 50 },
      { name: "कांदा भजी", price: 100 },
      { name: "बटाटा भजी", price: 100 },
      { name: "मिक्स भजी", price: 150 },
    ],
  },
  {
    id: "satvik", title: "सात्विक", image: img("sabudana", 400, 209),
    items: [
      { name: "साबुदाणा खिचडी", price: 80 },
      { name: "साबुदाणा वडा", price: 100 },
      { name: "फिंगर चिप्स", price: 120 },
      { name: "भगरीचे थालीपीठ", price: 120 },
      { name: "लस्सी", price: 40 },
    ],
  },
  {
    id: "chaha", title: "वाफळलेलं…", image: img("tea", 400, 278),
    note: "जीवन चहा बनवण्यासारखे आहे... अहंकाराला उकळू द्या, चिंतांना वाफ होऊन उडून जाऊ द्या, चुकांना गाळून घ्या आणि सुखाचा आनंद हसत-हसत घ्या!",
    items: [
      { name: "कट चहा/कॉफी", price: 15 },
      { name: "चहा", price: 20 },
      { name: "कॉफी", price: 25 },
      { name: "ब्लॅक टी", price: 20 },
      { name: "लेमन टी", price: 20 },
      { name: "ग्रीन टी", price: 25 },
      { name: "कोल्ड कॉफी", price: 50 },
      { name: "मसाला दूध", price: 40 },
    ],
  },
];
