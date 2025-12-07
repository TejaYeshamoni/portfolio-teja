import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teja Yeshamoni | Full Stack MERN Developer",
  description: "Portfolio of Teja Yeshamoni - Full Stack MERN Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="bg-nodes"></div>
        {children}
      </body>
    </html>
  );
}