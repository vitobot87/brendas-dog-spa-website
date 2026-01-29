import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brenda's Dog Spa - Cage-Free Dog Grooming in Mississauga",
  description: "Premium cage-free dog grooming in Mississauga. 30+ years experience, one-on-one attention, and your pup home in under 2 hours. Book today!",
  metadataBase: new URL("https://vitobot87.github.io"),
  openGraph: {
    title: "Brenda's Dog Spa - Cage-Free Dog Grooming in Mississauga",
    description: "Premium cage-free dog grooming in Mississauga. 30+ years experience, one-on-one attention, and your pup home in under 2 hours.",
    url: "https://vitobot87.github.io/brendas-dog-spa-website",
    siteName: "Brenda's Dog Spa",
    images: [
      {
        url: "/brendas-dog-spa-website/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brenda's Dog Spa - Mississauga Dog Grooming",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brenda's Dog Spa - Cage-Free Dog Grooming",
    description: "Premium cage-free dog grooming in Mississauga. 30+ years experience.",
    images: ["/brendas-dog-spa-website/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${nunito.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
