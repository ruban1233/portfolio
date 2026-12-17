import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AudioProvider } from "@/context/AudioContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santhas — Developer 2.0",
  description:
    "Interactive cinematic developer portfolio of Santhas — Developer 2.0. Building intelligent, real-world solutions with code.",
  keywords: [
    "Santhas",
    "Developer 2.0",
    "Full Stack Developer",
    "AI Engineering",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#030609",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#030609] text-[#F5F7FA] selection:bg-[#FF172C]/30 selection:text-[#F5F7FA]">
        <AudioProvider>{children}</AudioProvider>
      </body>
    </html>
  );
}
