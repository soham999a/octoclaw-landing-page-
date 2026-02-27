import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "OctaClaw - Enterprise AI Orchestration",
  description:
    "Autonomous agent orchestration for high-stakes defense-tech stacks. Deploy, monitor, and scale sovereign intelligence in restricted environments.",
  keywords: [
    "AI orchestration",
    "multi-agent systems",
    "enterprise AI",
    "defense tech",
    "autonomous agents",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} overflow-x-hidden antialiased`}
        style={{
          backgroundColor: '#0A0A0A',
          color: '#f1f5f9',
          fontFamily: 'var(--font-display)'
        }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
