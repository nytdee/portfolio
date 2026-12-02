import type { Metadata } from "next";
import { Inter, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow_Semi_Condensed({
  variable: "--font-display",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const title = "Deepanshu Pandey | Growth, Sales & Operations";
const description = "Portfolio of Deepanshu Pandey. Selected work in customer acquisition, B2B sales, CRM implementation and business operations.";

export const metadata: Metadata = {
  metadataBase: new URL("https://deepanshu-portfolio-one.vercel.app"),
  title,
  description,
  authors: [{ name: "Deepanshu Pandey" }],
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable + " " + barlow.variable + " antialiased"}>
      <body>{children}</body>
    </html>
  );
}
