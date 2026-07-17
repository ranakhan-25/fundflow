import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Providers } from "@/providers/ThermeProvider";
import { ToastContainer } from "react-toastify";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Explore Campaigns | ImpactNest",
    template: "%s | ImpactNest",
  },
  description:
    "Join ImpactNest to explore and support innovative crowdfunding campaigns. From creative arts to green technology, back the ideas that shape the future.",
  keywords: [
    "Crowdfunding",
    "Campaigns",
    "Fundraising",
    "Innovation",
    "Support",
    "Donate",
    "Community Projects",
    "Next.js",
  ],
  authors: [
    {
      name: "Rana Khan",
    },
  ],
  creator: "Rana Khan",
  openGraph: {
    title: "Explore Campaigns | ImpactNest",
    description:
      "Discover and back groundbreaking crowdfunding campaigns built for change.",
    siteName: "ImpactNest",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground"
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>

        <ToastContainer />
      </body>
    </html>
  );
}
