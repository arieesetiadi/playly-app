import type { Metadata } from "next";
import { Mulish, Radio_Canada_Big, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mulish",
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-radio-canada-big",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Playly",
  description:
    "Find and book recreational sports events — tennis, padel, and local club play.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${radioCanadaBig.variable} ${sourceCodePro.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
