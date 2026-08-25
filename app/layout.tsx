import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://waterhen-community-concept-3.cheeky-thyme-0911.chatgpt.site"),
  title: "Waterhen Lake First Nation Website Concept 3",
  description: "A member-first community information portal concept for Waterhen Lake First Nation by SevenGen Studios.",
  openGraph: {
    title: "Waterhen Lake First Nation Website Concept 3",
    description: "A member-first community information portal concept by SevenGen Studios.",
    type: "website",
    images: [{
      url: "/og.svg",
      width: 1200,
      height: 630,
      alt: "Waterhen Lake First Nation Website Concept 03 by SevenGen Studios",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waterhen Lake First Nation Website Concept 3",
    description: "A member-first community information portal concept by SevenGen Studios.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
