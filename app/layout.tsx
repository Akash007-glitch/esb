import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title:
    "Eastern Estate Developers — Coming Soon | Farm-Fresh Organic Produce, Seafood & Meats",
  description:
    "Eastern Estate Developers — Specialised supply of farm-fresh organic fruits, vegetables, fish, chicken, mutton, and other perishable items. Coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebasNeue.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-foreground selection:bg-[#5D6062]/15">
        {children}
      </body>
    </html>
  );
}
