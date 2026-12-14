import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pandya Niwas — Heritage Boutique Hotel in Pink City, Jaipur",
  description:
    "Experience authentic Rajasthani hospitality at Pandya Niwas, Chandpole, Pink City, Jaipur. Steps from Hawa Mahal, City Palace & Jantar Mantar with free on-site parking. Book direct on WhatsApp for the best rate.",
  keywords: [
    "Pandya Niwas Jaipur",
    "Pink City boutique hotel",
    "Chandpole Jaipur hotel",
    "hotel near Hawa Mahal",
    "hotel near City Palace Jaipur",
    "Jaipur heritage stay with parking",
  ],
  openGraph: {
    title: "Pandya Niwas — Experience the Soul of Jaipur’s Pink City",
    description:
      "4.3★ rated heritage boutique stay on Nahargarh Road, Chandpole with free on-site parking. Book direct via WhatsApp for zero-commission tariffs.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6F0] text-[#1F1A17] antialiased selection:bg-[#B85042]/15 selection:text-[#9E3F32]">
        {children}
      </body>
    </html>
  );
}
