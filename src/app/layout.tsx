import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "../shared/style/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dmSans-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Celestia",
  description: "Explore the Universe, One Orbit at a Time",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.className} ${dmSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
