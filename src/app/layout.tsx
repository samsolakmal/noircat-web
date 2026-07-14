import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NoirCat — The Darkest Cat in Crypto",
  description:
    "NoirCat ($NOIR) — A mysterious, elite meme coin lurking in the shadows of the blockchain. Stealthy, deflationary, and unstoppable.",
  keywords: [
    "NoirCat",
    "NOIR",
    "crypto",
    "meme coin",
    "DeFi",
    "Robinhood",
    "token",
    "NFT",
  ],
  openGraph: {
    title: "NoirCat — The Darkest Cat in Crypto",
    description:
      "NoirCat ($NOIR) — A mysterious, elite meme coin lurking in the shadows of the blockchain.",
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
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
