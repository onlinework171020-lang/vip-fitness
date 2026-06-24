import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://vipfitnessrewari.com"),
  title: {
    default: "VIP Fitness Rewari | Premium Gym & Personal Training in Haryana",
    template: "%s | VIP Fitness Rewari",
  },
  description:
    "VIP Fitness is Rewari's premier strength & conditioning gym in Ajay Nagar, Haryana. World-class equipment, elite personal trainers, aerobics & weight training. Rated 4.6★ by our members.",
  keywords: [
    "gym in Rewari",
    "VIP Fitness Rewari",
    "best gym Ajay Nagar",
    "personal trainer Rewari",
    "weight training Haryana",
    "aerobics classes Rewari",
    "fitness center Vikas Nagar",
  ],
  authors: [{ name: "VIP Fitness" }],
  openGraph: {
    title: "VIP Fitness Rewari | Premium Gym & Personal Training",
    description:
      "Rewari's premier strength & conditioning gym. World-class equipment, elite trainers, real results.",
    url: "https://vipfitnessrewari.com",
    siteName: "VIP Fitness Rewari",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIP Fitness Rewari",
    description:
      "Rewari's premier strength & conditioning gym. World-class equipment, elite trainers, real results.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: "VIP Fitness",
    image: "https://vipfitnessrewari.com/og-image.jpg",
    "@id": "https://vipfitnessrewari.com",
    url: "https://vipfitnessrewari.com",
    telephone: "+91-97295-05193",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1, Kaluwas Rd, near SBI Bank, Vikas Nagar, Ajay Nagar",
      addressLocality: "Rewari",
      addressRegion: "Haryana",
      postalCode: "123401",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.1995,
      longitude: 76.6203,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
      ],
      opens: "06:00",
      closes: "21:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "12",
    },
  };

  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="font-body bg-vip-black text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
