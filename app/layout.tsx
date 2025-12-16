import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adapty - Revenue Management for In-App Purchases",
  description:
    "Save months on integrating subscriptions and double your app revenue with paywall management. Trusted by 15,000+ apps.",
  keywords: [
    "in-app purchases",
    "subscriptions",
    "mobile monetization",
    "paywall",
    "SDK",
  ],
  openGraph: {
    title: "Adapty - Revenue Management for In-App Purchases",
    description:
      "Save months on integrating subscriptions and double your app revenue with paywall management.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
