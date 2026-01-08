import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OneSwipe | Predict. Swipe. Win.",
  description: "The deepest prediction markets on Solana, aggregated into one addictive feed. Swipe right to long, left to short.",
  keywords: ["Solana", "Prediction Market", "Crypto", "Trading", "Tinder for Finance", "OneSwipe", "Melle", "Treppa"],
  openGraph: {
    title: "OneSwipe | Predict the future.",
    description: "The Tinder-style prediction market on Solana. Swipe right for YES, left for NO.",
    url: "https://oneswipe.so",
    siteName: "OneSwipe",
    images: [
      {
        url: "https://oneswipe.so/og-image.jpg", // Placeholder, user can update real URL later
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OneSwipe | Predict. Swipe. Win.",
    description: "The deepest prediction markets on Solana. No complexity. Just swipe.",
    creator: "@gurshabad90",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${outfit.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
