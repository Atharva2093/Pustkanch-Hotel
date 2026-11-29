import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadedMarker from "@/components/LoadedMarker";
import { pageMeta } from "@/lib/meta";
import { site } from "@/data/site";
import "./globals.css";

// Poppins covers both Devanagari and Latin; it was the old site's font.
const poppins = Poppins({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

const base = pageMeta({ path: "/" });

export const metadata = {
  ...base,
  metadataBase: new URL(site.url),
  title: { default: `${site.name} Nashik | ${site.nameMr} – Veg Restaurant, Ozar`, template: `%s | ${site.nameMr}, Nashik` },
  applicationName: site.nameMr,
  keywords: ["Pustakanch Hotel", "Pustakancha Hotel", "पुस्तकांचं हॉटेल", "आजीचं पुस्तकांचं हॉटेल", "Aajicha Hotel", "veg restaurant Nashik", "restaurant near Ozar", "Mumbai-Agra Highway restaurant", "Nashik misal", "book cafe Nashik", "Relax Corner", "Bhimabai Jondhale"],
  formatDetection: { telephone: false },
  twitter: { card: "summary", title: site.nameMr, description: site.metaDescription, images: ["/images/og-logo.png"] },
  icons: { icon: "/favicon.ico", apple: "/logo192.png" },
};

export const viewport = { themeColor: "#8E2232", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="mr" className={poppins.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <LoadedMarker />
      </body>
    </html>
  );
}
