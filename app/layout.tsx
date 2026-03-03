import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Yahia Abduh | Android App Developer",
  description:
    "Android app developer crafting scalable, high-performance mobile experiences with Kotlin, MVVM, and Clean Architecture.",
  openGraph: {
    title: "Yahia Abduh | Android App Developer",
    description:
      "Premium portfolio of Yahia Abduh, specializing in scalable Android applications, real-time systems, and refined UI delivery.",
    type: "website"
  },
  metadataBase: new URL("https://example.com"),
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={spaceGrotesk.className}>
        <div className="min-h-screen bg-hero-radial">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
