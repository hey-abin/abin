import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "./components/ThemeProvider";
import { SITE_URL, person, skillGroups } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Title kept identical to the one Google already ranks for "abin kj".
const title = "Abin KJ | Full Stack Developer";
const description =
  "Abin KJ is a Full Stack Developer from Thrissur, Kerala, building fast web apps with React, Next.js, Node.js and MongoDB. See projects, skills and résumé.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Abin KJ" },
  description,
  applicationName: "Abin KJ Portfolio",
  authors: [{ name: "Abin KJ", url: SITE_URL }],
  creator: "Abin KJ",
  keywords: [
    "Abin KJ",
    "Abin K J",
    "Abin",
    "Abin KJ portfolio",
    "Abin KJ developer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer Thrissur",
    "Web Developer Kerala",
    "Freelance web developer Kerala",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Abin KJ Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Abin KJ, Full Stack Developer" }],
    locale: "en_US",
    type: "profile",
    firstName: "Abin",
    lastName: "KJ",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  category: "technology",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Abin KJ",
      alternateName: person.alternateNames,
      givenName: "Abin",
      jobTitle: "Full Stack Developer",
      description,
      url: SITE_URL,
      image: `${SITE_URL}/abin_profile.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thrissur",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Calicut" },
      knowsAbout: skillGroups.flatMap((g) => g.items).slice(0, 30),
      sameAs: [
        "https://github.com/hey-abin",
        "https://www.linkedin.com/in/abinkj2005",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Abin KJ",
      alternateName: ["Abin KJ Portfolio", "Abin K J"],
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: title,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary" />
      </head>
      <body className="min-h-screen grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
