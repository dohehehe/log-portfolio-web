import localFont from "next/font/local";
import "./globals.css";

const eulyooFont = localFont({
  src: "./fonts/Eulyoo1945-Regular.woff",
  variable: "--font-eulyoo-font",
});

const eulyooFontB = localFont({
  src: "./fonts/Eulyoo1945-SemiBold.woff",
  variable: "--font-eulyoo-font-bold",
});

export const metadata = {
  title: "log",
  description: "dohee kwak's log",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${eulyooFontB.className}${eulyooFont.className} `}>{children}</body>
    </html>
  );
}
