import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "E-Sheba — Find your favourite doctor, closer than ever";
const description =
  "Book verified specialists, read your lab results, and look after your family's health in one calm place. E-Sheba connects you with 100+ doctors, labs, and pharmacies.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "online doctor",
    "book a doctor",
    "telehealth",
    "lab tests",
    "E-Sheba",
    "health care",
  ],
  openGraph: {
    title,
    description,
    siteName: "E-Sheba",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
