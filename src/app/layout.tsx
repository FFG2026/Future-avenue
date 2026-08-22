import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.futureavenueltd.co.uk"),
  title: {
    default: `${site.name} | Van & Vehicle Hire in Kent`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | Van & Vehicle Hire in Kent`,
    description: site.description,
    url: "https://www.futureavenueltd.co.uk",
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
