import type { Metadata, Viewport } from "next";
import { Footer, Header } from "./ui";
import { siteUrl } from "./store";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "oBo Store | Grocery Delivery in B-17 Islamabad", template: "%s | oBo Store" },
  description: "Order groceries, snacks, dairy and household essentials from oBo Store at FMC B-17 Kohsar Plaza, Islamabad. Shop online for local delivery or visit us daily.",
  icons: { icon: "/images/brand.png" },
  robots: process.env.OBO_PRIVATE_PREVIEW === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fffaf5" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-PK">
    <body>
      <Header />
      {children}
      <Footer />
    </body>
  </html>;
}
