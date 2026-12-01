import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

// adding snow fall effect for christmas time
import Snowfall from "@/components/Snowfall";
import ChristmasVibe from "@/components/ChristmasLights";

/** Geometric sans close to the reference design; self-hosted by next/font. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0ea5e9",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ontimemaintenance.uk"),
  title: {
    default: "On Time Private Limited",
    template: "%s | On Time Private Limited",
  },
  description:
    "On Time Private Limited delivers certified property maintenance, professional cleaning for offices, houses, and student apartments, electrical wiring and plumbing repairs, and electrical equipment installation.",
  keywords: [
    "On Time Private Limited",
    "Professional Cleaning Services",
    "Office Cleaning",
    "Student Apartment Cleaning",
    "Electrical Repairs",
    "Plumbing Maintenance",
    "Equipment Installation",
    "Washing Machine Installation",
    "Television Mounting",
    "Property Care Southampton",
    "Southampton Maintenance",
  ],
  authors: [{ name: "On Time Private Limited" }],
  creator: "On Time Private Limited",
  publisher: "On Time Private Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.ontimemaintenance.uk",
    title: "On Time Private Limited | Professional Cleaning, Electrical, Plumbing & Equipment Setup",
    description:
      "Reliable property care and maintenance on your schedule. Expert cleaning, licensed electrical/plumbing works, and appliance installation.",
    siteName: "On Time Private Limited",
    images: [
      {
        url: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/apartment-cleaning.jpeg",
        width: 1200,
        height: 630,
        alt: "On Time Private Limited Property Care Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "On Time Private Limited | Property Care & Maintenance",
    description:
      "Punctual, certified property maintenance: cleaning, electrical, plumbing, and equipment setup.",
    images: ["https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/apartment-cleaning.jpeg"],
  },
  alternates: {
    canonical: "https://www.ontimemaintenance.uk",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              // Immediately reset scroll position before browser renders
              window.scrollTo(0, 0);
              // Clean any URL hash from previous button clicks on fresh load/reload
              if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname);
              }
              window.addEventListener('pageshow', function() {
                window.scrollTo(0, 0);
              });
              window.addEventListener('load', function() {
                window.scrollTo(0, 0);
              });
            `,
          }}
        />
      </head>
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <ChristmasVibe />
        <Snowfall />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
