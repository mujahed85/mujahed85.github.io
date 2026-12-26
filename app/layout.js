// app/layout.js (or .tsx)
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

// Google Fonts loaded via stylesheet in <head> to avoid next/font/google CI loader bug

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
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Open+Sans:wght@300;400;600;700&family=Poppins:wght@300;400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap"
        />
      </head>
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
