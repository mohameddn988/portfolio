import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import CustomCursor from "@/components/ui/CustomCursor";
import Contact from "@/components/Layout/Contact";
import { I18nProvider } from "@/i18n/I18nProvider";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import LoadingWrapper from "@/components/ui/LoadingWrapper";
import JsonLd from "@/components/seo/JsonLd";
import { PERSON_ID, SITE_URL, absoluteUrl, shareImage } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mohamed Deneche | Full-Stack & Mobile Developer Portfolio",
  description:
    "Explore the portfolio of Mohamed Deneche, a passionate full-stack and mobile developer specializing in modern web technologies, mobile apps, innovative projects, and creative solutions.",
  keywords: [
    "full-stack developer",
    "mobile developer",
    "web developer",
    "app developer",
    "portfolio",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
  ],
  authors: [{ name: "Mohamed Deneche" }],
  creator: "Mohamed Deneche",
  verification: {
    google: "QQe3fnb7mtHNJ2bsboV6uq7CPAsnM7lG9-we56n1lhg",
  },
  icons: {
    icon: [
      { url: "/Logo.png", sizes: "any" },
      { url: "/Logo.png", sizes: "16x16", type: "image/png" },
      { url: "/Logo.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/Logo.png",
    apple: "/Logo.png",
  },
  openGraph: {
    title: "Mohamed Deneche | Full-Stack & Mobile Developer Portfolio",
    description:
      "Explore the portfolio of Mohamed Deneche, a passionate full-stack and mobile developer specializing in modern web technologies and mobile apps.",
    type: "website",
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Deneche | Full-Stack & Mobile Developer Portfolio",
    description:
      "Explore the portfolio of Mohamed Deneche, a passionate full-stack and mobile developer specializing in modern web technologies and mobile apps.",
    images: [shareImage.url],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Mohamed Deneche",
      url: SITE_URL,
      image: absoluteUrl("/Myself.png"),
      jobTitle: en.about.role,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University Badji Mokhtar, Annaba",
      },
      knowsAbout: [
        "Web development",
        "Mobile development",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "MongoDB",
      ],
      sameAs: [
        "https://www.linkedin.com/in/mohamed-deneche/",
        "https://github.com/mohameddn988",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Mohamed Deneche",
      url: SITE_URL,
      author: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-primary text-secondary`}
      >
        <JsonLd data={siteJsonLd} />
        <I18nProvider initialLanguage="en" messages={{ en, fr }}>
          <LoadingWrapper>
            <CustomCursor />
            <Header />
            {children}
            <Contact />
          </LoadingWrapper>
        </I18nProvider>
      </body>
    </html>
  );
}
