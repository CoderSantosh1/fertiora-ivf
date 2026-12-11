import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Animations from "@/components/Animations";
import { common } from "@/data";

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: common.Metadata.title, template: common.Metadata.titleTemplate },
  description: common.Metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={common.Metadata.language} className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <Header {...common.Header} />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer {...common.Footer} />
        <Animations />
      </body>
    </html>
  );
}
