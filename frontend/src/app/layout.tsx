import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteNav from "../components/home/common/siteNav";
import SiteFooter from "../components/home/common/siteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GOLGI | Youth Empowerment",
  description: "Unlocking full potentials of the African Youth",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased min-h-screen flex flex-col`} 
    >
      <body className="min-h-full flex flex-col mx-auto w-full max-w-480">
        <div className="top-0 sticky z-20">
          <SiteNav/>
        </div>
        <main className="flex-1">
          {children}
        </main>
        <SiteFooter/>
        </body>
    </html>
  );
}
