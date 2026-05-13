import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/motion";

export const metadata: Metadata = {
  title: "AxonDAO | AI-powered DeSci infrastructure",
  description:
    "AxonDAO connects user-owned health signals, research workflows, AI infrastructure, and governance into one DeSci platform.",
  metadataBase: new URL("https://axondao-revamp.vercel.app"),
  openGraph: {
    title: "AxonDAO | AI-powered DeSci infrastructure",
    description:
      "User-owned health data, research coordination, AI infrastructure, AxonOS, CureRING, AXGT, and transparency tools in one DeSci ecosystem.",
    url: "https://axondao.io",
    siteName: "AxonDAO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <ScrollProgress />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
