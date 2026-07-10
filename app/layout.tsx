import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "./providers";
import MatrixRain from "./components/MatrixRain";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Mohammed Harouach · root@portfolio:~#",
  description: "Junior pentester & cybersecurity analyst. Matrix-themed retro pixel-art RPG portfolio: projects, CTFs, hackathons, experience.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={pixel.variable + " " + inter.variable + " font-body"}>
        <MatrixRain />
        <div className="crt-overlay" />
        <div className="relative z-[2]">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
