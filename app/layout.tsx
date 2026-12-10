import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import { common } from "@/data";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: common.Metadata.title, template: common.Metadata.titleTemplate },
  description: common.Metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={common.Metadata.language} className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <Header {...common.Header} />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer {...common.Footer} />
        <Animations />
      </body>
    </html>
  );
}
