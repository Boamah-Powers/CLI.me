import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boamahpowers.vercel.app"),
  title: {
    default: "Kwaaku Boamah-Powers | Software Engineer & Research Assistant",
    template: "%s | Kwaaku Boamah-Powers",
  },
  description:
    "Kwaaku Boamah-Powers is a software engineer and computer science graduate building machine learning, audio-processing, and data engineering systems.",
  keywords: [
    "Kwaaku Boamah-Powers",
    "Software Engineer",
    "Research Assistant",
    "Computer Science",
    "NYU Abu Dhabi",
    "AI",
    "Machine Learning",
    "Audio Processing",
    "Music Technology",
    "Data Engineering",
    "Full-Stack Development",
    "Carnatic Music",
    "Music and Sound Cultures",
  ],
  authors: [{ name: "Kwaaku Boamah-Powers", url: "https://boamahpowers.vercel.app" }],
  creator: "Kwaaku Boamah-Powers",
  publisher: "Kwaaku Boamah-Powers",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Kwaaku Boamah-Powers | Software Engineer & Research Assistant",
    description:
      "Explore Kwaaku Boamah-Powers' work in software engineering, machine learning, audio processing, and music technology.",
    url: "/",
    siteName: "Kwaaku Boamah-Powers",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Kwaaku Boamah-Powers' software engineering and research portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kwaaku Boamah-Powers | Software Engineer & Research Assistant",
    description:
      "Explore work in software engineering, machine learning, audio processing, and music technology.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
