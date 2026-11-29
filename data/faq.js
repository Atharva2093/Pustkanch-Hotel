import { site } from "./site";
import { menuSections } from "./menu";

// Every answer comes from verified data in this folder (site.js, menu.js, content.js). Don't add claims that aren't there.
const prices = menuSections.flatMap((s) => s.items.flatMap((i) => [i.price].flat()));
const addr = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const faq = [
  {
    q: "What is Pustakanch Hotel in Nashik?",
    a: `Pustakanch Hotel (आजीचं पुस्तकांचं हॉटेल, Relax Corner) is a pure vegetarian Maharashtrian restaurant on the Mumbai–Agra Highway near Ozar, Nashik. Smt. Bhimabai Sampat Jondhale started it in 2010. Each table has books instead of a menu card, and there are 5,000+ books to read while you wait for your food.`,
  },
  {
    q: "Does Pustakanch Hotel have rooms to stay?",
    a: "No. In Marathi, “hotel” (हॉटेल) means a restaurant. Pustakanch Hotel is a restaurant and reading space, and it does not offer rooms or overnight stays.",
  },
  {
    q: "Where is Pustakanch Hotel located?",
    a: `${site.legalName}, ${addr}. It is on the Mumbai–Agra Highway at the 10th mile, near Ozar. Open Google Maps for directions.`,
  },
  {
    q: "What are the opening hours?",
    a: `Pustakanch Hotel is open ${site.hours.label.toLowerCase()}.`,
  },
  {
    q: "Is the food vegetarian?",
    a: "Yes. The menu is pure vegetarian (शुद्ध शाकाहारी) village-style Maharashtrian food.",
  },
  {
    q: "What food is Pustakanch Hotel known for?",
    a: "Nashik misal, pithla bhakri, handi specials, vegetables, rice dishes, breakfast and tea. The full menu with prices is on the Menu page.",
  },
  {
    q: "How much does a meal cost?",
    a: `Menu items cost between ₹${Math.min(...prices)} and ₹${Math.max(...prices)}. See the Menu page for every dish and price.`,
  },
  {
    q: "Is there a discount for reading?",
    a: "Yes. If you deposit your mobile phone and read a book while you wait, you get 10% off the bill. Orders take about 15–20 minutes to prepare.",
  },
  {
    q: "Can I host a celebration, meeting or school visit here?",
    a: `Yes. The hotel hosts celebrations, corporate meetings, school and college visits, talk shows, senior citizen trips and cultural programmes. Call ${site.phoneDisplay} or message on WhatsApp to plan your visit.`,
  },
  {
    q: "How do I contact Pustakanch Hotel?",
    a: `Call ${site.phoneDisplay}, send a WhatsApp message, or email ${site.email}.`,
  },
];

export const faqPrices = { low: Math.min(...prices), high: Math.max(...prices) };
