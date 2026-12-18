import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/context/DemoContext";
import { ThemeProvider } from "@/context/ThemeContext";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CIVIQ – Community Readiness & Intervention Recommendation System",
  description:
    "Doing the Right Service, at the Right Place, at the Right Time. CIVIQ is a community-first decision support system for NGOs, colleges, NSS/NCC units, and CSR teams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#1C1A16] text-[#2D241E] dark:text-[#F0EBE3] antialiased selection:bg-[#FEF3C7] selection:text-[#78350F] transition-colors duration-300">
        <ThemeProvider>
          <DemoProvider>{children}</DemoProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
