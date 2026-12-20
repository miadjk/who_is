import type { Metadata } from "next";
import { Epilogue, Baskervville } from "next/font/google";
import { Providers } from "@/components/Providers";
import { SiteSchema } from "@/components/SiteSchema";
import "./globals.css";

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-epilogue",
  display: "swap",
});

const baskervville = Baskervville({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-baskervville",
  display: "swap",
});

const description =
  "Camille B. Atibagos — a website developer from Mati City, Philippines. I build websites, school systems, and Progressive Web Apps that are easy to use and nice to look at.";

export const metadata: Metadata = {
  title: "Camille B. Atibagos — Website Developer",
  description,
  openGraph: {
    title: "Camille B. Atibagos — Website Developer",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${epilogue.variable} ${baskervville.variable}`}>
      <body>
        <SiteSchema />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
