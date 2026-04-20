import "./globals.css";
import { Inter } from "next/font/google";
import Cursor from "./components/Cursor";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        <Cursor />
        {children}
      </body>
    </html>
  );
}