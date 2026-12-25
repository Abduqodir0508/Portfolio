import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "Abduqodir Husanboyev — Full-Stack Developer & Startup Builder",
  description:
    "15-year-old Full-Stack Developer with 2 years of hands-on building experience in Tashkent, Uzbekistan. High-conversion web apps, SaaS platforms, Telegram ecosystems, and scalable Node.js/Next.js backends.",
  keywords: [
    "Abduqodir Husanboyev",
    "Full-Stack Developer",
    "Tashkent Developer",
    "Next.js",
    "Node.js",
    "React",
    "MongoDB",
    "Supabase",
    "Telegram Bots",
    "Startup Builder",
  ],
  authors: [{ name: "Abduqodir Husanboyev" }],
  openGraph: {
    title: "Abduqodir Husanboyev — Full-Stack Developer & Startup Builder",
    description:
      "Flagship web applications, SaaS startups, Telegram bots & Mini Apps, and scalable backend systems engineered in Tashkent.",
    type: "website",
    locale: "uz_UZ",
    alternateLocale: ["ru_RU", "en_US"],
    siteName: "ABDUQODIR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abduqodir Husanboyev — Full-Stack Developer",
    description:
      "High-conversion web apps, SaaS, Telegram ecosystems, and scalable backends. Next.js, Node.js, MongoDB, Supabase.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uz"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#07110D] text-[#EAE3D2] font-sans antialiased selection:bg-[#2BB673]/30 selection:text-[#EAE3D2] overflow-x-hidden">
        {/* Subtle Editorial Film Grain Overlay */}
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
