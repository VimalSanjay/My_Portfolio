import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { MotionProvider, RouteFocus } from "@/components/Motion";
import { Footer } from "@/components/Editorial";
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://vimal-sanjay-three-dimensions.heatedlime4.chatgpt.site";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Vimal Sanjay — One Mind. Three Dimensions.",
    template: "%s — Vimal Sanjay",
  },
  description:
    "Explore the graphic design, product design and software engineering practice of Vimal Sanjay in Dindigul, India.",
  openGraph: {
    type: "website",
    siteName: "Vimal Sanjay",
    images: [
      {
        url: "/brand/social.png",
        width: 1200,
        height: 630,
        alt: "Vimal Sanjay · One Mind. Three Dimensions.",
      },
    ],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <MotionProvider>
          <Nav />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <RouteFocus />
        </MotionProvider>
      </body>
    </html>
  );
}
