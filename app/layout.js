// app/layout.js (or .tsx)
import { Inter, Manrope, Open_Sans, Raleway, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";

// Vendor & Gallery Styles (move all CSS imports here)
import "../public/assets/vendor/bootstrap/css/bootstrap.min.css";
import "../public/assets/vendor/bootstrap-icons/bootstrap-icons.css";
import "../public/assets/vendor/boxicons/css/boxicons.min.css";
import "../public/assets/vendor/glightbox/css/glightbox.min.css";
import "../public/assets/vendor/swiper/swiper-bundle.min.css";

import "../public/assets/css/style.css";
import "../public/assets/css/myAnimation.css";

import "../public/assets/gallery-assets/css/bootstrap.min.css";
import "../public/assets/gallery-assets/css/slicknav.min.css";
import "../public/assets/gallery-assets/css/fresco.css";
import "../public/assets/gallery-assets/css/slick.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://mujahed85.github.io"),
  title: "Mujahed Hussaini | Enterprise Data & AI Architect • Corporate Technology Trainer",
  description:
    "20+ years of experience in enterprise architecture, data engineering, AI, Generative AI, multi-cloud technologies, DevOps, and advanced corporate technical training.",
  keywords: [
    "Mujahed Hussaini",
    "Enterprise Data Architect",
    "AI Architect",
    "Corporate Technology Trainer",
    "Generative AI Training",
    "Databricks",
    "Multi-Cloud Architecture",
    "DevOps",
  ],
  openGraph: {
    title: "Mujahed Hussaini | Enterprise Data & AI Architect & Corporate Trainer",
    description:
      "Transforming Enterprise Technology Capabilities Through Architecture, Innovation & Advanced Technical Training.",
    type: "website",
    url: "https://mujahed85.github.io",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/assets/img/apple-touch-icon.png",
  },
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${openSans.variable} ${raleway.variable} ${poppins.variable}`}
    >
      <body>
        <link rel="stylesheet" href="/assets/gallery-assets/css/style.css" />

        {children}
        {/* Global Scripts */}

        <Script
          defer
          src="https://code.jquery.com/jquery-3.2.1.slim.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
