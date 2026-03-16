import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Meal Ritual — Quiz",
  description: "Персональний квіз Meal Ritual для економії часу, грошей і підтримки форми.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={`${dmSans.className} bg-[#fff9f4] text-[#2a1f1a]`}>
        {children}
      </body>
    </html>
  );
}
