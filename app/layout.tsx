import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactAnalytics from "@/components/ContactAnalytics";
import { SITE_URL } from "@/lib/data";

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const analyticsEnabled = /^G-[A-Z0-9]+$/.test(measurementId);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  title: "Detailing Xpertz | Car Detailing, Upgrades & Service in Vadodara",
  description:
    "Book car coatings, PPF, Garware Suncontrol sun film, accessories, lighting and audio upgrades, bodywork, mechanical service, or cleaning in Vadodara.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={poppins.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        {analyticsEnabled && (
          <>
            <ContactAnalytics />
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag() { window.dataLayer.push(arguments); }
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(measurementId)});
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
