import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const PoppinsFont = Poppins({
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600"]
});


export const metadata: Metadata = {
  title: "MiniPlace - v0.0.1",
  description: "a big mini place :D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${PoppinsFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
