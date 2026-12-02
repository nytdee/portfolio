import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepanshu Pandey — Growth, GTM, Revenue & Strategy",
  description:
    "Cross-functional business operator with experience across Founder’s Office, go-to-market, revenue operations, B2B sales, growth strategy and AI-assisted business systems.",
  keywords: [
    "growth",
    "revenue",
    "operations",
    "paid acquisition",
    "CRM",
    "lead management",
    "reporting",
    "portfolio",
    "Deepanshu Pandey",
    "account manager",
    "digital marketing",
  ],
  authors: [{ name: "Deepanshu Pandey" }],
  openGraph: {
    title: "Deepanshu Pandey — Growth, GTM, Revenue & Strategy",
    description:
      "I turn business problems into measurable outcomes across strategy, sales, growth and operations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body className="grain-overlay">{children}</body>
    </html>
  );
}
