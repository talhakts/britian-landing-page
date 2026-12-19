import type { Metadata, Viewport } from "next";
import { Cabin } from "next/font/google";
import { DAYLIGHT_SCRIPT } from "@/lib/daylight";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const cabin = Cabin({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cabin",
  axes: ["wdth"],
});

const title = "Britain Off Map | The Britain nobody talks about";
const description =
  "Documentaries about the towns, houses and histories that never make the postcard. Find every place the channel has covered on one map.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Britain Off Map" }],
  creator: "Britain Off Map",
  publisher: "Britain Off Map",
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Britain Off Map",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Britain Off Map: the Britain nobody talks about" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og.jpg"] },
  verification: {
    google: "NFSsrPHmouft_8Z6aODD1V_lzdG5Mo5YLXScOHRSbZk",
  },
};

export const viewport: Viewport = { themeColor: "#14223b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-light="day" className={cabin.variable} suppressHydrationWarning>
      <body>
        {/* Sets the poster's light before first paint, from the time in Britain. */}
        <script dangerouslySetInnerHTML={{ __html: DAYLIGHT_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
