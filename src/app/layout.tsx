import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";
import { Open_Sans } from "next/font/google";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'KoffiHuys | Premium Coffee Shop & Café in George',
  description: 'Experience handcrafted coffee, delicious light meals, and a peaceful atmosphere at KoffiHuys, located within Eden Medi Spa in Heatherlands, George. Your ideal spot for morning coffee, remote work, and casual catch-ups.',
  keywords: ["KoffiHuys, coffee shop George, cafe George, specialty coffee, handcrafted coffee, Eden Medi Spa, Heatherlands, George, South Africa, breakfast, light meals, remote work cafe, premium coffee, cozy atmosphere"],
  openGraph: {
    "title": "KoffiHuys | Premium Coffee Shop & Café in George",
    "description": "Experience handcrafted coffee, delicious light meals, and a peaceful atmosphere at KoffiHuys, located within Eden Medi Spa in Heatherlands, George. Your ideal spot for morning coffee, remote work, and casual catch-ups.",
    "url": "https://koffihuys.com",
    "siteName": "KoffiHuys",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/close-up-barista-with-coffee-beans_23-2148865559.jpg",
        "alt": "Fresh cappuccino with latte art and a cozy café setting"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "KoffiHuys | Premium Coffee Shop & Café in George",
    "description": "Experience handcrafted coffee, delicious light meals, and a peaceful atmosphere at KoffiHuys, located within Eden Medi Spa in Heatherlands, George.",
    "images": [
      "http://img.b2bpic.net/free-photo/close-up-barista-with-coffee-beans_23-2148865559.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};





const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
