import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Britain Off Map | Britain's Forgotten Places & Hidden Stories",
  description:
    "Britain Off Map explores Britain's forgotten towns, hidden places, unusual stories and changing communities through cinematic documentary videos.",
  keywords: [
    "Britain Off Map",
    "British documentary",
    "forgotten Britain",
    "hidden history",
    "British architecture",
    "UK coastal towns",
    "County Durham houses",
    "Dunwich lost city",
    "British oddities",
  ],
  authors: [{ name: "Britain Off Map" }],
  creator: "Britain Off Map",
  publisher: "Britain Off Map",
  metadataBase: new URL("https://britainoffmap.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Britain Off Map | Britain's Forgotten Places & Hidden Stories",
    description:
      "Exploring the forgotten places, hidden stories and changing communities of Britain.",
    url: "https://britainoffmap.com",
    siteName: "Britain Off Map",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/hero-street.jpg",
        width: 1200,
        height: 675,
        alt: "Britain Off Map Documentary Cinematography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Britain Off Map | Britain's Forgotten Places & Hidden Stories",
    description:
      "Exploring the forgotten places, hidden stories and changing communities of Britain.",
    images: ["/images/hero-street.jpg"],
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
